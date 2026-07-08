interface ZarinPalRequest {
  amount: number;
  description: string;
  callbackUrl: string;
  mobile?: string;
}

interface ZarinPalResponse {
  status: number;
  authority: string;
  url: string;
}

const MERCHANT_ID = process.env.ZARINPAL_MERCHANT_ID || 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx';
const BASE_URL = process.env.NODE_ENV === 'production'
  ? 'https://www.zarinpal.com/pg/rest/WebGate'
  : 'https://sandbox.zarinpal.com/pg/rest/WebGate';
const GATE_URL = process.env.NODE_ENV === 'production'
  ? 'https://www.zarinpal.com/pg/StartPay'
  : 'https://sandbox.zarinpal.com/pg/StartPay';

export async function requestPayment(data: ZarinPalRequest): Promise<ZarinPalResponse> {
  const response = await fetch(`${BASE_URL}/PaymentRequest.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      MerchantID: MERCHANT_ID,
      Amount: data.amount,
      Description: data.description,
      CallbackURL: data.callbackUrl,
      Mobile: data.mobile,
    }),
  });

  const result = await response.json();

  if (result.Status !== 100) {
    throw new Error(`ZarinPal payment request failed with status: ${result.Status}`);
  }

  return {
    status: result.Status,
    authority: result.Authority,
    url: `${GATE_URL}/${result.Authority}`,
  };
}

export async function verifyPayment(authority: string, amount: number): Promise<boolean> {
  const response = await fetch(`${BASE_URL}/PaymentVerification.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      MerchantID: MERCHANT_ID,
      Authority: authority,
      Amount: amount,
    }),
  });

  const result = await response.json();
  return result.Status === 100;
}
