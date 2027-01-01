'use strict';

const {
  OTP_TTL_SECONDS,
  cleanIndianPhone,
  maskPhone,
  generateNumericOtp,
  createChallengeToken,
  checkAndMarkSendCooldown,
  resetSendCooldown,
  readJsonBody,
  sendJson,
  isAllowedOrigin,
  getClientIp,
  checkAndMarkIpQuota,
  verifyTurnstileToken
} = require('../_otp');

function normalizeFast2SmsMessage(data, fallbackText) {
  if (!data || typeof data !== 'object') return fallbackText;
  if (Array.isArray(data.message)) return data.message.join(' ');
  if (typeof data.message === 'string' && data.message.trim()) return data.message.trim();
  if (typeof data.error === 'string' && data.error.trim()) return data.error.trim();
  return fallbackText;
}

function shouldFallbackToQuickRoute(statusCode, msgText) {
  if (statusCode === 401 || statusCode === 402 || statusCode === 429) return false;
  const lower = String(msgText || '').toLowerCase();
  if (
    lower.includes('invalid authentication') ||
    lower.includes('invalid auth') ||
    lower.includes('balance') ||
    lower.includes('wallet')
  ) {
    return false;
  }
  return (
    statusCode >= 400 ||
    lower.includes('dlt') ||
    lower.includes('template') ||
    lower.includes('otp') ||
    lower.includes('route') ||
    lower.includes('not allowed') ||
    lower.includes('website')
  );
}

async function callFast2SmsBulkV2({ apiKey, route, phone, otp }) {
  const payload =
    route === 'q'
      ? {
          route: 'q',
          message: `Your Prakhar India verification OTP is ${otp}. Valid for 5 minutes. Do not share it with anyone.`,
          language: 'english',
          flash: 0,
          numbers: phone
        }
      : {
          route: 'otp',
          variables_values: otp,
          numbers: phone
        };

  const resp = await fetch('https://www.fast2sms.com/dev/bulkV2', {
    method: 'POST',
    headers: {
      authorization: apiKey,
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10000)
  });

  let data = null;
  try {
    data = await resp.json();
  } catch (_) {
    data = null;
  }

  return { ok: resp.ok && data && data.return === true, status: resp.status, data };
}

