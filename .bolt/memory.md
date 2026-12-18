# Project memory

## Product intent & audience

- Multilingual (Lithuanian + English) therapy/consultation website built with Vite + React; content is shown in both languages with parallel, aligned text.
- Services include individual and couples therapy, offered in-person and remotely.
- Client-requested policy content (cancellation terms) indicates the site serves as a professional practice presence where clients book consultations.

## Brand personality & voice

- Warm, empathetic, professional tone (e.g., acknowledging that circumstances change before stating policy rules).
- Policy copy is formal but compassionate; bilingual texts are kept semantically equivalent.

## Visual design & UX direction

- Built with JSX + Tailwind CSS, Lucide React icons, Unsplash stock images (per global instructions in `.bolt/prompt`).
- Multi-paragraph content blocks (split on blank lines) render as separate, properly spaced paragraphs — avoid cramped/squeezed text blocks.
- Same policy content appears in multiple places (contact page, couples therapy page, homepage contact section) and must be kept consistent across them.
- Build is expected to pass after content changes (verified via successful build).

## Decisions, constraints & rationale

- Cancellation policy (current content): clients must notify at least 48 hours before a scheduled consultation; full fee applies for no-shows or cancellations under 48 hours; applies to individual and couples therapy, in-person and remote.
- Policy text is maintained in parallel LT/EN versions and must stay aligned when edited.
- Single shared rendering logic splits policy text into paragraphs so long two-paragraph copy displays well everywhere.

## Open questions & assumptions

- Assumed the couples therapy page intentionally shows only part of the policy earlier; now updated to render full text — confirm this matches design intent.
- Whether other pages/features (e.g., booking flow) should reference or enforce the 48-hour policy is unresolved.