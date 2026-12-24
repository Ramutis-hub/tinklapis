import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useSearchParams } from 'react-router-dom';
import { BarChart3, LogIn, LogOut, RefreshCw, AlertCircle, KeyRound } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { isOwnVisitsExcluded, setOwnVisitsExcluded, isTestEnvironmentActive } from '../utils/analytics';

type SourceName =
  | 'google_ads'
  | 'facebook_paid'
  | 'instagram_paid'
  | 'facebook_organic'
  | 'instagram_organic'
  | 'organic'
  | 'direct'
  | 'other';

interface SummaryRow {
  event_day: string;
  source: SourceName;
  visits: number | null;
  contact_page_visits: number | null;
  contact_page_views: number | null;
  tel_clicks: number | null;
  email_clicks: number | null;
  inquiries: number | null;
  conversion_rate: number | null;
}

const SOURCE_LABELS: Record<SourceName, { lt: string; en: string }> = {
  google_ads: { lt: 'Google Ads (mokama)', en: 'Google Ads (paid)' },
  facebook_paid: { lt: 'Facebook (mokama)', en: 'Facebook (paid)' },
  instagram_paid: { lt: 'Instagram (mokama)', en: 'Instagram (paid)' },
  facebook_organic: { lt: 'Facebook (organinė)', en: 'Facebook (organic)' },
  instagram_organic: { lt: 'Instagram (organinė)', en: 'Instagram (organic)' },
  organic: { lt: 'Google paieška (organinė)', en: 'Google search (organic)' },
  direct: { lt: 'Tiesioginiai / kiti', en: 'Direct / other' },
  other: { lt: 'Kita', en: 'Other' },
};

