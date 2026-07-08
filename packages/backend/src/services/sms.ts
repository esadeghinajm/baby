const API_KEY = process.env.SMS_API_KEY || '';
const PROVIDER = process.env.SMS_PROVIDER || 'kavenegar';

interface SmsParams {
  to: string;
  message: string;
  template?: string;
  tokens?: Record<string, string>;
}

async function sendKavenegar(params: SmsParams): Promise<boolean> {
  try {
    const res = await fetch(
      `https://api.kavenegar.com/v1/${API_KEY}/verify/lookup.json`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          receptor: params.to,
          template: params.template || 'verify',
          ...params.tokens,
        }),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

async function sendFarazSms(params: SmsParams): Promise<boolean> {
  try {
    const res = await fetch('https://api.farazsms.com/v1/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({ to: params.to, message: params.message }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function sendSms(params: SmsParams): Promise<boolean> {
  if (PROVIDER === 'kavenegar') return sendKavenegar(params);
  return sendFarazSms(params);
}

export async function sendOtp(phone: string, code: string): Promise<boolean> {
  return sendSms({ to: phone, message: `Your code: ${code}`, template: 'otp', tokens: { token: code } });
}

export async function sendOrderUpdate(phone: string, orderId: string, status: string, tracking?: string): Promise<boolean> {
  let msg = `Order #${orderId}: ${status}`;
  if (tracking) msg += `. Tracking: ${tracking}`;
  return sendSms({ to: phone, message: msg });
}
