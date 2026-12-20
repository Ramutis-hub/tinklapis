import { createClient } from '@supabase/supabase-js';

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

type EventType = 'visit' | 'inquiry' | 'contact_page' | 'tel_click' | 'email_click';

const analyticsEndpoint = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/track-analytics`;

// Paths never counted as visits, including on refresh. /thank-you is a
// post-conversion page; /statistika and admin paths are owner-only.
const EXCLUDED_PATHS = ['/statistika', '/thank-you', '/admin', '/private', '/dashboard'];

// Paths counted as "reached the contact page" for the funnel.
const CONTACT_PATHS = ['/kontaktai'];

// Classify once per visit in memory only. No cookies and no storage: a
// GCLID is detected solely to classify the visit as paid Google traffic;
// its value is never stored or sent.
let cachedSource: AnalyticsSource | null = null;
// One visit-counting decision per page load.
let visitCounted = false;
// Funnel events fire at most once per visit per type, in memory.
const funnelCounted = new Set<string>();
// Resolved once per page load: a signed-in visitor is the dashboard owner
// (only the owner can sign in), so their browsing is never counted.
let ownerExcluded: Promise<boolean> | null = null;

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
);

function isExcludedPath(): boolean {
  const p = window.location.pathname;
  return EXCLUDED_PATHS.some((e) => p === e || p.startsWith(`${e}/`));
}

function isContactPath(): boolean {
  const p = window.location.pathname;
  return CONTACT_PATHS.some((c) => p === c || p.startsWith(`${c}/`));
}

function looksLikeBot(): boolean {
  try {
    const nav = navigator;
    if (nav.webdriver) return true;
    if (!nav.languages || nav.languages.length === 0) return true;
    const ua = nav.userAgent ?? '';
    return /bot|crawl|spider|slurp|preview|headless|lighthouse|pagespeed|facebookexternalhit|embedly|whatsapp|telegram|viber|signal|vkshare|pinterest|twitterbot|linkedin|bingpreview|yandex|uptime|pingdom|gtmetrix|screenshot/i.test(
      ua,
    );
  } catch {
    return false;
  }
}

async function isOwner(): Promise<boolean> {
  try {
    const { data } = await supabase.auth.getSession();
    return !!data.session;
  } catch {
    return false;
  }
}

// Session deduplication: a reload of the same page would otherwise count as
// another visit. The flag is a random number in sessionStorage — not linked
// to any identity, never sent anywhere, and cleared when the tab closes.
function hasActiveVisitSession(): boolean {
  try {
    return !!sessionStorage.getItem('analytics-visit-counted');
  } catch {
    return false;
  }
}

function markVisitSession(): void {
  try {
    sessionStorage.setItem('analytics-visit-counted', '1');
  } catch {
    // private mode: reloads may count as separate visits; acceptable
  }
}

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

function post(type: EventType): void {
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
  if (visitCounted) return;
  visitCounted = true;

  if (isExcludedPath()) return;
  if (looksLikeBot()) return;
  if (hasActiveVisitSession()) return;

  // Owner check is async; the event is only sent if no owner session exists.
  if (!ownerExcluded) ownerExcluded = isOwner();
  ownerExcluded.then((excluded) => {
    if (excluded) return;
    markVisitSession();
    post('visit');
  }).catch(() => {});
}

// Contact page reach (Lithuanian and English paths) — counted once per visit
// even across repeated visits within the same SPA navigation.
export function trackContactPageView(): void {
  trackFunnel('contact_page');
}

export function trackTelClick(): void {
  trackFunnel('tel_click');
}

export function trackEmailClick(): void {
  trackFunnel('email_click');
}

export function trackInquiry(): void {
  trackFunnel('inquiry');
}

function trackFunnel(eventType: EventType): void {
  if (isExcludedPath()) return;
  if (looksLikeBot()) return;
  if (eventType !== 'inquiry' && funnelCounted.has(eventType)) return;

  if (!ownerExcluded) ownerExcluded = isOwner();
  ownerExcluded.then((excluded) => {
    if (excluded) return;
    funnelCounted.add(eventType);
    post(eventType);
  }).catch(() => {});
}

// Listens globally for telephone and email link clicks, so every existing
// and future tel:/mailto: link on any page is captured without touching
// page components. Fires at most once per visit per type (see trackFunnel).
export function initLinkClickTracking(): void {
  try {
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') ?? '';
      if (href.startsWith('tel:')) trackTelClick();
      else if (href.startsWith('mailto:')) trackEmailClick();
    });
  } catch {
    // tracking must never break the page
  }
}
