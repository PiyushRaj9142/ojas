/**
 * Vercel Serverless Function: /api/send-otp
 * Generates a secure 6-digit OTP, signs a stateless HMAC verification token,
 * and dispatches the OTP via configured SMS provider (Fast2SMS / MSG91 / Twilio).
 */

const crypto = require('crypto');

function normalizePhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 10) return digits;
  if (digits.length > 10 && digits.startsWith('91')) return digits.slice(-10);
  return digits;
}

function isValidIndianPhone(phone) {
  return phone.length === 10 && /^[6-9]\d{9}$/.test(phone);
}

function getSigningSecret() {
  return (process.env.SECRET_KEY || process.env.GEMINI_API_KEY || 'ojas-otp-signing-secret').trim();
}

function signOtpToken(phone, otp, expiresAtMs) {
  const otpHash = crypto.createHash('sha256').update(`${otp}:${phone}`).digest('hex');
  const payload = Buffer.from(JSON.stringify({ phone, otpHash, exp: expiresAtMs })).toString('base64url');
  const sig = crypto.createHmac('sha256', getSigningSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

async function sendViaFast2Sms(phone, otp) {
  const apiKey = (process.env.SMS_API_KEY || '').trim();
  if (!apiKey) {
    return { success: false, error: 'Fast2SMS API key (SMS_API_KEY) is not configured.' };
  }
  const res = await fetch('https://www.fast2sms.com/dev/bulkV2', {
    method: 'POST',
    headers: {
      authorization: apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      variables_values: otp,
      route: 'otp',
      numbers: phone,
    }),
  });
  const data = await res.json();
  if (data && data.return) {
    return { success: true, provider: 'Fast2SMS', messageId: data.request_id };
  }
  return {
    success: false,
    provider: 'Fast2SMS',
    error: (data && data.message) || 'Fast2SMS rejected the OTP request.',
  };
}

async function sendViaMsg91(phone, otp) {
  const authKey = (process.env.MSG91_AUTH_KEY || '').trim();
  const templateId = (process.env.MSG91_TEMPLATE_ID || '').trim();
  if (!authKey) {
    return { success: false, error: 'MSG91 Auth Key (MSG91_AUTH_KEY) is not configured.' };
  }
  const url = `https://control.msg91.com/api/v5/otp?template_id=${encodeURIComponent(templateId)}&mobile=91${phone}&otp=${otp}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      authkey: authKey,
      'Content-Type': 'application/json',
    },
  });
  const data = await res.json();
  if (data && data.type === 'success') {
    return { success: true, provider: 'MSG91', messageId: data.request_id };
  }
  return {
    success: false,
    provider: 'MSG91',
    error: (data && data.message) || 'MSG91 OTP delivery failed.',
  };
}

async function sendViaTwilio(phone, otp) {
  const accountSid = (process.env.TWILIO_ACCOUNT_SID || '').trim();
  const authToken = (process.env.TWILIO_AUTH_TOKEN || '').trim();
  const fromNumber = (process.env.TWILIO_PHONE_NUMBER || '').trim();
  if (!accountSid || !authToken || !fromNumber) {
    return { success: false, error: 'Twilio credentials are not fully configured.' };
  }
  const url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
  const authHeader = Buffer.from(`${accountSid}:${authToken}`).toString('base64');
  const form = new URLSearchParams({
    To: `+91${phone}`,
    From: fromNumber,
    Body: `Your OJAS Smart Cold Storage verification OTP is: ${otp}. Valid for 5 minutes.`,
  });
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${authHeader}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: form.toString(),
  });
  const data = await res.json();
  if (res.ok && data && data.sid) {
    return { success: true, provider: 'Twilio', messageId: data.sid };
  }
  return {
    success: false,
    provider: 'Twilio',
    error: (data && data.message) || 'Twilio SMS delivery failed.',
  };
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
  if (!isValidIndianPhone(cleanPhone)) {
    return res.status(400).json({
      success: false,
      error: 'Please enter a valid 10-digit Indian mobile number.',
    });
  }

  const otp = String(crypto.randomInt(100000, 999999));
  const expiryMinutes = Number(process.env.OTP_EXPIRY_MINUTES || 5);
  const expiresAtMs = Date.now() + expiryMinutes * 60 * 1000;
  const otpToken = signOtpToken(cleanPhone, otp, expiresAtMs);

  const provider = (process.env.SMS_PROVIDER || '').trim().toUpperCase();
  const isProd = (process.env.OTP_MODE || '').trim().toLowerCase() === 'production';

  let smsResult;
  try {
    if (provider === 'TWILIO' || (!provider && process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN)) {
      smsResult = await sendViaTwilio(cleanPhone, otp);
    } else if (provider === 'MSG91' || (!provider && process.env.MSG91_AUTH_KEY)) {
      smsResult = await sendViaMsg91(cleanPhone, otp);
    } else if (provider === 'FAST2SMS' || (!provider && process.env.SMS_API_KEY)) {
      smsResult = await sendViaFast2Sms(cleanPhone, otp);
    } else if (!isProd) {
      smsResult = { success: true, provider: 'DevMock', debugOtp: otp };
    } else {
      return res.status(500).json({
        success: false,
        error: 'No SMS provider credentials configured in production.',
      });
    }
  } catch (err) {
    return res.status(502).json({
      success: false,
      error: err?.message || 'Network error while dispatching SMS OTP.',
    });
  }

  if (!smsResult.success) {
    return res.status(502).json({
      success: false,
      provider: smsResult.provider,
      error: smsResult.error || 'Failed to send SMS OTP.',
    });
  }

  const responsePayload = {
    success: true,
    provider: smsResult.provider,
    message: `Verification OTP sent to +91 ******${cleanPhone.slice(-4)}`,
    otpToken,
    expiresInSeconds: expiryMinutes * 60,
  };

  if (!isProd) {
    responsePayload.devOtp = otp;
  }

  return res.status(200).json(responsePayload);
}

module.exports = handler;
