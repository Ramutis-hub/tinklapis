/*
# Create contact rate limits table

1. Purpose
- Server-side rate limiting for the public contact form edge function.
- This table does NOT store form messages or any message content.

2. New Tables
- `contact_rate_limits`
  - `id` (uuid, primary key) — row identifier.
  - `ip_hash` (text, not null) — SHA-256 hash of the visitor IP, never the raw IP.
  - `created_at` (timestamptz, not null, default now()) — used for time-window counting.

3. Security
- Row Level Security enabled.
- No policies for anon or authenticated: only the `service_role` used by the
  edge function may touch this table, so visitors cannot read or modify it.
- Grant on the table is given only to `service_role`.

4. Notes
- Rows older than one day are deleted by the edge function during cleanup.
- No years, personal data, or message content is stored.
*/

CREATE TABLE IF NOT EXISTS contact_rate_limits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ip_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS contact_rate_limits_ip_hash_created_at_idx
  ON contact_rate_limits (ip_hash, created_at);

ALTER TABLE contact_rate_limits ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, DELETE ON contact_rate_limits TO service_role;