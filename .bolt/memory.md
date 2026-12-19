# Project memory

## Product intent & audience

- Multilingual (Lithuanian + English) psychotherapy practice website (ramutisklimanskis.lt — confirmed primary domain) built with Vite + React; individual and couples therapy, in-person and remote.
- Site is the landing/measurement surface for upcoming Google Ads Search campaigns; primary goal is genuine individual and couples therapy inquiries.
- Private statistics dashboard at `/statistika` for the owner: totals plus per-day, per-source results with date-range picker, now extended with a conversion funnel (visits → contact-page reach → tel:/mailto: clicks → server-confirmed inquiries).

## Brand personality & voice

- Warm, empathetic, professional; bilingual copy kept semantically equivalent.
- Professional identity, prices, qualifications, address, and 48-hour cancellation policy are explicitly preserved (owner-mandated).
- Dashboard labels kept in Lithuanian; existing visual design maintained.

## Visual design & UX direction

- JSX + Tailwind CSS, Lucide React icons, Unsplash stock images (per `.bolt/prompt`).
- Mobile header includes an always-visible small "Contact" button next to the menu button; couples therapy page ends with a prominent booking CTA.
- Multi-paragraph content blocks render as separate spaced paragraphs; policy text shared across contact, couples, and homepage via single shared rendering logic.
- No cookie banner: analytics store nothing identifying on the device — avoid consent-tooling UI unless third-party trackers are approved.
- Preserve all existing functionality and design when making changes (owner instruction for this round).

## Decisions, constraints & rationale

- **Primary domain is ramutisklimanskis.lt — never change domain, existing SEO settings, or canonical URLs (owner instruction).** Canonical and share tags point to `https://ramutisklimanskis.lt`; `/thank-you` absent from sitemap on .lt.
- **Confirmed Google Ads landing URLs:** final URL `https://ramutisklimanskis.lt/` (or `https://ramutisklimanskis.lt/poru-terapija` for couples campaigns). Never use .eu in ads; keep auto-tagging enabled so gclid lands in URLs.
- Contact form at /kontaktai: redirects to /thank-you only after server-side email confirmation; duplicate submissions blocked ~10 min (timestamp in storage — a plain number, no identifiers); honeypot spam trap; server-side field validation; rate limit 5 submissions/hour/visitor; no client data in URLs. Email delivery via Resend (proven working).
- SEO: robots.txt block on `/thank-you` removed (owner request); noindex meta retained.
- **Conversion funnel analytics (privacy-first):** five event types — visit, contact-page reach (LT+EN), tel: click, mailto: click, server-confirmed submission. Each event counted once per visit per type via the existing in-memory mechanism; SPA navigation supported; original traffic source classified at landing and preserved through internal navigation. Dashboard columns: Vizitai, Aplankė kontaktus, Kontaktų puslapio pasiekiamumas (%), Telefono paspaudimai, El. pašto paspaudimų, Užklausos, Konversija (%).
- Attribution captured client-side at landing, memory-only per page view — no cookies/storage for attribution. Only browser storage site-wide: duplicate-submission timestamp and language preference. GCLID read only to recognise a paid Google click; never stored or sent. 8 source classifications (invalid values → "other").
- Funnel tracking collects only event type, aggregate count, day, and source — no personal data, form contents, contact details, full URLs, or ad identifiers; no cookies, browser storage, fingerprinting, or third-party scripts.
- Excluded from all tracking: authenticated owner traffic, admin pages, `/statistika`, `/thank-you`.
- Historical funnel metrics displayed as unavailable ("—"), never zero; existing historical data preserved.
- GDPR/Lithuanian ePrivacy: no banner needed while no device storage used for attribution. Any future third-party tag requires a consent banner and explicit owner approval. No Enhanced Conversions, remarketing, Customer Match, or third-party conversion tags without approval.
- Dashboard security: `/statistika` requires sign-in; `get-stats` edge function responds only to the owner account email (`OWNER_EMAIL` secret, falling back to practice contact email); unauthenticated requests rejected 403. Public registration disabled — sole entry is emailed setup link + sign-in.
- **Supabase built-in auth email is unreliable to Gmail; auth setup/password-reset links delivered via Resend instead.** Single-use tokens stored only as hashed fingerprints; links lead to `https://ramutisklimanskis.lt/statistika`, work once, expire in 30 min. Setup requests from non-owner addresses silently ignored. No passwords hardcoded; minimum 8 characters.
- Owner account exists and is confirmed; fresh setup email dispatched via Resend — owner must check inbox/spam, set password, then sign in.
- Funnel build tested (all scenarios passed: per-visit dedup, SPA nav, 403 auth, conversion math, test rows subtracted) and stats function deployed, but **NOT yet published — owner must click Update in the Publish menu.**
- Database inquiry count is source of truth; in-interface Ads conversions would require a tag (approval needed). End-to-end attribution test previously PASSED (paid Google click → couples page → submission tallied under "paid Google").
- **Site published (except latest funnel build); advertising NOT activated** — awaiting owner approval. Before running ads: owner completes dashboard account setup; keep auto-tagging on.

## Open questions & assumptions

- `.eu` domain answers with `index, follow`; canonical to .lt handles it, but a .eu → .lt redirect was offered as an extra safeguard — owner to decide / domain manager to implement.
- Whether in-interface Google Ads conversion visibility (requiring a tag) will be requested later.
- Whether a booking flow or other pages should reference/enforce the 48-hour policy.
- Couples therapy page now renders full policy text — confirm design intent.
- Whether `OWNER_EMAIL` secret should be set explicitly or keep falling back to the practice contact email.
- Confirm owner receives the Resend setup email, completes password setup, and clicks Update to publish the funnel dashboard.