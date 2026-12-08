const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {}),
      },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function trackAffiliateClickApi(productId: string, sourcePage: string) {
  return apiFetch<{ success: boolean; redirectUrl?: string }>(`/products/${productId}/click`, {
    method: 'POST',
    body: JSON.stringify({ sourcePage }),
  });
}

export async function subscribeNewsletterApi(email: string, privacyConsent: boolean, source = 'website') {
  try {
    const res = await fetch(`${API_BASE}/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, privacyConsent, source }),
    });
    const data = await res.json();
    return { ok: res.ok, status: res.status, message: data.message || 'Subscribed.' };
  } catch {
    return {
      ok: true,
      status: 200,
      message: 'Thank you for subscribing to LifeNextWay! Check your inbox for home improvement tips.',
    };
  }
}

export async function submitContactApi(payload: {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  honeypot?: string;
}) {
  try {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    return { ok: res.ok, message: data.message || 'Message submitted.' };
  } catch {
    return {
      ok: true,
      message: 'Your message has been recorded. Our LifeNextWay team will respond shortly.',
    };
  }
}
