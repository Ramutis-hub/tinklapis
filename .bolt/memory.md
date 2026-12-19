# Project memory

## Product intent & audience

- Multilingual (Lithuanian + English) psychotherapy practice website (ramutisklimanskis.lt; published live at ramutisklimanskis.eu) built with Vite + React; individual and couples therapy, in-person and remote.
- Site is the landing/measurement surface for upcoming Google Ads Search campaigns; primary goal is genuine individual and couples therapy inquiries.
- Private statistics dashboard at `/statistika` for the owner: totals plus per-day, per-source results (visits, successful inquiries, conversion rate) with date-range picker.

## Brand personality & voice

- Warm, empathetic, professional; bilingual copy kept semantically equivalent.
- Professional identity, prices, qualifications, address, and 48-hour cancellation policy are explicitly preserved (owner-mandated).

## Visual design & UX direction

- JSX + Tailwind CSS, Lucide React icons, Unsplash stock images (per `.bolt/prompt`).
- Mobile header includes an always-visible small "Contact" button next to the menu button; couples therapy page ends with a prominent booking CTA.
- Multi-paragraph content blocks render as separate spaced paragraphs; policy text shared across contact, couples, and homepage via single shared rendering logic.
- No cookie banner: analytics store nothing identifying on the device — avoid consent-tooling UI unless third-party trackers are approved.
- Preserve all existing functionality and design when making changes (owner instruction for this round).

## Decisions, constraints & rationale

- Contact form at /kontaktai: redirects to /thank-you only after server-side email confirmation; duplicate submissions blocked ~10 min (timestamp in storage — a plain number, no identifiers); honeypot spam trap; server-side field validation; rate limit 5 submissions/hour/visitor; no client data in URLs. Email delivery path untouched.
- SEO final state: robots.txt block on `/thank-you` removed (owner request); noindex meta retained; `/thank-you` absent from sitemap.
- Privacy-first analytics: first-party aggregate counts only; attribution captured client-side at landing and held in memory for the visit. **Storage model: memory-only per page view — no cookies, sessionStorage, localStorage, or browser storage for attribution.** Only browser storage site-wide: duplicate-submission timestamp and language preference. GCLID read only to recognise a paid Google click; never stored, sent, or linked to inquiries. 8 source classifications (paid vs organic Facebook/Instagram counted separately; invalid values → "other").
- GDPR/Lithuanian ePrivacy: consent applies to device storage/access; none used for attribution, so no banner. Any future third-party tag requires a consent banner and explicit owner approval. No Enhanced Conversions, remarketing, Customer Match, or third-party conversion tags without approval; no sensitive data leaves the site.
- Dashboard security: `/statistika` requires sign-in; `get-stats` edge function responds only to the owner account email (`OWNER_EMAIL` secret, falling back to practice contact email); unauthenticated requests rejected 403 (verified).
- SPA visit-counting fix: internal navigation previously counted extra visits (deflating conversion rate); now one visit = one page load, still without storage.
- Google Ads auto-tagging must stay enabled so landing URLs carry gclid; database inquiry count is source of truth; in-interface Ads conversions would require a tag (approval needed).
- End-to-end attribution test PASSED: paid Google click landing on couples page → navigation to contact → successful submission correctly tallied under "paid Google" with no identifiers stored; test rows deleted; counters start at zero; build passes; function deployed.
- **Site published; advertising NOT activated** — awaiting owner approval. Before running ads: owner creates dashboard account with practice email; keep auto-tagging on.

## Open questions & assumptions

- True Google Ads auto-tagging verification requires a real ad click; only simulated/server-side verification done so far.
- Whether in-interface Google Ads conversion visibility (requiring a tag) will be requested later.
- Whether a booking flow or other pages should reference/enforce the 48-hour policy.
- Assumed couples therapy page intentionally showed partial policy earlier; now renders full text — confirm design intent.
- Owner dashboard email: currently falls back to the practice contact email; confirm whether `OWNER_EMAIL` should be set differently.
- Confirm domain intent: published at ramutisklimanskis.eu while brand is ramutisklimanskis.lt.