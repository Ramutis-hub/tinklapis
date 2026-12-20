/*
# Add contact_page_views metric to analytics (retry with function drop)

1. Purpose
- Separately record (a) every view of the contact page and (b) unique
  sessions in which the contact page was reached. Until now only the
  session-level count existed (event_type 'contact_page'). This migration
  adds event type 'contact_page_view' for raw page views and extends the
  summary function to expose both metrics.

2. Modified tables
- `analytics_events`: no schema change; the CHECK constraint on event_type
  is extended with 'contact_page_view'. Existing rows are NOT touched.

3. Functions
- `get_analytics_summary(date, date)`: PostgreSQL cannot change a function's
  return type in place, so the function is dropped (definition only — no
  data) and recreated with one extra column `contact_page_views`.
- `increment_analytics_event(text, text)`: recreated to accept the new
  event type. Signatures stay identical.

4. Security
- EXECUTE re-granted to service_role (the only caller, via the edge
  function). Revoked from PUBLIC/anon/authenticated as before.

5. Notes
- Purely additive; historical data preserved. The reach percentage
  (contact sessions / visits) can exceed 100 % only for historical rows;
  new data counts contact_page at most once per browser session.
*/

ALTER TABLE analytics_events DROP CONSTRAINT IF EXISTS analytics_events_event_type_check;
ALTER TABLE analytics_events ADD CONSTRAINT analytics_events_event_type_check
CHECK (event_type IN ('visit', 'inquiry', 'contact_page', 'contact_page_view', 'tel_click', 'email_click'));

DROP FUNCTION IF EXISTS public.get_analytics_summary(date, date);

CREATE OR REPLACE FUNCTION public.get_analytics_summary(from_day date, to_day date)
RETURNS TABLE(event_day date, source text, visits bigint, contact_page_visits bigint,
contact_page_views bigint, tel_clicks bigint, email_clicks bigint, inquiries bigint,
conversion_rate numeric)
LANGUAGE sql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
SELECT
e.event_day,
e.source,
SUM(e.event_count) FILTER (WHERE e.event_type = 'visit') AS visits,
SUM(e.event_count) FILTER (WHERE e.event_type = 'contact_page') AS contact_page_visits,
SUM(e.event_count) FILTER (WHERE e.event_type = 'contact_page_view') AS contact_page_views,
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
$function$;

CREATE OR REPLACE FUNCTION public.increment_analytics_event(p_source text, p_type text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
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
WHEN p_type IN ('inquiry', 'contact_page', 'contact_page_view', 'tel_click', 'email_click') THEN p_type
ELSE 'visit'
END;
BEGIN
INSERT INTO analytics_events (event_day, source, event_type, event_count)
VALUES (current_date, v_source, v_type, 1)
ON CONFLICT (event_day, source, event_type)
DO UPDATE SET event_count = analytics_events.event_count + 1;
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.get_analytics_summary(date, date) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.increment_analytics_event(text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_analytics_summary(date, date) TO service_role;
GRANT EXECUTE ON FUNCTION public.increment_analytics_event(text, text) TO service_role;