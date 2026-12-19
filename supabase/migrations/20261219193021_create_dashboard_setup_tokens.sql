/*
# Single-use tokens for owner dashboard setup/reset emails

1. Purpose
- Stores hashed, single-use, 30-minute-expiring tokens used to set or reset
  the owner dashboard password. The token itself travels only in the email
  link; only its SHA-256 hash is stored here.

2. New Tables
- `dashboard_setup_tokens`
  - `id` (uuid, primary key)
  - `token_hash` (text, not null, unique) — SHA-256 of the raw token.
  - `created_at` (timestamptz, default now)
  - `expires_at` (timestamptz, not null) — 30 minutes after issue.

3. Security
- RLS enabled; no policies for anon or authenticated — only service_role
  (via the edge function) may read or write.
- Rows are deleted once used; expired rows are cleaned on each request.
*/

CREATE TABLE IF NOT EXISTS dashboard_setup_tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  token_hash text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL
);

ALTER TABLE dashboard_setup_tokens ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON dashboard_setup_tokens FROM anon, authenticated;
GRANT SELECT, INSERT, DELETE ON dashboard_setup_tokens TO service_role;
