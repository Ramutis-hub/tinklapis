# Project memory

## Product intent & audience

- Multilingual (Lithuanian + English) psychotherapy practice website (ramutisklimanskis.lt) built with Vite + React; individual and couples therapy, in-person and remote.
- Site serves as the landing/measurement surface for upcoming Google Ads Search campaigns; primary goal is genuine individual and couples therapy inquiries.
- Private statistics dashboard at `/statistika` for the owner: totals plus per-day, per-source results (visits, successful inquiries, conversion rate) with date-range picker.

## Brand personality & voice

- Warm, empathetic, professional; bilingual copy kept semantically equivalent.
- Professional identity, prices, qualifications, address, and 48-hour cancellation policy are explicitly preserved (owner-mandated).

## Visual design & UX direction

- JSX + Tailwind CSS, Lucide React icons, Unsplash stock images (per `.bolt/prompt`).
- Mobile header includes an always-visible small "Contact" button next to the menu button; couples therapy page ends with a prominent booking CTA.
- Multi-paragraph content blocks render as separate spaced paragraphs; policy text shared across contact, couples, and homepage via a single shared rendering logic.
- No cookie banner: attribution/analytics store nothing on the device and send no personal data, so no ePrivacy consent trigger — avoid adding consent-tooling UI unless third-party trackers are approved.
- Preserve all existing functionality and design when making changes (owner instruction for this round).

## Decisions, constraints & rationale

- Contact form at /kontaktai: redirects to /thank-you only after server-side email confirmation; duplicate submissions blocked ~10 min; honeypot spam trap; server-side field validation; rate limit 5 submissions/hour/visitor; no client data in URLs. Email delivery path untouched.
- SEO final state: robots.txt block on `/thank-you` removed (owner request); noindex meta retained; `/thank-you` confirmed absent from sitemap.
- Privacy-first analytics: first-party aggregate counts only. Attribution captured client-side at landing time and sent with analytics events. **Storage model: memory-only per page view — no cookies, sessionStorage, localStorage, or any browser storage.** GCLID is read only to recognise a paid Google click; its value and other click IDs are never stored, sent, or linked to inquiries. Paid vs organic Facebook and Instagram counted as separate sources (8 classifications total; invalid values safely counted as "other").
- GDPR/Lithuanian ePrivacy reviewed: consent obligation applies to device storage/access; none used, so no banner needed. Any future third-party tag requires a consent banner and explicit owner approval. No Enhanced Conversions, remarketing, Customer Match, or third-party conversion tags without approval; no sensitive data (names, emails, phones, therapy choices, message contents) leaves the site.
- Dashboard security: `/statistika` requires sign-in; analytics `get-stats` edge function responds only to the owner account email (via `OWNER_EMAIL` secret, falling back to the practice contact email). Unauthenticated requests rejected with 403 (verified).
- Google Ads auto-tagging must stay enabled so landing URLs carry gclid; database inquiry count is the source of truth; in-interface Ads conversions would require a tag (approval needed).
- Test verification: all 8 source classifications passed via test UTM parameters and simulated Google Ads click parameters; unauthorized stats request correctly refused; test rows deleted so counters start at zero; build passes; updated function deployed. Nothing published, no ads activated — awaiting owner approval.

## Open questions & assumptions

- True Google Ads auto-tagging verification requires a real ad click; only simulated server-side verification done so far.
- Whether in-interface Google Ads conversion visibility (requiring a tag) will be requested later.
- Whether a booking flow or other pages should reference/enforce the 48-hour policy.
- Assumed couples therapy page intentionally showed partial policy earlier; now renders full text — confirm design intent.
- Owner dashboard email: currently falls back to the practice contact email; confirm whether a different owner email should be set via `OWNER_EMAIL`.