async function callFast2SmsSmartOtp({ apiKey, otpId, phone, otp }) {
  const resp = await fetch('https://www.fast2sms.com/dev/otp/send', {
    method: 'POST',
    headers: {
      authorization: apiKey,
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      otp_id: otpId,
      mobile: phone,
      otp,
      otp_expiry: Math.ceil(OTP_TTL_SECONDS / 60)
    }),
    signal: AbortSignal.timeout(10000)
  });

  let data = null;
  try {
    data = await resp.json();
  } catch (_) {
    data = null;
  }

  return { ok: resp.ok && data && data.return === true, status: resp.status, data };
}

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return sendJson(res, 204, {}, { Allow: 'POST, OPTIONS' });
  }
  if (req.method !== 'POST') {
    return sendJson(
      res,
      405,
      { ok: false, error: 'Method not allowed. Use POST.' },
      { Allow: 'POST, OPTIONS' }
    );
  }

  // Disabled by default to eliminate SMS pumping risk while Supabase Auth is active.
  if (process.env.ENABLE_FAST2SMS_OTP !== 'true') {
    return sendJson(res, 410, {
      ok: false,
      error: 'Legacy Fast2SMS OTP endpoint is disabled to prevent SMS pumping. Sign in via Supabase Client Portal.'
    });
  }

  if (!isAllowedOrigin(req.headers && req.headers.origin)) {
    return sendJson(res, 403, { ok: false, error: 'Origin not allowed.' });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (_) {
    return sendJson(res, 400, { ok: false, error: 'Invalid JSON request body.' });
  }

  const clientIp = getClientIp(req);
  const captcha = await verifyTurnstileToken(body.captchaToken, clientIp);
  if (!captcha.ok) {
    return sendJson(res, 400, { ok: false, error: captcha.error });
  }

  const ipQuota = checkAndMarkIpQuota(clientIp);
  if (!ipQuota.allowed) {
    return sendJson(
      res,
      429,
      {
        ok: false,
        error: 'Too many OTP requests from this network. Please retry later.',
        retryAfterSeconds: ipQuota.retryAfterSeconds
      },
      { 'Retry-After': String(ipQuota.retryAfterSeconds) }
    );
  }

  const phone = cleanIndianPhone(body.phone);
  if (!phone) {
    return sendJson(res, 400, {
      ok: false,
      error: 'Please enter a valid 10-digit Indian mobile number.'
    });
  }

  const mode = body.mode === 'signup' ? 'signup' : 'login';
  if (mode === 'signup') {
    const cleanName = String(body.name || '').trim();
    if (cleanName.length < 2) {
      return sendJson(res, 400, {
        ok: false,
        error: 'Please enter your full name before requesting OTP.'
      });
    }
  }

  const apiKey = (process.env.FAST2SMS_API_KEY || '').trim();
  if (!apiKey) {
    return sendJson(res, 500, {
      ok: false,
      error: 'Fast2SMS API key is not configured on the server.'
    });
  }

  const cooldown = checkAndMarkSendCooldown(phone);
  if (!cooldown.allowed) {
    return sendJson(
      res,
      429,
      {
        ok: false,
        error: `Please wait ${cooldown.retryAfterSeconds}s before requesting another OTP.`,
        retryAfterSeconds: cooldown.retryAfterSeconds
      },
      { 'Retry-After': String(cooldown.retryAfterSeconds) }
    );
  }

  let challengeToken;
  const otp = generateNumericOtp(6);
  try {
    challengeToken = createChallengeToken({ phone, otp, mode });
  } catch (err) {
    resetSendCooldown(phone);
    return sendJson(res, 500, {
      ok: false,
      error: 'Server OTP configuration is incomplete.'
    });
  }

  try {
    const configuredOtpId = (process.env.FAST2SMS_OTP_ID || '').trim();
    let result;
    let routeUsed = (process.env.FAST2SMS_ROUTE || 'otp').trim();

    if (configuredOtpId) {
      routeUsed = 'smart_otp';
      result = await callFast2SmsSmartOtp({
        apiKey,
        otpId: configuredOtpId,
        phone,
        otp
      });
    } else {
      result = await callFast2SmsBulkV2({
        apiKey,
        route: routeUsed,
        phone,
        otp
      });

      if (
        !result.ok &&
        routeUsed === 'otp' &&
        process.env.FAST2SMS_ALLOW_Q_FALLBACK !== 'false'
      ) {
        const primaryMsg = normalizeFast2SmsMessage(result.data, 'Fast2SMS OTP route failed.');
        if (shouldFallbackToQuickRoute(result.status, primaryMsg)) {
          const fallbackRes = await callFast2SmsBulkV2({
            apiKey,
            route: 'q',
            phone,
            otp
          });
          if (fallbackRes.ok) {
            result = fallbackRes;
            routeUsed = 'q';
          } else {
            result = fallbackRes;
          }
        }
      }
    }

    if (!result.ok) {
      resetSendCooldown(phone);
      const gatewayMsg = normalizeFast2SmsMessage(
        result.data,
        'Unable to send OTP via Fast2SMS right now.'
      );
      const httpCode = result.status >= 400 && result.status < 500 ? 400 : 502;
      return sendJson(res, httpCode, {
        ok: false,
        error: gatewayMsg
      });
    }

    return sendJson(res, 200, {
      ok: true,
      challengeToken,
      expiresInSeconds: OTP_TTL_SECONDS,
      resendAfterSeconds: 30,
      maskedPhone: maskPhone(phone),
      route: routeUsed
    });
  } catch (err) {
    resetSendCooldown(phone);
    return sendJson(res, 502, {
      ok: false,
      error: 'Network timeout connecting to Fast2SMS gateway. Please retry.'
    });
  }
};
