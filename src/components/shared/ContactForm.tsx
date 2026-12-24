import { useState, type FormEvent } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { useTranslations } from '../../translations';
import { trackInquiry } from '../../utils/analytics';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'rate-limited';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  privacy?: string;
  service?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const SUBMISSION_KEY = 'contact-submitted';

function hasRecentSubmission(): boolean {
  try {
    const raw = sessionStorage.getItem(SUBMISSION_KEY);
    if (!raw) return false;
    const ts = Number(raw);
    return Number.isFinite(ts) && Date.now() - ts < 10 * 60 * 1000;
  } catch {
    return false;
  }
}

function markSubmission(): void {
  try {
    sessionStorage.setItem(SUBMISSION_KEY, String(Date.now()));
  } catch {
    // private mode: duplicate protection degrades gracefully
  }
}

export function ContactForm() {
  const { language } = useLanguage();
  const t = useTranslations(language).contact.form;

  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<FormErrors>({});
  const navigate = useNavigate();
  const [values, setValues] = useState(() => {
    const urlService = searchParams.get('service');
    const service = urlService === 'couples' || urlService === 'individual' ? urlService : '';
    return {
      name: '',
      email: '',
      phone: '',
      service,
      message: '',
      privacy: false,
      website: '',
    };
  });

  const set = (field: keyof typeof values, value: string | boolean) => {
    setValues((v) => ({ ...v, [field]: value }));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = t.requiredName;
    if (!values.email.trim()) next.email = t.requiredEmail;
    else if (!EMAIL_RE.test(values.email.trim())) next.email = t.invalidEmail;
    if (!values.message.trim()) next.message = t.requiredMessage;
    if (!values.service) next.service = t.requiredService;
    if (!values.privacy) next.privacy = t.requiredPrivacy;
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending' || status === 'sent') return;
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    if (hasRecentSubmission()) {
      navigate('/thank-you', { replace: true });
      return;
    }

    setStatus('sending');
    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-contact-email`;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim() || undefined,
          service: values.service,
          message: values.message.trim(),
          privacy: values.privacy,
          website: '',
        }),
      });

      if (response.status === 429) {
        setStatus('rate-limited');
        return;
      }
      if (!response.ok) {
        setStatus('error');
        return;
      }
      const data = await response.json().catch(() => null);
      if (!data || data.ok !== true) {
        setStatus('error');
        return;
      }
      markSubmission();
      trackInquiry();
      setStatus('sent');
      // redirect only after the email provider accepted the message
      navigate('/thank-you');
    } catch {
      setStatus('error');
    }
  };

  const inputClass = (hasError?: string) =>
    `w-full rounded-sm bg-white border px-4 py-3 text-sm md:text-base text-therapy-warm-900 placeholder-therapy-warm-400 focus:outline-none focus:ring-2 transition-colors min-h-[48px] ${
      hasError
        ? 'border-red-400 focus:ring-red-400/50'
        : 'border-therapy-warm-200 focus:ring-therapy-sage-400/50 focus:border-therapy-sage-400'
    }`;

  const labelClass = 'block text-therapy-warm-800 text-sm font-medium mb-1.5';
  const errorClass = 'mt-1 text-xs text-red-600';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website ?? ''} onChange={() => {}} />
      </div>

      <p className="text-sm md:text-[0.9375rem] text-therapy-warm-600 leading-relaxed">{t.formIntro}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="cf-name" className={labelClass}>
            {t.name} <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'cf-name-error' : undefined}
            className={inputClass(errors.name)}
            value={values.name}
            onChange={(e) => set('name', e.target.value)}
          />
          {errors.name && (
            <p id="cf-name-error" className={errorClass} role="alert">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="cf-email" className={labelClass}>
            {t.email} <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'cf-email-error' : undefined}
            className={inputClass(errors.email)}
            value={values.email}
            onChange={(e) => set('email', e.target.value)}
          />
          {errors.email && (
            <p id="cf-email-error" className={errorClass} role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="cf-phone" className={labelClass}>
            {t.phone} <span className="text-therapy-warm-400 font-normal">{t.phoneOptional}</span>
          </label>
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={inputClass()}
            value={values.phone}
            onChange={(e) => set('phone', e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="cf-service" className={labelClass}>
            {t.service}
          </label>
          <select
            id="cf-service"
            name="service"
            className={`${inputClass(errors.service)} appearance-none`}
            value={values.service}
            onChange={(e) => set('service', e.target.value)}
          >
            <option value="">{t.servicePlaceholder}</option>
            <option value="individual">{t.serviceIndividual}</option>
            <option value="couples">{t.serviceCouples}</option>
            <option value="other">{t.serviceOther}</option>
          </select>
          {errors.service && (
            <p id="cf-service-error" className={errorClass} role="alert">
              {errors.service}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className={labelClass}>
          {t.message} <span aria-hidden="true" className="text-red-600">*</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={6}
          required
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'cf-message-error' : undefined}
          className={`${inputClass(errors.message)} resize-y`}
          value={values.message}
          onChange={(e) => set('message', e.target.value)}
        />
        {errors.message && (
          <p id="cf-message-error" className={errorClass} role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="cf-privacy" className="flex items-start gap-2.5 cursor-pointer">
          <input
            id="cf-privacy"
            name="privacy"
            type="checkbox"
            required
            aria-required="true"
            aria-invalid={!!errors.privacy}
            aria-describedby={errors.privacy ? 'cf-privacy-error' : undefined}
            className="mt-1 h-4 w-4 flex-shrink-0 rounded-sm border-therapy-warm-300 bg-white text-therapy-sage-600 focus:ring-therapy-sage-400/50 accent-[#6d7f63]"
            checked={values.privacy}
            onChange={(e) => set('privacy', e.target.checked)}
          />
          <span className="text-therapy-warm-800 text-xs md:text-sm leading-relaxed">{t.privacy}</span>
        </label>
        {errors.privacy && (
          <p id="cf-privacy-error" className={errorClass} role="alert">
            {errors.privacy}
          </p>
        )}
        <p className="mt-2 text-therapy-warm-600 text-xs leading-relaxed">{t.privacyNotice}</p>
      </div>

      {status === 'error' && (
        <div
          className="flex items-start gap-2.5 p-4 bg-red-50 border border-red-300 rounded-sm"
          role="alert"
        >
          <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={16} aria-hidden="true" />
          <p className="text-red-800 text-sm leading-relaxed">{t.errorGeneric}</p>
        </div>
      )}
      {status === 'rate-limited' && (
        <div
          className="flex items-start gap-2.5 p-4 bg-red-50 border border-red-300 rounded-sm"
          role="alert"
        >
          <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={16} aria-hidden="true" />
          <p className="text-red-800 text-sm leading-relaxed">{t.errorRateLimit}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending' || status === 'sent'}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-therapy-warm-900 text-white text-sm md:text-base font-medium rounded-sm hover:bg-therapy-warm-800 focus:outline-none focus:ring-2 focus:ring-therapy-sage-400/50 focus:ring-offset-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'sending' && <Loader2 className="animate-spin" size={16} aria-hidden="true" />}
        {status === 'sending' ? t.sending : t.submit}
      </button>

      <p className="text-sm md:text-[0.9375rem] text-therapy-warm-600 leading-relaxed">{t.formResponse}</p>
    </form>
  );
}
