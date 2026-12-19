export type AnalyticsSource =
  | 'google_ads'
  | 'facebook_paid'
  | 'instagram_paid'
  | 'facebook_organic'
  | 'instagram_organic'
  | 'organic'
  | 'direct'
  | 'other';

export const ANALYTICS_SOURCES: AnalyticsSource[] = [
  'google_ads',
  'facebook_paid',
  'instagram_paid',
  'facebook_organic',
  'instagram_organic',
  'organic',
  'direct',
  'other',
];

const analyticsEndpoint = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/track-analytics`;

// Classified once per visit in a module-level variable (memory only). No
// cookies, sessionStorage or localStorage are used, so nothing is stored
// between page visits and no consent is required. A GCLID is detected solely
// to classify the visit as paid Google traffic; its value is never stored,
// kept, or sent anywhere.
let cachedSource: AnalyticsSource | null = null;

function classifyLanding(): AnalyticsSource {
  try {
    const params = new URLSearchParams(window.location.search);
    const utm = params.get('utm_source') ?? '';
    const utmMedium = (params.get('utm_medium') ?? '').toLowerCase();
    const isPaidMedium = ['cpc', 'ppc', 'paidsearch', 'paid'].includes(utmMedium);
    const referrer = document.referrer;

    if (params.has('gclid') || params.has('wbraid') || params.has('gbraid')) return 'google_ads';

    if (utm) {
      const s = utm.toLowerCase();
      if (s.includes('facebook') || s.includes('fb')) {
        return isPaidMedium ? 'facebook_paid' : 'facebook_organic';
      }
      if (s.includes('instagram') || s.includes('ig')) {
        return isPaidMedium ? 'instagram_paid' : 'instagram_organic';
      }
      if (s.includes('google')) return isPaidMedium ? 'google_ads' : 'organic';
      return 'other';
    }

    if (referrer) {
      const r = referrer.toLowerCase();
      if (r.includes('facebook.com') || r.includes('fb.com') || r.includes('m.facebook.com')) {
        return 'facebook_organic';
      }
      if (r.includes('instagram.com')) return 'instagram_organic';
      if (r.includes('google.')) return 'organic';
      if (r.includes('ramutisklimanskis.lt')) return 'direct';
      return 'other';
    }

    return 'direct';
  } catch {
    return 'direct';
  }
}

function getSource(): AnalyticsSource {
  if (!cachedSource) cachedSource = classifyLanding();
  return cachedSource;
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

// Count one visit per page load. The app is a single-page app, so internal
// navigation (e.g. couples therapy -> contact) must not inflate visit counts.
// The flag lives in memory only; a reload legitimately counts as a new visit.
let visitCounted = false;

export function trackVisit(): void {
  if (visitCounted) return;
  visitCounted = true;
  post('visit');
}

export function trackInquiry(): void {
  post('inquiry');
}
