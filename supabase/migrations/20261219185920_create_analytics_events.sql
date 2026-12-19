/*
# Create first-party aggregate analytics table

1. Purpose
- Privacy-preserving aggregate counters for website visits and successful
  contact form inquiries. Used to compare Google Ads, Facebook, Instagram
  and organic traffic WITHOUT building individual visitor profiles.

2. New Tables
- `analytics_events`
  - `id` (uuid, primary key)
  - `event_day` (date, not null) — day of aggregation, no timestamps of individuals.
  - `source` (text, not null) — aggregate traffic source: google_ads, facebook,
    instagram, organic, direct, other.
  - `event_type` (text, not null) — 'visit' or 'inquiry'.
  - `event_count` (integer, not null, default 1) — incremented per event.
- Unique constraint on (event_day, source, event_type) so rows are upserted.

3. Security
- Row Level Security enabled.
- No policies for anon or authenticated: only the `service_role` used by
  edge functions may write or read this table.

4. Privacy notes
- No names, emails, phone numbers, message content, IP addresses, cookies
  or identifiers of any kind are stored.
- Nothing in this table can be linked back to an individual visitor.
*/

CREATE TABLE IF NOT EXISTS analytics_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_day date NOT NULL DEFAULT current_date,
  source text NOT NULL,
  event_type text NOT NULL,
  event_count integer NOT NULL DEFAULT 1,
  CONSTRAINT analytics_events_unique UNIQUE (event_day, source, event_type)
);

ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON analytics_events TO service_role;