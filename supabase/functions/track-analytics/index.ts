import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

const VALID_SOURCES = ['google_ads', 'facebook', 'instagram', 'organic', 'direct'];

function classifySource(referrer: string | null, utmSource: string | null): string {
  if (utmSource === 'google' || utmSource === 'Google') {
    // Paid Google traffic is tagged with utm_source=google&utm_medium=cpc by Ads auto-tagging
    return 'google_ads';
  }
  if (utmSource) {
    const s = utmSource.toLowerCase();
    if (s.includes('facebook')) return 'facebook';
    if (s.includes('instagram')) return 'instagram';
    if (s.includes('google')) return 'google_ads';
    return 'other';
  }
  if (referrer) {
    const r = referrer.toLowerCase();
    if (r.includes('google.')) return 'organic';
    if (r.includes('facebook.')) return 'facebook';
    if (r.includes('instagram.')) return 'instagram';
    if (r.includes('t.co') || r.includes('twitter.')) return 'other';
    if (r.startsWith('https://ramutisklimanskis.lt')) return 'direct';
    return 'other';
  }
  return 'direct';
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    if (req.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const contentType = req.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) {
      return new Response(JSON.stringify({ error: 'Invalid content type' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    let body: { type?: string; source?: string };
    try {
      body = await req.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const eventType = body.type === 'inquiry' ? 'inquiry' : 'visit';

    // Prefer the client-classified landing source; fall back to header-based
    // classification for old clients.
    const url = new URL(req.url);
    const utmSource = url.searchParams.get('utm_source');
    const referrer = req.headers.get('referer');
    const source =
      typeof body.source === 'string' && VALID_SOURCES.includes(body.source)
        ? body.source
        : classifySource(referrer, utmSource);

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!supabaseUrl || !serviceKey) {
      return new Response(JSON.stringify({ error: 'Server configuration error' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const admin = createClient(supabaseUrl, serviceKey);
    const { error } = await admin.rpc('increment_analytics_event', {
      p_source: source,
      p_type: eventType,
    });

    if (error) {
      return new Response(JSON.stringify({ error: 'Failed to record event' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
