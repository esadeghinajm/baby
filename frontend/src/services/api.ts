const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://api.babyy.example.com/api';

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || `API Error: ${res.status}`);
  }
  return res.json();
}

export const api = {
  products: {
    list: (params?: Record<string, string>) => {
      const qs = params ? `?${new URLSearchParams(params)}` : '';
      return fetchApi<{ products: any[]; total: number }>(`/products${qs}`);
    },
    get: (id: string) => fetchApi<any>(`/products/${id}`),
  },
  categories: {
    list: () => fetchApi<{ categories: any[] }>('/categories'),
  },
  orders: {
    list: () => fetchApi<{ orders: any[] }>('/orders'),
    create: (order: any) =>
      fetchApi<any>('/orders', { method: 'POST', body: JSON.stringify(order) }),
    updateStatus: (id: string, status: string, trackingCode?: string) =>
      fetchApi<any>(`/orders/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status, trackingCode }),
      }),
  },
  discounts: {
    list: () => fetchApi<{ discounts: any[] }>('/discounts'),
    create: (discount: any) =>
      fetchApi<any>('/discounts', { method: 'POST', body: JSON.stringify(discount) }),
    update: (id: string, data: any) =>
      fetchApi<any>(`/discounts/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    delete: (id: string) =>
      fetchApi<void>(`/discounts/${id}`, { method: 'DELETE' }),
  },
  auth: {
    sendOtp: (phone: string) =>
      fetchApi<{ message: string; code?: string }>('/auth/send-otp', {
        method: 'POST',
        body: JSON.stringify({ phone }),
      }),
    verifyOtp: (phone: string, code: string) =>
      fetchApi<{ message: string; token: string; userId: string }>('/auth/verify-otp', {
        method: 'POST',
        body: JSON.stringify({ phone, code }),
      }),
  },
};
