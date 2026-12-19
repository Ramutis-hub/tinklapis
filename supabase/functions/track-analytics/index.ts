import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

const VALID_SOURCES = [
  'google_ads',
  'facebook_paid',
  'instagram_paid',
  'facebook_organic',
  'instagram_organic',
  'organic',
  'direct',
];

// Only this account may read statistics. Uses OWNER_EMAIL if set, otherwise
// falls back to the practice's own CONTACT_EMAIL. Requests from any other
// account get 403.
function getOwnerEmail(): string | null {
  return Deno.env.get('OWNER_EMAIL') ?? Deno.env.get('CONTACT_EMAIL') ?? null;
}

function classifySource(referrer: string | null, utmSource: string | null): string {
  if (utmSource === 'google' || utmSource === 'Google') {
    // Paid Google traffic is tagged with utm_source=google&utm_medium=cpc by Ads auto-tagging
    return 'google_ads';
  }
  if (utmSource) {
    const s = utmSource.toLowerCase();
    if (s.includes('facebook')) return 'facebook_paid';
    if (s.includes('instagram')) return 'instagram_paid';
    if (s.includes('google')) return 'google_ads';
    return 'other';
  }
  if (referrer) {
    const r = referrer.toLowerCase();
    if (r.includes('google.')) return 'organic';
    if (r.includes('facebook.')) return 'facebook_organic';
    if (r.includes('instagram.')) return 'instagram_organic';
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

    let body: { type?: string; source?: string; email?: string; token?: string; password?: string };
    try {
      body = await req.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!supabaseUrl || !serviceKey) {
      return new Response(JSON.stringify({ error: 'Server configuration error' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const admin = createClient(supabaseUrl, serviceKey);

    // Owner account setup/reset: restricted to the owner email. Sends a
    // standard Supabase reset email; the account is created (or its password
    // reset) via the link in that email. No passwords are set or stored here.
    if (body.type === 'request-owner-setup') {
      const ownerEmail = getOwnerEmail();
      if (!ownerEmail) {
        return new Response(JSON.stringify({ error: 'Stats not configured' }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      if (typeof body.email !== 'string' || body.email.trim().toLowerCase() !== ownerEmail.toLowerCase()) {
        // Do not reveal whether the email is the owner's.
        return new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const { data: userData } = await admin.auth.admin.listUsers();
      const existing = userData?.users?.find((u) => u.email?.toLowerCase() === ownerEmail.toLowerCase());
      if (existing) {
        const { error: resetError } = await admin.auth.admin.generateLink({
          type: 'recovery',
          email: ownerEmail,
        });
        if (resetError) {
          return new Response(JSON.stringify({ error: 'Failed to send email' }), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
      } else {
        const { error: inviteError } = await admin.auth.admin.inviteUserByEmail(ownerEmail);
        if (inviteError) {
          return new Response(JSON.stringify({ error: 'Failed to send email' }), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
      }

      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Statistics mode: verified owner session required.
    if (body.type === 'get-stats') {
      const ownerEmail = getOwnerEmail();
      if (!ownerEmail) {
        return new Response(JSON.stringify({ error: 'Stats not configured' }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const authHeader = req.headers.get('Authorization') ?? '';
      const accessToken = authHeader.replace(/^Bearer\s+/i, '').trim();
      if (!accessToken) {
        return new Response(JSON.stringify({ error: 'Unauthorized' }), {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const { data: userData, error: userError } = await admin.auth.getUser(accessToken);
      const user = userData?.user;
      if (userError || !user || user.email?.toLowerCase() !== ownerEmail.toLowerCase()) {
        return new Response(JSON.stringify({ error: 'Forbidden' }), {
          status: 403,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      let fromDay = new Date(Date.now() - 29 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
      let toDay = new Date().toISOString().slice(0, 10);
      if (typeof body.from === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.from)) fromDay = body.from;
      if (typeof body.to === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.to)) toDay = body.to;

      const { data, error } = await admin.rpc('get_analytics_summary', {
        from_day: fromDay,
        to_day: toDay,
      });
      if (error) {
        return new Response(JSON.stringify({ error: 'Failed to load statistics' }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      return new Response(JSON.stringify({ ok: true, from: fromDay, to: toDay, rows: data ?? [] }), {
        status: 200,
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
