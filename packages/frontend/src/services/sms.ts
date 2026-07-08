const SMS_PROVIDER = process.env.NEXT_PUBLIC_SMS_PROVIDER || 'kavenegar';
const SMS_API_KEY = process.env.SMS_API_KEY || '';

interface SendSmsParams {
  to: string;
  message: string;
  template?: string;
  tokens?: Record<string, string>;
}

async function sendViaKavenegar(params: SendSmsParams): Promise<boolean> {
  try {
    const response = await fetch(
      `https://api.kavenegar.com/v1/${SMS_API_KEY}/verify/lookup.json`,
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
    return response.ok;
  } catch {
    return false;
  }
}

async function sendViaFarazSms(params: SendSmsParams): Promise<boolean> {
  try {
    const response = await fetch('https://api.farazsms.com/v1/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SMS_API_KEY}`,
      },
      body: JSON.stringify({
        to: params.to,
        message: params.message,
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

export async function sendSms(params: SendSmsParams): Promise<boolean> {
  if (SMS_PROVIDER === 'kavenegar') {
    return sendViaKavenegar(params);
  }
  return sendViaFarazSms(params);
}

export async function sendOtp(phone: string, code: string): Promise<boolean> {
  return sendSms({
    to: phone,
    message: `Your verification code: ${code}`,
    template: 'otp',
    tokens: { token: code },
  });
}

export async function sendOrderStatus(phone: string, orderId: string, status: string, trackingCode?: string): Promise<boolean> {
  let message = `Order #${orderId} status: ${status}`;
  if (trackingCode) {
    message += `. Tracking: ${trackingCode}`;
  }
  return sendSms({ to: phone, message });
}
