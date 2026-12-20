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

type EventType = 'visit' | 'inquiry' | 'contact_page' | 'contact_page_view' | 'tel_click' | 'email_click';

const analyticsEndpoint = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/track-analytics`;

// Paths never counted as visits, including on refresh. /thank-you is a
// post-conversion page; /statistika and admin paths are owner-only.
const EXCLUDED_PATHS = ['/statistika', '/thank-you', '/admin', '/private', '/dashboard'];

// Classify once per session, remembered in sessionStorage so the ORIGINAL
// traffic source survives reloads and in-site navigation for the whole
// browser session (a plain string, never linked to identity).
const SOURCE_KEY = 'analytics-source';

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

// Bolt.new preview, localhost and any non-production host never count.
// The real site is served from ramutisklimanskis.lt (and www / .eu alias).
function isTestEnvironment(): boolean {
  if (import.meta.env.DEV) return true;
  try {
    const h = window.location.hostname.toLowerCase();
    return h === 'localhost' || h === '127.0.0.1' || h === '0.0.0.0' ||
      h.endsWith('.localhost') || h.endsWith('.bolt.preview') ||
      h.endsWith('boltnew.com') || h.endsWith('bolt.dev') ||
      h.endsWith('webcontainer.io') || h.endsWith('bolt.new') ||
      // locally built preview servers reached by IP or LAN
      /^(10\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.)/.test(h) ||
      h === '[::1]';
  } catch {
    return false;
  }
}

function isExcludedPath(): boolean {
  const p = window.location.pathname;
  return EXCLUDED_PATHS.some((e) => p === e || p.startsWith(`${e}/`));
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

// Exposed so the statistics page can show whether the current browser is in
// a preview/development environment (where counting is disabled entirely).
export function isTestEnvironmentActive(): boolean {
  return isTestEnvironment();
}

// Local switch on the statistics page: "don't count my visits". Stored in
// localStorage so it persists after the browser is closed. A plain boolean,
// no identity data.
const OPT_OUT_KEY = 'analytics-exclude-own';

export function isOwnVisitsExcluded(): boolean {
  try {
    return localStorage.getItem(OPT_OUT_KEY) === '1';
  } catch {
    return false;
  }
}

export function setOwnVisitsExcluded(excluded: boolean): void {
  try {
    if (excluded) localStorage.setItem(OPT_OUT_KEY, '1');
    else localStorage.removeItem(OPT_OUT_KEY);
  } catch {
    // storage unavailable: the switch degrades gracefully (stays off)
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

// Combined gate applied to every event: test environments, excluded paths,
// bots, the owner's opt-out switch and a signed-in owner session all
// suppress counting.
function shouldCount(): boolean {
  if (isTestEnvironment()) return false;
  if (isExcludedPath()) return false;
  if (looksLikeBot()) return false;
  if (isOwnVisitsExcluded()) return false;
  return true;
}

// Session deduplication: a reload of the same page would otherwise count as
// another visit. The flag is a marker in sessionStorage — not linked to any
// identity, never sent anywhere, and cleared when the tab closes.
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

// The landing source is resolved once per browser SESSION: the first
// classification is kept in sessionStorage and reused across in-site
// navigation and page reloads, so a paid visitor remains attributed to the
// paid source for the whole session.
function getSource(): AnalyticsSource {
  if (cachedSource) return cachedSource;
  try {
    const stored = sessionStorage.getItem(SOURCE_KEY);
    if (stored && ANALYTICS_SOURCES.includes(stored as AnalyticsSource)) {
      cachedSource = stored as AnalyticsSource;
      return cachedSource;
    }
  } catch {
    // fall through to fresh classification
  }
  const fresh = classifyLanding();
  cachedSource = fresh;
  try {
    sessionStorage.setItem(SOURCE_KEY, fresh);
  } catch {
    // private mode: source may change after reload; acceptable
  }
  return fresh;
}

let cachedSource: AnalyticsSource | null = null;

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

  if (!shouldCount()) return;
  if (hasActiveVisitSession()) return;

  // Owner check is async; the event is only sent if no owner session exists.
  if (!ownerExcluded) ownerExcluded = isOwner();
  ownerExcluded.then((excluded) => {
    if (excluded) return;
    markVisitSession();
    post('visit');
  }).catch(() => {});
}

// Two separate contact-page metrics:
// - contact_page_view: every load of /kontaktai (page views)
// - contact_page: unique sessions that reached the contact page
//   (at most once per session, so the reach ratio stays meaningful)
export function trackContactPageView(): void {
  trackFunnel('contact_page_view');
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
  if (!shouldCount()) return;

  if (!ownerExcluded) ownerExcluded = isOwner();
  ownerExcluded.then((excluded) => {
    if (excluded) return;
    // Contact-page uniqueness is enforced by the session flag below; other
    // funnel events stay once-per-visit via the in-memory set.
    if (eventType !== 'contact_page_view' && eventType !== 'contact_page') {
      if (funnelCounted.has(eventType)) return;
      funnelCounted.add(eventType);
    }
    if (eventType === 'contact_page' && hasContactSessionFlag()) return;
    if (eventType === 'contact_page') markContactSession();
    post(eventType);
  }).catch(() => {});
}

// Session flag for "already reached the contact page this session".
function hasContactSessionFlag(): boolean {
  try {
    return !!sessionStorage.getItem('analytics-contact-counted');
  } catch {
    return false;
  }
}

function markContactSession(): void {
  try {
    sessionStorage.setItem('analytics-contact-counted', '1');
  } catch {
    // private mode: contact page may be recounted after reload; acceptable
  }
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
