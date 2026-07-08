interface ZarinPalRequest {
  amount: number;
  description: string;
  callbackUrl: string;
  mobile?: string;
  email?: string;
}

interface ZarinPalResponse {
  status: number;
  authority: string;
  url: string;
}

const ZARINPAL_MERCHANT_ID = process.env.NEXT_PUBLIC_ZARINPAL_MERCHANT_ID || 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx';
const ZARINPAL_BASE = process.env.NODE_ENV === 'production'
  ? 'https://www.zarinpal.com/pg/rest/WebGate'
  : 'https://sandbox.zarinpal.com/pg/rest/WebGate';

export async function requestPayment(data: ZarinPalRequest): Promise<ZarinPalResponse> {
  const response = await fetch(`${ZARINPAL_BASE}/PaymentRequest.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      MerchantID: ZARINPAL_MERCHANT_ID,
      Amount: data.amount,
      Description: data.description,
      CallbackURL: data.callbackUrl,
      Mobile: data.mobile,
      Email: data.email,
    }),
  });

  const result = await response.json();

  if (result.Status !== 100) {
    throw new Error(`ZarinPal Error: ${result.Status}`);
  }

  const gateBase = process.env.NODE_ENV === 'production'
    ? 'https://www.zarinpal.com/pg/StartPay'
    : 'https://sandbox.zarinpal.com/pg/StartPay';

  return {
    status: result.Status,
    authority: result.Authority,
    url: `${gateBase}/${result.Authority}`,
  };
}

export async function verifyPayment(authority: string, amount: number): Promise<boolean> {
  const response = await fetch(`${ZARINPAL_BASE}/PaymentVerification.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      MerchantID: ZARINPAL_MERCHANT_ID,
      Authority: authority,
      Amount: amount,
    }),
  });

  const result = await response.json();
  return result.Status === 100;
}
