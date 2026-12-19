import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface Submission {
  name: string;
  email: string;
  phone?: string;
  service: 'individual' | 'couples' | 'other';
  message: string;
  privacy: boolean;
  website?: string;
}

const FIELD_MAX = {
  name: 120,
  email: 254,
  phone: 40,
  message: 5000,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isValidPhone(value: string): boolean {
  return /^[+]?[0-9\s()-]{5,20}$/.test(value);
}

function cleanText(value: unknown, max: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
}

async function hashIp(ip: string): Promise<string> {
  const data = new TextEncoder().encode(ip);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function checkRateLimit(ip: string): Promise<boolean> {
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !serviceKey) return false;

  const admin = createClient(supabaseUrl, serviceKey);
  const ipHash = await hashIp(ip);
  const windowStart = new Date(Date.now() - 60 * 60 * 1000).toISOString();

  const { count, error } = await admin
    .from('contact_rate_limits')
    .select('id', { count: 'exact', head: true })
    .eq('ip_hash', ipHash)
    .gte('created_at', windowStart);

  if (error) return false;
  if ((count ?? 0) >= 5) return false;

  const { error: insertError } = await admin.from('contact_rate_limits').insert({ ip_hash: ipHash });
  if (insertError) return false;

  if (Math.random() < 0.05) {
    await admin
      .from('contact_rate_limits')
      .delete()
      .lt('created_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString());
  }

  return true;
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

    const resendApiKey = Deno.env.get('RESEND_API_KEY');
    const contactEmail = Deno.env.get('CONTACT_EMAIL');
    const fromEmail = Deno.env.get('RESEND_FROM_EMAIL') ?? 'onboarding@resend.dev';

    if (!resendApiKey || !contactEmail) {
      return new Response(JSON.stringify({ error: 'Server configuration error' }), {
        status: 500,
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

    let body: Partial<Submission>;
    try {
      body = await req.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (body.website) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const name = cleanText(body.name, FIELD_MAX.name);
    const email = cleanText(body.email, FIELD_MAX.email);
    const phone = cleanText(body.phone, FIELD_MAX.phone);
    const message = cleanText(body.message, FIELD_MAX.message);
    const service = ['individual', 'couples', 'other'].includes(body.service as string)
      ? (body.service as Submission['service'])
      : null;

    if (!name || !email || !message || !service || body.privacy !== true) {
      return new Response(JSON.stringify({ error: 'Missing or invalid fields' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (!EMAIL_RE.test(email) || (phone && !isValidPhone(phone))) {
      return new Response(JSON.stringify({ error: 'Invalid email or phone' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
      req.headers.get('x-real-ip') ??
      'unknown';

    const allowed = await checkRateLimit(ip);
    if (!allowed) {
      return new Response(JSON.stringify({ error: 'Rate limit exceeded' }), {
        status: 429,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const serviceLabel =
      service === 'individual'
        ? 'Individual psychotherapy / Individuali psichoterapija'
        : service === 'couples'
          ? 'Couples therapy / Porų terapija'
          : 'Other enquiry / Kita užklausa';

    const escaped = (value: string) =>
      value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

    const html = [
      `<p><strong>Name:</strong> ${escaped(name)}</p>`,
      `<p><strong>Email:</strong> ${escaped(email)}</p>`,
      phone ? `<p><strong>Phone:</strong> ${escaped(phone)}</p>` : '',
      `<p><strong>Service:</strong> ${escaped(serviceLabel)}</p>`,
      `<p><strong>Message:</strong></p><p>${escaped(message).replace(/\n/g, '<br>')}</p>`,
    ]
      .filter(Boolean)
      .join('');

    const text = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : '',
      `Service: ${serviceLabel}`,
      '',
      message,
    ]
      .filter(Boolean)
      .join('\n');

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [contactEmail],
        reply_to: email,
        subject: `Website enquiry: ${name}`,
        html,
        text,
      }),
    });

    if (!resendResponse.ok) {
      return new Response(JSON.stringify({ error: 'Email delivery failed' }), {
        status: 502,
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
