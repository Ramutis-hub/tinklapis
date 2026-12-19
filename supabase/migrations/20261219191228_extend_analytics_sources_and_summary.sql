/*
# Extend analytics sources and add owner-only stats summary function

1. Purpose
- Accept the finer-grained sources produced by the client (paid vs organic
  social, Google Ads via GCLID or utm params) in the increment function.
- Provide `get_analytics_summary(from_day, to_day)` returning per-day and
  per-source aggregates (visits, inquiries, conversion rate) for the
  owner-only statistics dashboard.

2. Changed objects
- `increment_analytics_event(text, text)`: valid source list extended to
  facebook_paid, instagram_paid, facebook_organic, instagram_organic.
- New function public.get_analytics_summary(date, date)
  RETURNS TABLE(event_day date, source text, visits bigint, inquiries bigint,
  conversion_rate numeric).

3. Security
- Both functions stay SECURITY DEFINER:
  - increment_analytics_event: EXECUTE only for service_role (unchanged).
  - get_analytics_summary: EXECUTE revoked from PUBLIC/anon/authenticated and
    granted only to service_role (edge function checks the signed-in user
    against an owner email allowlist before calling it with service_role).
- RLS on analytics_events remains enabled with no anon/authenticated policies,
  so even a signed-in browser cannot read the raw table directly.

4. Privacy notes
- No GCLIDs, identifiers or per-visitor rows exist anywhere; the summary only
  aggregates the existing anonymous daily counters.
*/

CREATE OR REPLACE FUNCTION public.increment_analytics_event(p_source text, p_type text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_source text := CASE
    WHEN p_source IN (
      'google_ads',
      'facebook_paid',
      'instagram_paid',
      'facebook_organic',
      'instagram_organic',
      'organic',
      'direct'
    ) THEN p_source
    ELSE 'other'
  END;
  v_type text := CASE WHEN p_type = 'inquiry' THEN 'inquiry' ELSE 'visit' END;
BEGIN
  INSERT INTO analytics_events (event_day, source, event_type, event_count)
  VALUES (current_date, v_source, v_type, 1)
  ON CONFLICT (event_day, source, event_type)
  DO UPDATE SET event_count = analytics_events.event_count + 1;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_analytics_summary(from_day date, to_day date)
RETURNS TABLE (
  event_day date,
  source text,
  visits bigint,
  inquiries bigint,
  conversion_rate numeric
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    e.event_day,
    e.source,
    SUM(e.event_count) FILTER (WHERE e.event_type = 'visit') AS visits,
    SUM(e.event_count) FILTER (WHERE e.event_type = 'inquiry') AS inquiries,
    CASE
      WHEN COALESCE(SUM(e.event_count) FILTER (WHERE e.event_type = 'visit'), 0) > 0
      THEN ROUND(
        COALESCE(SUM(e.event_count) FILTER (WHERE e.event_type = 'inquiry'), 0)::numeric
          / SUM(e.event_count) FILTER (WHERE e.event_type = 'visit') * 100,
        1
      )
      ELSE 0
    END AS conversion_rate
  FROM analytics_events e
  WHERE e.event_day BETWEEN from_day AND to_day
  GROUP BY e.event_day, e.source
  ORDER BY e.event_day DESC, e.source;
$$;

REVOKE EXECUTE ON FUNCTION public.increment_analytics_event(text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.increment_analytics_event(text, text) TO service_role;

REVOKE EXECUTE ON FUNCTION public.get_analytics_summary(date, date) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_analytics_summary(date, date) TO service_role;
