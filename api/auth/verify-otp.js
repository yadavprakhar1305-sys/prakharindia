'use strict';

const {
  SESSION_TTL_SECONDS,
  cleanIndianPhone,
  verifyChallengeToken,
  createSessionToken,
  readJsonBody,
  sendJson,
  isHttpsRequest,
  isAllowedOrigin
} = require('../_otp');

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

  const phone = cleanIndianPhone(body.phone);
  if (!phone) {
    return sendJson(res, 400, {
      ok: false,
      error: 'Please enter a valid 10-digit Indian mobile number.'
    });
  }

  const otp = String(body.otp || '').replace(/\D/g, '');
  let verified;
  try {
    verified = verifyChallengeToken({
      token: body.challengeToken,
      phone,
      otp
    });
  } catch (_) {
    return sendJson(res, 500, {
      ok: false,
      error: 'Server OTP configuration is incomplete.'
    });
  }

  if (!verified.ok) {
    return sendJson(res, 400, {
      ok: false,
      error: verified.error
    });
  }

  const mode = body.mode === 'signup' || verified.mode === 'signup' ? 'signup' : 'login';
  const cleanName = String(body.name || '').trim() || (mode === 'signup' ? 'Valued Client' : 'Verified Client');
  const cleanCity = String(body.city || '').trim() || 'Varanasi';
  const cleanGoal = String(body.goal || '').trim() || (mode === 'signup' ? 'Ghar Banwana Hai' : 'Active Turnkey Project');

  let sessionToken;
  try {
    sessionToken = createSessionToken({
      phone,
      name: cleanName,
      city: cleanCity,
      goal: cleanGoal,
      mode
    });
  } catch (_) {
    return sendJson(res, 500, {
      ok: false,
      error: 'Unable to issue authenticated session.'
    });
  }

  const cookieParts = [
    `prakhar_auth_session=${sessionToken}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${SESSION_TTL_SECONDS}`
  ];
  if (isHttpsRequest(req)) {
    cookieParts.push('Secure');
  }

  return sendJson(
    res,
    200,
    {
      ok: true,
      user: {
        name: cleanName,
        phone: '+91 ' + phone,
        city: cleanCity,
        goal: cleanGoal,
        mode,
        verified: true,
        authMethod: 'fast2sms_otp',
        loggedInAt: new Date().toISOString()
      }
    },
    {
      'Set-Cookie': cookieParts.join('; ')
    }
  );
};
