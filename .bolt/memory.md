# Project memory

## Product intent & audience

- Multilingual (Lithuanian + English) psychotherapy practice website (ramutisklimanskis.lt — confirmed primary domain) built with Vite + React; individual and couples therapy, in-person (Vilnius) and remote.
- Site is the landing/measurement surface for upcoming Google Ads Search campaigns; primary goal is genuine individual and couples therapy inquiries.
- Private statistics dashboard at `/statistika` for the owner: totals plus per-day, per-source results with date-range picker and conversion funnel (visits → contact-page reach → tel:/mailto: clicks → server-confirmed inquiries).

## Brand personality & voice

- Warm, empathetic, professional; bilingual copy kept semantically equivalent (EN naturally translated).
- Professional identity, prices, qualifications, address, and 48-hour cancellation policy are explicitly preserved (owner-mandated).
- Owner dictates exact copy for contact/registration flow; wording changes limited to what is explicitly requested.
- Dashboard labels kept in Lithuanian; existing visual design maintained.
- Owner cares deeply about fine typography and spacing details; copy edits must preserve exact wording unless explicitly split.

## Visual design & UX direction

- JSX + Tailwind CSS, Lucide React icons, Unsplash stock images (per `.bolt/prompt`).
- Homepage hero image is an owner-uploaded black-and-white portrait; layout, text, and buttons unchanged.
- Multi-paragraph content blocks render as separate spaced paragraphs; policy text shared across contact, couples, and homepage via single shared rendering logic.
- No cookie banner: analytics store nothing identifying on the device — avoid consent-tooling UI unless third-party trackers are approved.
- **Mobile header (latest change, pending publish) — two-line logo restored:** "Ramutis Klimanskis" 18 px on mobile (desktop ~18.5 px), "Psichoterapija"/"Psychotherapy" subtitle 11 px on mobile (was previously hidden on mobile; now always visible), 4 px gap between logo lines; original fonts, colors, typography style preserved.
- Mobile header layout: logo block, "Susisiekti" button, and menu icon vertically center-aligned; button height 40 px, font 13 px; gaps between elements start at 12 px and scale adaptively (to ~14 px on wider screens); minimum side padding reduced to 10 px on the smallest screens; desktop untouched. Verified no overlap at 320/360/390/430 px; name fits one line at 320 px.
- Always-visible small "Contact" button next to menu button in mobile header (retained); couples therapy page ends with a prominent booking CTA.
- **/apie-mane composition (owner-specified):** intro columns 52% text / 48% photo in ~1160 px container, 48–56 px column gap; paragraph spacing ~20 px; photo vertically centered against first two paragraphs, original 3:2 aspect, never cropped, no effects/borders; gap to lower text block 28–36 px; lower block max-width 900 px, centered, left-aligned; mobile order: heading → name → 1st paragraph → photo → remaining text.
- 4th "About me" paragraph split into two at "Būna, kad ir aš nežinau, ką pasakyti." in both languages; no other wording changes.

## Decisions, constraints & rationale

- **Primary domain is ramutisklimanskis.lt — never change domain, existing SEO settings, or canonical URLs.** Canonical and share tags point to `https://ramutisklimanskis.lt`; `/thank-you` absent from sitemap on .lt.
- **Confirmed Google Ads landing URLs:** final URL `https://ramutisklimanskis.lt/` (or `/poru-terapija` for couples campaigns). Never use .eu in ads; keep auto-tagging enabled.
- **Contact form at /kontaktai (registration flow; "Registruotis" everywhere links to it):** intro text invites short description of reason and preference for in-person (Vilnius) vs remote; reminder not to share sensitive health information; post-form text: reply to arrange a time, submission does not reserve a session, registration confirmed after prepayment. Redirects to /thank-you only after server-side email confirmation; duplicate submissions blocked ~10 min (timestamp in storage — no identifiers); honeypot spam trap; server-side field validation; rate limit 5 submissions/hour/visitor; no client data in URLs. Email delivery via Resend (proven working).
- SEO: robots.txt block on `/thank-you` removed; noindex meta retained.
- **Conversion funnel analytics (privacy-first):** five event types — visit, contact-page reach, tel: click, mailto: click, server-confirmed submission. Once per visit per type; SPA navigation supported; traffic source classified at landing and preserved. Dashboard columns: Vizitai, Aplankė kontaktus, Kontaktų puslapio pasiekiamumas (%), Telefono paspaudimai, El. pašto paspaudimų, Užklausos, Konversija (%).
- Attribution captured client-side at landing, memory-only — no cookies/storage for attribution. Only browser storage site-wide: duplicate-submission timestamp and language preference. GCLID read only to recognise a paid Google click; never stored or sent. 8 source classifications (invalid values → "other").
- Funnel tracking collects only event type, aggregate count, day, and source — no personal data, form contents, full URLs, or ad identifiers.
- Excluded from all tracking: authenticated owner traffic, admin pages, `/statistika`, `/thank-you`.
- Historical funnel metrics displayed as unavailable ("—"), never zero; existing historical data preserved.
- GDPR/Lithuanian ePrivacy: no banner needed while no device storage used for attribution. Any future third-party tag requires a consent banner and explicit owner approval. No Enhanced Conversions, remarketing, Customer Match, or third-party conversion tags without approval.
- Dashboard security: `/statistika` requires sign-in; `get-stats` edge function responds only to the owner account email (`OWNER_EMAIL` secret, falling back to practice contact email); unauthenticated requests rejected 403. Public registration disabled — sole entry is emailed setup link + sign-in.
- **Supabase built-in auth email is unreliable to Gmail; auth setup/password-reset links delivered via Resend instead.** Single-use tokens stored only as hashed fingerprints; links lead to `https://ramutisklimanskis.lt/statistika`, work once, expire in 30 min. Setup requests from non-owner addresses silently ignored. No hardcoded credentials; minimum password length 8 characters.
- Owner account exists and is confirmed; setup email dispatched via Resend — owner must set password, then sign in.
- Database inquiry count is source of truth; in-interface Ads conversions would require a tag (approval needed). End-to-end attribution test previously PASSED.
- **Unpublished changes awaiting owner Publish → Update:** funnel dashboard, homepage hero image swap, /apie-mane layout + paragraph-split changes, contact-page copy updates, and mobile header fix (two-line logo restoration).
- **Advertising NOT activated** — awaiting owner approval. Before running ads: owner completes dashboard account setup; keep auto-tagging on.

## Open questions & assumptions

- `.eu` domain answers with `index, follow`; canonical to .lt handles it, but a .eu → .lt redirect was offered as an extra safeguard — owner to decide / domain manager to implement.
- Whether in-interface Google Ads conversion visibility (requiring a tag) will be requested later.
- Couples therapy page now renders full policy text — confirm design intent.
- Whether `OWNER_EMAIL` secret should be set explicitly or keep falling back to the practice contact email.
- Confirm owner reviews pending changes (mobile header with two-line logo, contact-page copy, /apie-mane composition, hero image, funnel dashboard) in browser preview, receives the Resend setup email, and clicks Update to publish.