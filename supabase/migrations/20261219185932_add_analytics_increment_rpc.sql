/*
# Add analytics increment RPC and grant

1. Purpose
- SECURITY DEFINER function `increment_analytics_event(p_source text, p_type text)`
  that atomically upserts an aggregate counter for today + source + event type.
- Used by the `track-analytics` edge function so the anon key never touches
  the analytics_events table directly.

2. Changed objects
- New function public.increment_analytics_event(text, text) RETURNS void.
- Coalesces unknown source/type values to 'other' / 'visit' defensively.

3. Security
- Function is SECURITY DEFINER but locked to the service role:
  - EXECUTE revoked from PUBLIC and anon.
  - EXECUTE granted only to service_role.
- RLS on analytics_events remains enabled; no anon policies exist.
- The edge function calls it with the service role key.
*/

CREATE OR REPLACE FUNCTION public.increment_analytics_event(p_source text, p_type text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_source text := CASE
    WHEN p_source IN ('google_ads', 'facebook', 'instagram', 'organic', 'direct') THEN p_source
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

REVOKE EXECUTE ON FUNCTION public.increment_analytics_event(text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.increment_analytics_event(text, text) TO service_role;