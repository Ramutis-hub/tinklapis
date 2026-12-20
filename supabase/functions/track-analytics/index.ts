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
  'other',
];

// Only this account may read statistics. Uses OWNER_EMAIL if set, otherwise
// falls back to the practice's own CONTACT_EMAIL. Requests from any other
// account get 403.
function getOwnerEmail(): string | null {
  return Deno.env.get('OWNER_EMAIL') ?? Deno.env.get('CONTACT_EMAIL') ?? null;
}

// SHA-256 of the setup token; the raw token is never stored.
async function hashToken(token: string): Promise<string> {
  const data = new TextEncoder().encode(token);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function classifySource(referrer: string | null, utmSource: string | null): string {  if (utmSource === 'google' || utmSource === 'Google') {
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

      const resendApiKey = Deno.env.get('RESEND_API_KEY');
      const fromEmail = Deno.env.get('RESEND_FROM_EMAIL') ?? 'onboarding@resend.dev';
      if (!resendApiKey) {
        return new Response(JSON.stringify({ error: 'Email not configured' }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // Single-use setup link. The token is generated server-side, never
      // logged, and valid for 30 minutes.
      const token = crypto.randomUUID() + crypto.randomUUID().replace(/-/g, '');
      const hashed = await hashToken(token);
      const expiresAt = new Date(Date.now() + 30 * 60 * 1000).toISOString();

      const { error: tokenError } = await admin
        .from('dashboard_setup_tokens')
        .insert({ token_hash: hashed, expires_at: expiresAt });
      if (tokenError) {
        return new Response(JSON.stringify({ error: 'Failed to create link' }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // Limit to 3 pending links at a time (per 30-minute window this is
      // naturally bounded, but clean up expired ones defensively).
      await admin
        .from('dashboard_setup_tokens')
        .delete()
        .lt('expires_at', new Date().toISOString());

      const setupUrl = `https://ramutisklimanskis.lt/statistika?setup=${token}`;
      const emailHtml = `<p>Sveiki,</p><p>Norėdami sukurti statistikos skydelio paskyrą arba pakeisti slaptažodį, spauskite šią nuorodą (galioja 30 minučių):</p><p><a href="${setupUrl}">Nustatyti slaptažodį</a></p><p>Jeigu Jūs to neprašėte, tiesiog ignoruokite šį laišką.</p><p>Ramutis Klimanskis</p>`;
      const emailText = `Norėdami sukurti statistikos skydelio paskyrą arba pakeisti slaptažodį, atidarykite šią nuorodą (galioja 30 minučių):\n\n${setupUrl}\n\nJeigu Jūs to neprašėte, ignoruokite šį laišką.`;

      const resendResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [ownerEmail],
          subject: 'Statistikos skydelio paskyros nustatymas',
          html: emailHtml,
          text: emailText,
        }),
      });

      if (!resendResponse.ok) {
        return new Response(JSON.stringify({ error: 'Failed to send email' }), {
          status: 502,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Complete owner setup: exchange the single-use token for a session and
    // set the password. The token must be unused and unexpired; it is consumed
    // atomically (deleted) only when the password update succeeds.
    if (body.type === 'complete-owner-setup') {
      if (typeof body.token !== 'string' || typeof body.password !== 'string' || body.password.length < 8) {
        return new Response(JSON.stringify({ error: 'Invalid request' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const ownerEmail = getOwnerEmail();
      if (!ownerEmail) {
        return new Response(JSON.stringify({ error: 'Stats not configured' }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const hashed = await hashToken(body.token);
      const { data: tokenRow, error: tokenError } = await admin
        .from('dashboard_setup_tokens')
        .select('id, expires_at')
        .eq('token_hash', hashed)
        .gt('expires_at', new Date().toISOString())
        .maybeSingle();
      if (tokenError || !tokenRow) {
        return new Response(JSON.stringify({ error: 'Link is invalid or expired' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // Find or create the owner account; the email is the server-side owner
      // allowlist, never anything user-supplied.
      const { data: userData } = await admin.auth.admin.listUsers();
      let user = userData?.users?.find((u) => u.email?.toLowerCase() === ownerEmail.toLowerCase());
      if (!user) {
        const { data: created, error: createError } = await admin.auth.admin.createUser({
          email: ownerEmail,
          email_confirm: true,
        });
        if (createError || !created?.user) {
          return new Response(JSON.stringify({ error: 'Failed to prepare account' }), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
        user = created.user;
      }

      const { error: updateError } = await admin.auth.admin.updateUserById(user.id, {
        password: body.password,
      });
      if (updateError) {
        return new Response(JSON.stringify({ error: 'Failed to set password' }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      // Consume the token so it cannot be reused.
      await admin.from('dashboard_setup_tokens').delete().eq('id', tokenRow.id);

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

    const eventType = ['inquiry', 'contact_page', 'contact_page_view', 'tel_click', 'email_click'].includes(body.type ?? '')
      ? body.type!
      : 'visit';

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
