# Project memory

## Product intent & audience

- Multilingual (Lithuanian + English) psychotherapy practice website (ramutisklimanskis.lt) built with Vite + React; individual and couples therapy, in-person and remote.
- Site now also serves as the landing/measurement surface for upcoming Google Ads Search campaigns; primary goal is genuine individual and couples therapy inquiries.

## Brand personality & voice

- Warm, empathetic, professional; bilingual copy kept semantically equivalent.
- Professional identity, prices, qualifications, address, and 48-hour cancellation policy are explicitly preserved (owner-mandated).

## Visual design & UX direction

- JSX + Tailwind CSS, Lucide React icons, Unsplash stock images (per `.bolt/prompt`).
- Mobile header now includes an always-visible small "Contact" button next to the menu button; couples therapy page ends with a prominent booking CTA.
- Multi-paragraph content blocks render as separate spaced paragraphs; policy text shared across contact, couples, and homepage sections via a single shared rendering logic.
- Site deliberately has no cookie banner: no third-party trackers are installed, so none is required — avoid adding consent-tooling UI unless trackers are approved.

## Decisions, constraints & rationale

- Contact form at /kontaktai: redirects to /thank-you only after server-side email confirmation; duplicate submissions blocked ~10 min (duplicates redirect straight to thank-you); honeypot spam trap; server-side field validation; rate limit 5 submissions/hour/visitor; no client data in URLs. Email delivery path untouched.
- /thank-you has noindex meta and is blocked in robots.txt.
- Privacy-first analytics: first-party aggregate stats only; channel attribution (Google Ads, Facebook, Instagram, organic) captured client-side at landing time and sent with analytics events (URL/referrer-based attribution was broken — always "direct" — now fixed and live-verified). No Enhanced Conversions, remarketing, Customer Match, or third-party conversion tags without explicit approval; no sensitive data (names, emails, phones, therapy choices, message contents) leaves the site.
- Google Ads setup note: enable auto-tagging so landing URLs carry gclid; database inquiry count is the source of truth; in-interface Ads conversions would require a tag (approval needed).
- Test rows were inserted to verify attribution (google_ads inquiry, organic visit) and deleted so counts start clean.
- Backup created before changes; nothing published and no ads activated — awaiting owner approval.

## Open questions & assumptions

- Whether in-interface Google Ads conversion visibility (requiring a tag) will be requested later.
- Whether a booking flow or other pages should reference/enforce the 48-hour policy.
- Assumed couples therapy page intentionally showed partial policy earlier; now renders full text — confirm design intent.