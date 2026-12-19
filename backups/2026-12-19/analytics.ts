export type AnalyticsSource = 'google_ads' | 'facebook' | 'instagram' | 'organic' | 'direct' | 'other';

const analyticsEndpoint = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/track-analytics`;

function post(type: 'visit' | 'inquiry'): void {
  try {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
    if (anonKey) headers.Authorization = `Bearer ${anonKey}`;
    // keepAlive so in-flight events survive page navigation (e.g. redirect to /thank-you)
    fetch(analyticsEndpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({ type }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // analytics must never break the user flow
  }
}

export function trackVisit(): void {
  post('visit');
}

export function trackInquiry(): void {
  post('inquiry');
}
