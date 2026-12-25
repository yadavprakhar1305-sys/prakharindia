'use strict';

const crypto = require('crypto');

const OTP_TTL_SECONDS = 300;
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;
const RESEND_COOLDOWN_MS = 25 * 1000;
const MAX_VERIFY_ATTEMPTS = 5;

// Best-effort in-memory anti-abuse tracking inside warm serverless instances.
// Cryptographic verification remains 100% stateless across cold starts/instances.
const sendCooldownByPhone = new Map();
const failedAttemptsByNonce = new Map();

function pruneMapIfNeeded(map, nowMs, maxEntries = 2000) {
  if (map.size <= maxEntries) return;
  for (const [k, v] of map.entries()) {
    const expiresAt = typeof v === 'number' ? v : (v && v.expiresAt) || 0;
    if (expiresAt <= nowMs) map.delete(k);
    if (map.size <= Math.floor(maxEntries * 0.75)) break;
  }
}

function cleanIndianPhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  let normalized = digits;
  if (normalized.length === 12 && normalized.startsWith('91')) {
    normalized = normalized.slice(2);
  } else if (normalized.length === 11 && normalized.startsWith('0')) {
    normalized = normalized.slice(1);
  }
  return /^[6-9]\d{9}$/.test(normalized) ? normalized : null;
}

function maskPhone(phone) {
  return '******' + String(phone).slice(-4);
}

function getOtpSecret() {
  const secret = (process.env.OTP_SECRET || '').trim();
  if (!secret || secret.length < 16) {
    throw new Error('OTP_SECRET environment variable is missing or too short.');
  }
  return secret;
}

function hmacHex(secret, message) {
  return crypto.createHmac('sha256', secret).update(message).digest('hex');
}

