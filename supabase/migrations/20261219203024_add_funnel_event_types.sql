/*
# Add funnel event types to analytics

1. Purpose
- Extend the analytics event types beyond visit/inquiry so the private
  dashboard can show a conversion funnel: contact page reach, telephone and
  email link clicks.

2. Changed objects
- `increment_analytics_event(text, text)`: valid event types extended to
  contact_page, tel_click, email_click (invalid still coalesce to visit).
- `get_analytics_summary(date, date)`: dropped and recreated with additional
  columns (contact_page_visits, tel_clicks, email_clicks). Rows keep their
  shape (NULLs for absent types) so the dashboard can show historical periods
  as unavailable instead of zero.

3. Security
- Both functions remain SECURITY DEFINER, EXECUTE only for service_role.
- RLS on analytics_events unchanged (enabled, no anon/authenticated policies).
- No new data: still only anonymous daily aggregates; no personal data.
*/

DROP FUNCTION IF EXISTS public.get_analytics_summary(date, date);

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
  v_type text := CASE
    WHEN p_type IN ('inquiry', 'contact_page', 'tel_click', 'email_click') THEN p_type
    ELSE 'visit'
  END;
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
  contact_page_visits bigint,
  tel_clicks bigint,
  email_clicks bigint,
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
    SUM(e.event_count) FILTER (WHERE e.event_type = 'contact_page') AS contact_page_visits,
    SUM(e.event_count) FILTER (WHERE e.event_type = 'tel_click') AS tel_clicks,
    SUM(e.event_count) FILTER (WHERE e.event_type = 'email_click') AS email_clicks,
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