function isoDaysAgo(days: number): string {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export function StatsDashboardPage() {
  const { language } = useLanguage();
  useEffect(() => {
    // private owner dashboard; keep it out of search
    setMetaTag('meta[name="robots"]', 'content', 'noindex, nofollow');
  }, []);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [session, setSession] = useState<{ access_token: string } | null>(null);
  const [rows, setRows] = useState<SummaryRow[]>([]);
  const [from, setFrom] = useState(isoDaysAgo(29));
  const [to, setTo] = useState(isoDaysAgo(0));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [setupSent, setSetupSent] = useState(false);
  const [setupLoading, setSetupLoading] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const setupToken = searchParams.get('setup');
  const [setupPassword, setSetupPassword] = useState('');
  const [setupConfirm, setSetupConfirm] = useState('');
  const [setupDone, setSetupDone] = useState(false);
  const [ownExcluded, setOwnExcluded] = useState(() => isOwnVisitsExcluded());

  const supabase = createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_ANON_KEY,
  );

  const loadStats = async (token: string, fromDate: string, toDate: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/track-analytics`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ type: 'get-stats', from: fromDate, to: toDate }),
        },
      );
      if (response.status === 403) {
        setError(language === 'lt' ? 'Prieiga leista tik savininkui.' : 'Access is limited to the owner.');
        return;
      }
      if (!response.ok) {
        setError(language === 'lt' ? 'Nepavyko įkelti statistikos.' : 'Failed to load statistics.');
        return;
      }
      const data = await response.json();
      if (!data || !Array.isArray(data.rows)) {
        setError(language === 'lt' ? 'Nepavyko įkelti statistikos.' : 'Failed to load statistics.');
        return;
      }
      setRows(data.rows);
    } catch {
      setError(language === 'lt' ? 'Nepavyko įkelti statistikos.' : 'Failed to load statistics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const s = data.session;
      if (s) {
        setSession({ access_token: s.access_token });
        loadStats(s.access_token, from, to);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (signInError || !data.session) {
      setError(language === 'lt' ? 'Neteisingas el. paštas arba slaptažodis.' : 'Incorrect email or password.');
      return;
    }
    setSession({ access_token: data.session.access_token });
    loadStats(data.session.access_token, from, to);
  };

  const handleSetupEmail = async () => {
    if (!email.trim()) {
      setError(language === 'lt' ? 'Pirmiausia įrašykite savo el. pašto adresą.' : 'First enter your email address.');
      return;
    }
    setSetupLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/track-analytics`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'request-owner-setup', email: email.trim() }),
        },
      );
      // The server replies the same way whether or not the email is the
      // owner's, so the UI message is identical either way.
      if (!response.ok) {
        setError(language === 'lt' ? 'Nepavyko išsiųsti laiško. Pabandykite dar kartą.' : 'Failed to send the email. Please try again.');
        return;
      }
      setSetupSent(true);
    } catch {
      setError(language === 'lt' ? 'Nepavyko išsiųsti laiško. Pabandykite dar kartą.' : 'Failed to send the email. Please try again.');
    } finally {
      setSetupLoading(false);
    }
  };

  const handleCompleteSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (setupPassword.length < 8) {
      setError(language === 'lt' ? 'Slaptažodis turi būti bent 8 simbolių.' : 'The password must be at least 8 characters.');
      return;
    }
    if (setupPassword !== setupConfirm) {
      setError(language === 'lt' ? 'Slaptažodžiai nesutampa.' : 'The passwords do not match.');
      return;
    }
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/track-analytics`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'complete-owner-setup', token: setupToken, password: setupPassword }),
        },
      );
      const data = await response.json().catch(() => null);
      if (!response.ok || !data || data.ok !== true) {
        setError(
          data?.error === 'Link is invalid or expired'
            ? label('Nuoroda nebegalioja. Prašau paprašyti naujos.", "The link has expired. Please request a new one.')
            : label('Nepavyko nustatyti slaptažodžio. Pabandykite dar kartą.', 'Failed to set the password. Please try again.'),
        );
        return;
      }
      setSetupDone(true);
      setSearchParams({}, { replace: true });
    } catch {
      setError(language === 'lt' ? 'Nepavyko nustatyti slaptažodžio. Pabandykite dar kartą.' : 'Failed to set the password. Please try again.');
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setRows([]);
    setEmail('');
    setPassword('');
  };

  const totals = rows.reduce(
    (acc, r) => ({
      visits: acc.visits + Number(r.visits ?? 0),
      contactPage: acc.contactPage + Number(r.contact_page_visits ?? 0),
      contactViews: acc.contactViews + Number(r.contact_page_views ?? 0),
      telClicks: acc.telClicks + Number(r.tel_clicks ?? 0),
      emailClicks: acc.emailClicks + Number(r.email_clicks ?? 0),
      inquiries: acc.inquiries + Number(r.inquiries ?? 0),
    }),
    { visits: 0, contactPage: 0, contactViews: 0, telClicks: 0, emailClicks: 0, inquiries: 0 },
  );

  const bySource = Object.entries(
    rows.reduce<Record<string, { visits: number; contactPage: number; contactViews: number; telClicks: number; emailClicks: number; inquiries: number }>>((acc, r) => {
      if (!acc[r.source]) acc[r.source] = { visits: 0, contactPage: 0, contactViews: 0, telClicks: 0, emailClicks: 0, inquiries: 0 };
      acc[r.source].visits += Number(r.visits ?? 0);
      acc[r.source].contactPage += Number(r.contact_page_visits ?? 0);
      acc[r.source].contactViews += Number(r.contact_page_views ?? 0);
      acc[r.source].telClicks += Number(r.tel_clicks ?? 0);
      acc[r.source].emailClicks += Number(r.email_clicks ?? 0);
      acc[r.source].inquiries += Number(r.inquiries ?? 0);
      return acc;
    }, {}),
  ).sort((a, b) => b[1].inquiries - a[1].inquiries || b[1].visits - a[1].visits);

  const label = (lt: string, en: string) => (language === 'lt' ? lt : en);
  const testEnv = isTestEnvironmentActive();
  const countingActive = !ownExcluded && !testEnv;

  const inputClass =
    'w-full rounded-sm bg-therapy-warm-700/60 border border-therapy-warm-600/50 px-4 py-2.5 text-sm text-white placeholder-therapy-warm-400 focus:outline-none focus:ring-2 focus:ring-therapy-sage-400/60';

function setMetaTag(selector: string, attribute: string, content: string) {
  let element = document.head.querySelector(selector) as HTMLElement | null;
  if (!element) {
    element = document.createElement('meta');
    const [, attr, value] = selector.match(/\[(\w+)="([^"]+)"\]/) || [];
    if (attr && value) element.setAttribute(attr, value);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, content);
}

  if (setupToken) {
    return (
      <div className="min-h-screen bg-therapy-warm-800">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <div className="flex items-center gap-3 mb-8">
            <BarChart3 className="text-therapy-sage-400" size={28} aria-hidden="true" />
            <h1 className="text-2xl md:text-3xl font-serif text-white font-normal">
              {label('Svetainės statistika', 'Website statistics')}
            </h1>
          </div>
          {setupDone ? (
            <div className="max-w-sm space-y-4">
              <div className="p-3 bg-therapy-sage-900/40 border border-therapy-sage-400/40 rounded-sm" role="status">
                <p className="text-therapy-sage-100 text-sm">{label('Slaptažodis nustatytas. Dabar galite prisijungti.', 'Password set. You can now sign in.')}</p>
              </div>
              <button
                onClick={() => setSearchParams({}, { replace: true })}
                className="inline-flex items-center gap-2 bg-therapy-sage-500 text-white px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-therapy-sage-600 transition-colors"
              >
                <LogIn size={15} aria-hidden="true" />
                {label('Prisijungti', 'Sign in')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleCompleteSetup} className="max-w-sm space-y-4" noValidate>
              <p className="text-therapy-warm-200 text-sm mb-2">
                {label('Sukurkite slaptažodį statistikos skydeliui.', 'Choose a password for the statistics dashboard.')}
              </p>
              <input
                type="password"
                autoComplete="new-password"
                placeholder={label('Naujas slaptažodis (bent 8 simboliai)', 'New password (at least 8 characters)')}
                aria-label={label('Naujas slaptažodis', 'New password')}
                className={inputClass}
                value={setupPassword}
                onChange={(e) => setSetupPassword(e.target.value)}
                required
              />
              <input
                type="password"
                autoComplete="new-password"
                placeholder={label('Pakartokite slaptažodį', 'Repeat the password')}
                aria-label={label('Pakartokite slaptažodį', 'Repeat the password')}
                className={inputClass}
                value={setupConfirm}
                onChange={(e) => setSetupConfirm(e.target.value)}
                required
              />
              {error && (
                <div className="flex items-start gap-2 p-3 bg-red-900/30 border border-red-400/40 rounded-sm" role="alert">
                  <AlertCircle className="text-red-300 flex-shrink-0 mt-0.5" size={15} aria-hidden="true" />
                  <p className="text-red-100 text-sm">{error}</p>
                </div>
              )}
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-therapy-sage-500 text-white px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-therapy-sage-600 transition-colors"
              >
                <KeyRound size={15} aria-hidden="true" />
                {label('Nustatyti slaptažodį', 'Set password')}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-therapy-warm-800">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="flex items-center gap-3 mb-8">
          <BarChart3 className="text-therapy-sage-400" size={28} aria-hidden="true" />
          <h1 className="text-2xl md:text-3xl font-serif text-white font-normal">
            {label('Svetainės statistika', 'Website statistics')}
          </h1>
        </div>

        <div
          className={`mb-8 max-w-4xl p-4 border rounded-sm ${
            countingActive
              ? 'bg-therapy-sage-900/40 border-therapy-sage-400/40'
              : 'bg-red-900/30 border-red-400/40'
          }`}
          role="status"
        >
          <p className={`text-sm leading-relaxed ${countingActive ? 'text-therapy-sage-100' : 'text-red-100'}`}>
            {testEnv
              ? label(
                  'Ši peržiūra yra testavimo aplinka (Bolt Preview arba development) – jūsų apsilankymai čia NĖra skaičiuojami. Reali svetainės statistika renkama tik iš ramutisklimanskis.lt.',
                  'This preview is a test environment (Bolt Preview or development) – your visits here are NOT counted. Real statistics are collected only from ramutisklimanskis.lt.',
                )
              : ownExcluded
                ? label(
                    'Šios naršyklės apsilankymai ŠIUO METU NESKAIČIUOJAMI (įjungtas „Neskaičiuoti mano apsilankymų“).',
                    'Visits from this browser are CURRENTLY NOT counted ("Do not count my visits" is on).',
                  )
                : label(
                    'Šios naršyklės apsilankymai ŠIUO METU SKAIČIUOJAMI į bendrą statistiką.',
                    'Visits from this browser are CURRENTLY counted in the statistics.',
                  )}
          </p>
        </div>

        <div className="mb-8 max-w-4xl flex items-center justify-between gap-4 p-4 bg-therapy-warm-700/40 border border-therapy-warm-600/40 rounded-sm">
          <div>
            <p className="text-therapy-warm-100 text-sm font-medium">
              {label('Neskaičiuoti mano apsilankymų', 'Do not count my visits')}
            </p>
            <p className="text-therapy-warm-300 text-xs mt-1 leading-relaxed">
              {label(
                'Įjungus ši naršyklė daugiau nebebus įskaitoma į vizitų, kontaktų puslapio atidarymų, telefonų ir el. pašto paspaudimų bei užklausų statistiką. Nustatymas išlieka šioje naršyklėje ir jį uždarius.',
                'When on, this browser is excluded from visit, contact-page, phone/email click and inquiry statistics. The setting persists in this browser after it is closed.',
              )}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={ownExcluded}
            onClick={() => {
              const next = !ownExcluded;
              setOwnVisitsExcluded(next);
              setOwnExcluded(next);
            }}
            className={`relative inline-flex h-7 w-12 flex-shrink-0 items-center rounded-full transition-colors ${
              ownExcluded ? 'bg-therapy-sage-500' : 'bg-therapy-warm-600'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                ownExcluded ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {!session ? (
          <form onSubmit={handleSignIn} className="max-w-sm space-y-4" noValidate>
            <p className="text-therapy-warm-200 text-sm mb-6">
              {label(
                'Šis puslapis skirtas tik svetainės savininkui. Prisijunkite, kad pamatytumėte apibendrintą lankomumo ir užklausų statistiką.',
                'This page is for the website owner only. Sign in to see aggregate visit and inquiry statistics.',
              )}
            </p>
            <input
              type="email"
              autoComplete="email"
              placeholder={label('El. paštas', 'Email')}
              aria-label={label('El. paštas', 'Email')}
              className={inputClass}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              autoComplete="current-password"
              placeholder={label('Slaptažodis', 'Password')}
              aria-label={label('Slaptažodis', 'Password')}
              className={inputClass}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error && (
              <div className="flex items-start gap-2 p-3 bg-red-900/30 border border-red-400/40 rounded-sm" role="alert">
                <AlertCircle className="text-red-300 flex-shrink-0 mt-0.5" size={15} aria-hidden="true" />
                <p className="text-red-100 text-sm">{error}</p>
              </div>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-therapy-sage-500 text-white px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-therapy-sage-600 transition-colors disabled:opacity-60"
              disabled={loading}
            >
              <LogIn size={15} aria-hidden="true" />
              {label('Prisijungti', 'Sign in')}
            </button>
            {setupSent ? (
              <div className="p-3 bg-therapy-sage-900/40 border border-therapy-sage-400/40 rounded-sm" role="status">
                <p className="text-therapy-sage-100 text-sm leading-relaxed">
                  {label(
                    'Jei šis el. paštas priklauso svetainės savininkui, laiškas su nuoroda paskyros sukūrimui arba slaptažodžio keitimui išsiųstas. Patikrinkite savo pašto dėžutę.',
                    'If this email belongs to the website owner, a message with a link to create the account or change the password has been sent. Please check your inbox.',
                  )}
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleSetupEmail}
                className="inline-flex items-center gap-2 text-therapy-warm-300 text-sm hover:text-therapy-sage-300 transition-colors"
                disabled={setupLoading}
              >
                <KeyRound size={14} aria-hidden="true" />
                {setupLoading
                  ? label('Siunčiama…', 'Sending…')
                  : label('Pirmas kartas / pamiršau slaptažodį', 'First time / forgot password')}
              </button>
            )}
          </form>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-wrap items-end gap-3">
              <div>
                <label htmlFor="stats-from" className="block text-therapy-warm-300 text-xs mb-1">
                  {label('Nuo', 'From')}
                </label>
                <input
                  id="stats-from"
                  type="date"
                  className={`${inputClass} w-auto`}
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="stats-to" className="block text-therapy-warm-300 text-xs mb-1">
                  {label('Iki', 'To')}
                </label>
                <input
                  id="stats-to"
                  type="date"
                  className={`${inputClass} w-auto`}
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                />
              </div>
              <button
                onClick={() => loadStats(session.access_token, from, to)}
                className="inline-flex items-center gap-2 bg-therapy-sage-500 text-white px-4 py-2.5 rounded-sm text-sm font-medium hover:bg-therapy-sage-600 transition-colors"
                disabled={loading}
              >
                <RefreshCw size={14} className={loading ? 'animate-spin' : ''} aria-hidden="true" />
                {label('Atnaujinti', 'Refresh')}
              </button>
              <button
                onClick={handleSignOut}
                className="inline-flex items-center gap-2 border border-therapy-warm-600/50 text-therapy-warm-200 px-4 py-2.5 rounded-sm text-sm hover:bg-therapy-warm-700/50 transition-colors"
              >
                <LogOut size={14} aria-hidden="true" />
                {label('Atsijungti', 'Sign out')}
              </button>
            </div>

            {error && (
              <div className="flex items-start gap-2 p-3 bg-red-900/30 border border-red-400/40 rounded-sm" role="alert">
                <AlertCircle className="text-red-300 flex-shrink-0 mt-0.5" size={15} aria-hidden="true" />
                <p className="text-red-100 text-sm">{error}</p>
              </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { label: 'Vizitai', value: rows.some((r) => r.visits !== null) ? totals.visits : null },
                { label: 'Aplankė kontaktus (sesijos)', value: rows.some((r) => r.contact_page_visits !== null) ? totals.contactPage : null },
                { label: 'Kontaktų puslapio peržiūros', value: rows.some((r) => r.contact_page_views !== null) ? totals.contactViews : null },
                { label: 'Telefono paspaudimai', value: rows.some((r) => r.tel_clicks !== null) ? totals.telClicks : null },
                { label: 'El. pašto paspaudimai', value: rows.some((r) => r.email_clicks !== null) ? totals.emailClicks : null },
                { label: 'Užklausos', value: rows.some((r) => r.inquiries !== null) ? totals.inquiries : null },
              ].map((card) => (
                <div key={card.label} className="p-4 bg-therapy-warm-700/40 border border-therapy-warm-600/40 rounded-sm text-center">
                  <p className="text-therapy-warm-300 text-xs mb-1">{card.label}</p>
                  <p className="text-white text-xl md:text-2xl font-medium">{card.value ?? '—'}</p>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto bg-therapy-warm-700/40 border border-therapy-warm-600/40 rounded-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-therapy-warm-600/40 text-therapy-warm-300 text-xs">
                    <th className="text-left px-4 py-3 font-medium">Data</th>
                    <th className="text-left px-4 py-3 font-medium">Šaltinis</th>
                    <th className="text-right px-4 py-3 font-medium">Vizitai</th>
                    <th className="text-right px-4 py-3 font-medium">Aplankė kontaktus</th>
                    <th className="text-right px-4 py-3 font-medium">Kontaktų peržiūros</th>
                    <th className="text-right px-4 py-3 font-medium">Kontaktų puslapio pasiekiamumas (%)</th>
                    <th className="text-right px-4 py-3 font-medium">Telefono paspaudimai</th>
                    <th className="text-right px-4 py-3 font-medium">El. pašto paspaudimai</th>
                    <th className="text-right px-4 py-3 font-medium">Užklausos</th>
                    <th className="text-right px-4 py-3 font-medium">Konversija (%)</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.length === 0 && !loading && (
                    <tr>
                      <td colSpan={10} className="px-4 py-6 text-center text-therapy-warm-300">
                        {label('Šiuo laikotarpiu duomenų nėra.', 'No data for this period.')}
                      </td>
                    </tr>
                  )}
                  {rows.map((r, i) => {
                    const contactRate = r.visits && Number(r.visits) > 0 && r.contact_page_visits !== null
                      ? `${((Number(r.contact_page_visits) / Number(r.visits)) * 100).toFixed(1)}%`
                      : '—';
                    return (
                      <tr key={`${r.event_day}-${r.source}-${i}`} className="border-b border-therapy-warm-600/20 text-therapy-warm-100">
                        <td className="px-4 py-2.5 whitespace-nowrap">{r.event_day}</td>
                        <td className="px-4 py-2.5">{SOURCE_LABELS[r.source]?.[language] ?? r.source}</td>
                        <td className="px-4 py-2.5 text-right">{r.visits ?? '—'}</td>
                        <td className="px-4 py-2.5 text-right">{r.contact_page_visits ?? '—'}</td>
                        <td className="px-4 py-2.5 text-right">{r.contact_page_views ?? '—'}</td>
                        <td className="px-4 py-2.5 text-right">{contactRate}</td>
                        <td className="px-4 py-2.5 text-right">{r.tel_clicks ?? '—'}</td>
                        <td className="px-4 py-2.5 text-right">{r.email_clicks ?? '—'}</td>
                        <td className="px-4 py-2.5 text-right">{r.inquiries ?? '—'}</td>
                        <td className="px-4 py-2.5 text-right">{r.conversion_rate !== null ? `${r.conversion_rate}%` : '—'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div>
              <h2 className="text-therapy-warm-200 text-sm font-medium mb-3">{label('Iš viso pagal šaltinį', 'Totals by source')}</h2>
              <div className="space-y-2">
                {bySource.length === 0 && !loading && (
                  <p className="text-therapy-warm-300 text-sm">{label('Duomenų nėra.', 'No data.')}</p>
                )}
                {bySource.map(([source, s]) => (
                  <div key={source} className="flex items-center justify-between px-4 py-2.5 bg-therapy-warm-700/40 border border-therapy-warm-600/40 rounded-sm text-sm">
                    <span className="text-therapy-warm-100">{SOURCE_LABELS[source as SourceName]?.[language] ?? source}</span>
                    <span className="text-therapy-warm-300">
                      {s.visits} {label('vizitai', 'visits')} · {s.contactPage} {label('kontaktai', 'contact')} · {s.telClicks} tel · {s.emailClicks} {label('el. paštas', 'email')} · {s.inquiries} {label('užklausos', 'inquiries')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-therapy-warm-400 text-xs leading-relaxed">
              {label(
                'Ši statistika renkama be slapukų ir be jokių asmens duomenų – saugomi tik bendri dienos skaičiai pagal reklamacijos šaltinį.',
                'This statistics is collected without cookies and without any personal data – only anonymous daily counts per advertising source are stored.',
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