function timingSafeEqualHex(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  if (!/^[0-9a-f]+$/i.test(a) || !/^[0-9a-f]+$/i.test(b) || a.length !== b.length) {
    return false;
  }
  const bufA = Buffer.from(a, 'hex');
  const bufB = Buffer.from(b, 'hex');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function generateNumericOtp(digits = 6) {
  const min = Math.pow(10, digits - 1);
  const max = Math.pow(10, digits);
  return String(crypto.randomInt(min, max));
}

function createChallengeToken({ phone, otp, mode = 'auth', ttlSeconds = OTP_TTL_SECONDS }) {
  const secret = getOtpSecret();
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const nonce = crypto.randomBytes(16).toString('hex');
  const h = hmacHex(secret, `${phone}:${nonce}:${otp}:${exp}`);
  const payload = {
    v: 1,
    p: phone,
    m: mode === 'signup' ? 'signup' : 'login',
    exp,
    n: nonce,
    h
  };
  return Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
}

function verifyChallengeToken({ token, phone, otp }) {
  if (!token || typeof token !== 'string') {
    return { ok: false, error: 'Missing OTP verification session. Please request a new OTP.' };
  }
  if (!/^\d{6}$/.test(String(otp || ''))) {
    return { ok: false, error: 'Please enter the exact 6-digit OTP.' };
  }

  let payload;
  try {
    const raw = Buffer.from(token, 'base64url').toString('utf8');
    payload = JSON.parse(raw);
  } catch (_) {
    return { ok: false, error: 'Invalid OTP session token. Please request a new OTP.' };
  }

  if (
    !payload ||
    payload.v !== 1 ||
    typeof payload.p !== 'string' ||
    typeof payload.n !== 'string' ||
    typeof payload.exp !== 'number' ||
    typeof payload.h !== 'string'
  ) {
    return { ok: false, error: 'Malformed OTP session. Please request a new OTP.' };
  }

  if (payload.p !== phone) {
    return { ok: false, error: 'Mobile number does not match the OTP request.' };
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (nowSec > payload.exp || payload.exp - nowSec > OTP_TTL_SECONDS + 120) {
    return { ok: false, error: 'OTP has expired. Please tap Resend OTP.' };
  }

  const nowMs = Date.now();
  const attemptRecord = failedAttemptsByNonce.get(payload.n);
  if (attemptRecord && attemptRecord.count >= MAX_VERIFY_ATTEMPTS) {
    return { ok: false, error: 'Too many invalid OTP attempts. Please request a fresh OTP.' };
  }

  const secret = getOtpSecret();
  const expectedHex = hmacHex(secret, `${payload.p}:${payload.n}:${otp}:${payload.exp}`);
  if (!timingSafeEqualHex(payload.h, expectedHex)) {
    pruneMapIfNeeded(failedAttemptsByNonce, nowMs);
    const nextCount = (attemptRecord ? attemptRecord.count : 0) + 1;
    failedAttemptsByNonce.set(payload.n, {
      count: nextCount,
      expiresAt: payload.exp * 1000
    });
    const remaining = Math.max(0, MAX_VERIFY_ATTEMPTS - nextCount);
    return {
      ok: false,
      error: remaining > 0
        ? `Incorrect OTP. ${remaining} attempt${remaining === 1 ? '' : 's'} remaining.`
        : 'Too many invalid OTP attempts. Please request a fresh OTP.'
    };
  }

  failedAttemptsByNonce.delete(payload.n);
  return { ok: true, mode: payload.m || 'auth', phone: payload.p };
}

function checkAndMarkSendCooldown(phone) {
  const nowMs = Date.now();
  const allowedAt = sendCooldownByPhone.get(phone) || 0;
  if (allowedAt > nowMs) {
    const waitSeconds = Math.max(1, Math.ceil((allowedAt - nowMs) / 1000));
    return { allowed: false, retryAfterSeconds: waitSeconds };
  }
  pruneMapIfNeeded(sendCooldownByPhone, nowMs);
  sendCooldownByPhone.set(phone, nowMs + RESEND_COOLDOWN_MS);
  return { allowed: true, retryAfterSeconds: 0 };
}

function resetSendCooldown(phone) {
  if (phone) sendCooldownByPhone.delete(phone);
}

function createSessionToken({ phone, name, city, goal, mode, ttlSeconds = SESSION_TTL_SECONDS }) {
  const secret = getOtpSecret();
  const iat = Math.floor(Date.now() / 1000);
  const exp = iat + ttlSeconds;
  const payload = {
    v: 1,
    p: phone,
    name: String(name || 'Verified Client').slice(0, 80),
    city: String(city || 'Varanasi').slice(0, 60),
    goal: String(goal || 'Ghar Banwana Hai').slice(0, 80),
    m: mode || 'auth',
    iat,
    exp
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = hmacHex(secret, encoded);
  return `${encoded}.${sig}`;
}

async function readJsonBody(req, maxBytes = 16384) {
  if (req && req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
      return req.body;
    }
    const rawStr = Buffer.isBuffer(req.body) ? req.body.toString('utf8') : String(req.body);
    if (!rawStr.trim()) return {};
    return JSON.parse(rawStr);
  }

  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('Request payload too large.'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!chunks.length) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  for (const [key, value] of Object.entries(extraHeaders)) {
    res.setHeader(key, value);
  }
  res.end(JSON.stringify(payload));
}

function isHttpsRequest(req) {
  const proto = String((req && req.headers && req.headers['x-forwarded-proto']) || '').toLowerCase();
  return proto === 'https' || process.env.VERCEL === '1';
}

module.exports = {
  OTP_TTL_SECONDS,
  SESSION_TTL_SECONDS,
  cleanIndianPhone,
  maskPhone,
  getOtpSecret,
  generateNumericOtp,
  createChallengeToken,
  verifyChallengeToken,
  checkAndMarkSendCooldown,
  resetSendCooldown,
  createSessionToken,
  readJsonBody,
  sendJson,
  isHttpsRequest,
  _internals: {
    sendCooldownByPhone,
    failedAttemptsByNonce
  }
};
