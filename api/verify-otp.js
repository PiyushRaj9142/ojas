/**
 * Vercel Serverless Function: /api/verify-otp
 * Verifies the 6-digit OTP against the signed stateless HMAC token.
 */

const crypto = require('crypto');

function normalizePhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 10) return digits;
  if (digits.length > 10 && digits.startsWith('91')) return digits.slice(-10);
  return digits;
}

function getSigningSecret() {
  return (process.env.SECRET_KEY || process.env.GEMINI_API_KEY || 'ojas-otp-signing-secret').trim();
}

async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ success: false, error: 'Method not allowed' });

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const cleanPhone = normalizePhone(body?.phoneNumber || body?.phone_number || body?.mobile);
  const otp = String(body?.otp || '').trim();
  const otpToken = String(body?.otpToken || '').trim();

  if (!cleanPhone || !otp || !otpToken || !otpToken.includes('.')) {
    return res.status(400).json({
      success: false,
      error: 'Missing phone number, OTP code, or verification token.',
    });
  }

  const [payloadB64, sig] = otpToken.split('.');
  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payloadB64)
    .digest('base64url');

  if (sig !== expectedSig) {
    return res.status(400).json({
      success: false,
      error: 'Invalid verification session. Please request a new OTP.',
    });
  }

  let payload;
  try {
    payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
  } catch {
    return res.status(400).json({ success: false, error: 'Corrupted verification token.' });
  }

  if (Date.now() > Number(payload.exp)) {
    return res.status(400).json({
      success: false,
      error: 'OTP has expired. Please request a new OTP.',
    });
  }

  if (payload.phone !== cleanPhone) {
    return res.status(400).json({
      success: false,
      error: 'Mobile number mismatch.',
    });
  }

  const enteredHash = crypto.createHash('sha256').update(`${otp}:${cleanPhone}`).digest('hex');
  if (enteredHash !== payload.otpHash) {
    return res.status(400).json({
      success: false,
      error: 'Incorrect OTP code. Please check your SMS and try again.',
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Mobile number verified successfully!',
  });
}

module.exports = handler;
