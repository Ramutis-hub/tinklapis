export type AnalyticsSource = 'google_ads' | 'facebook' | 'instagram' | 'organic' | 'direct' | 'other';

const STORAGE_KEY = 'traffic-source';
const analyticsEndpoint = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/track-analytics`;

function classifyLanding(): AnalyticsSource {
  try {
    const params = new URLSearchParams(window.location.search);
    const utm = params.get('utm_source') ?? '';
    const medium = (params.get('utm_medium') ?? '').toLowerCase();
    const referrer = document.referrer;

    if (utm) {
      const s = utm.toLowerCase();
      if (s.includes('facebook')) return 'facebook';
      if (s.includes('instagram')) return 'instagram';
      if (s.includes('google')) return medium === 'cpc' || medium === 'ppc' || medium === 'paidsearch' ? 'google_ads' : 'organic';
      return 'other';
    }
    if (referrer) {
      const r = referrer.toLowerCase();
      if (r.includes('google.') && medium === 'cpc') return 'google_ads';
      if (r.includes('google.')) return 'organic';
      if (r.includes('facebook.')) return 'facebook';
      if (r.includes('instagram.')) return 'instagram';
      if (r.startsWith('https://ramutisklimanskis.lt') || r.startsWith('http://ramutisklimanskis.lt')) return 'direct';
      return 'other';
    }
    return 'direct';
  } catch {
    return 'direct';
  }
}

// Ad tags land on a marketing URL; the source must be remembered from that
// moment because the browser sends neither URL params nor cross-origin
// referrers on later requests (e.g. the inquiry event on /thank-you).
function getSource(): AnalyticsSource {
  try {
    const cached = sessionStorage.getItem(STORAGE_KEY);
    if (cached) return cached as AnalyticsSource;
    const source = classifyLanding();
    sessionStorage.setItem(STORAGE_KEY, source);
    return source;
  } catch {
    return 'direct';
  }
}

function post(type: 'visit' | 'inquiry'): void {
  try {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
    if (anonKey) headers.Authorization = `Bearer ${anonKey}`;
    // keepAlive so in-flight events survive page navigation (e.g. redirect to /thank-you)
    fetch(analyticsEndpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({ type, source: getSource() }),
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
