import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { FadeIn } from '../components/ui/animations';
import { useLanguage } from '../hooks/useLanguage';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ThankYouPage() {
  const { language } = useLanguage();
  useDocumentMeta('thankyou', language);

  useEffect(() => {
    // this page is only reachable after a confirmed submission; keep it out of search
    setMetaTag('meta[name="robots"]', 'content', 'noindex, nofollow');
  }, []);

  return (
    <div className="bg-therapy-warm-800 relative overflow-hidden min-h-screen">
      <div className="absolute top-0 left-0 w-72 h-72 bg-therapy-sage-300/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-therapy-sage-300/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-2xl mx-auto px-6 pt-24 md:pt-32 pb-24 relative z-10 text-center">
        <FadeIn>
          <CheckCircle2 className="mx-auto mb-6 text-therapy-sage-400" size={56} aria-hidden="true" />
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif text-white font-normal leading-tight mb-6">
            {language === 'lt' ? 'Ačiū už Jūsų žinutę' : 'Thank you for your message'}
          </h1>
          <p className="text-therapy-warm-100 text-base md:text-lg leading-relaxed mb-10">
            {language === 'lt'
              ? 'Susisieksiu su Jumis asmeniškai.'
              : 'I will reply to you personally.'}
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-therapy-warm-900 text-white px-7 py-3.5 hover:bg-therapy-warm-800 transition-all duration-300 font-medium rounded-sm text-sm tracking-wide"
          >
            {language === 'lt' ? 'Grįžti į pagrindinį puslapį' : 'Back to the home page'}
          </Link>
        </FadeIn>
      </div>
    </div>
  );
}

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
