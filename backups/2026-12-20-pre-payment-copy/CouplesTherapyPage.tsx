import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FadeIn } from '../components/ui/animations';
import { CTASection } from '../components/shared/CTASection';
import { ArticleCard } from '../components/shared/ArticleCard';
import { getArticlesForCouplesPage } from '../content';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslations } from '../translations';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function CouplesTherapyPage() {
  const { language } = useLanguage();
  const t = useTranslations(language);
  useDocumentMeta('couples', language);
  const articles = getArticlesForCouplesPage();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const topics = [
    language === 'lt' ? 'Emocinis atitolimas' : 'Emotional distance',
    language === 'lt' ? 'Pasikartojantys konfliktai' : 'Recurring conflict',
    language === 'lt' ? 'Sunkumas susikalbėti' : 'Difficulty communicating',
    language === 'lt' ? 'Neištikimybė' : 'Infidelity',
    language === 'lt' ? 'Pasitikėjimo praradimas' : 'Loss of trust',
    language === 'lt' ? 'Seksualinio ir emocinio artumo sunkumai' : 'Sexual and emotional intimacy difficulties',
    language === 'lt' ? 'Gyvenimas tarsi „kartu, bet atskirai”' : 'Living "together but apart"',
    language === 'lt' ? 'Skyrybų ar santykių tęstinumo klausimas' : 'Questions about separation or continuing',
  ];

  const faqItems = [
    {
      question: language === 'lt' ? 'Ar verta kreiptis, jeigu vienas iš mūsų abejoja santykių ateitimi?' : 'Is it worth coming if one of us is unsure about the future of the relationship?',
      answer: language === 'lt'
        ? 'Taip. Kartais partneriai ateina turėdami skirtingų lūkesčių. Vienas nori išsaugoti santykius, o kitas dar nežino, ar nori juos tęsti. Šias abejones taip pat galima tyrinėti terapijoje.'
        : 'Yes. Partners sometimes arrive with different expectations. One may want to preserve the relationship while the other is not yet sure whether they want to continue it. These doubts can also be explored in therapy.',
    },
    {
      question: language === 'lt' ? 'Ar galima kreiptis po neištikimybės?' : 'Can we come to therapy after infidelity?',
      answer: language === 'lt'
        ? 'Galima. Po neištikimybės partneriai dažnai labai skirtingai išgyvena tai, kas įvyko. Vienam vis dar reikia kalbėti apie patirtą skausmą, o kitas jau norėtų judėti toliau. Terapijoje skiriame dėmesio abiejų patirčiai ir tam, kas šiuo metu vyksta tarp jūsų.'
        : 'Yes. After infidelity, partners often experience what happened in very different ways. One may still need to speak about the pain, while the other may already want to move forward. In therapy, we make space for both experiences and for what is happening between you now.',
    },
    {
      question: language === 'lt' ? 'Kas vyksta per pirmąjį susitikimą?' : 'What happens in the first session?',
      answer: language === 'lt'
        ? 'Pirmojo susitikimo metu išklausau abu partnerius. Kalbamės apie tai, kas paskatino kreiptis, kaip kiekvienas iš jūsų mato santykių sunkumus ir ko tikitės iš terapijos. Taip pat aptariame tolesnio darbo galimybes.'
        : 'In the first session, I listen to both partners. We talk about what has brought you to therapy, how each of you sees the difficulties in the relationship, and what you hope for. We also discuss the possibilities for further work together.',
    },
    {
      question: language === 'lt' ? 'Ar porų terapijoje kalbama apie seksualumą?' : 'Can we talk about sex and intimacy in couples therapy?',
      answer: language === 'lt'
        ? 'Taip. Galime kalbėti apie seksualinio noro skirtumus, fizinio artumo stoką, atstūmimo patirtį, gėdą ir kitus intymaus gyvenimo klausimus. Kiek ir kaip apie tai kalbėti, sprendžiame kartu.'
        : 'Yes. We can talk about differences in desire, a lack of physical intimacy, experiences of rejection, shame, and other questions concerning intimate life. We decide together how much and in what way to speak about these subjects.',
    },
    {
      question: language === 'lt' ? 'Ar terapeutas palaiko vieno iš partnerių pusę?' : 'Does the therapist take one partner’s side?',
      answer: language === 'lt'
        ? 'Man svarbu suprasti abiejų partnerių patirtį ir tai, kaip kiekvienas dalyvauja jų tarpusavio santykyje. Kartu atkreipiame dėmesį į konkrečius veiksmus, jų pasekmes ir kiekvieno atsakomybę.'
        : 'It matters to me to understand both partners’ experiences and how each person participates in the relationship between them. Together, we also pay attention to concrete actions, their consequences, and each person’s responsibility.',
    },
    {
      question: language === 'lt' ? 'Ar porų terapija vyksta nuotoliniu būdu?' : 'Can couples therapy take place online?',
      answer: language === 'lt'
        ? 'Taip, konsultuoju poras tiek gyvai Vilniuje, tiek nuotoliniu būdu.'
        : 'Yes. I work with couples both in person in Vilnius and online.',
    },
  ];

  return (
    <div className="bg-white">
      <div className="max-w-3xl mx-auto px-6 pt-16 md:pt-24 pb-10 md:pb-14">
        <FadeIn>
          <span className="text-xs tracking-[0.15em] uppercase text-therapy-sage-700 font-medium mb-4 block">
            {language === 'lt' ? 'Porų terapija Vilniuje' : 'Couples therapy · Vilnius'}
          </span>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif text-therapy-warm-800 font-normal leading-tight mb-8">
            {t.services.couples.title}
          </h1>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div className="space-y-4">
            {t.services.couples.description.split('\n\n').map((para, i) => (
              <p key={i} className="text-base md:text-lg text-therapy-warm-700 leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* When couples seek therapy */}
      <section className="py-12 md:py-16 bg-therapy-warm-50/60 border-y border-therapy-warm-200/60">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-[1.375rem] md:text-[1.625rem] font-serif text-therapy-warm-800 font-normal mb-6">
              {language === 'lt' ? 'Kada poros kreipiasi į terapiją?' : 'Common reasons couples seek therapy'}
            </h2>
            <ul className="space-y-3">
              {topics.map((topic, i) => (
                <li key={i} className="flex items-start gap-2.5 text-base md:text-lg text-therapy-warm-700">
                  <span className="mt-[8px] w-1 h-1 rounded-full bg-therapy-sage-600 flex-shrink-0" />
                  {topic}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* What happens between us */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-[1.375rem] md:text-[1.625rem] font-serif text-therapy-warm-800 font-normal mb-6">
              {language === 'lt' ? 'Kas vyksta tarp mūsų?' : 'What happens between us?'}
            </h2>
            <div className="space-y-4 text-base md:text-lg text-therapy-warm-700 leading-relaxed">
              <p>
                {language === 'lt'
                  ? 'Kartais poroje susiformuoja ciklas: kuo labiau vienas siekia kontakto, spaudžia, klausia ar kritikuoja, tuo labiau kitas ginasi ar atsitraukia. O kuo labiau vienas atsitraukia, tuo labiau kitam kyla nerimas, pyktis ir noras pasiekti partnerį.'
                  : 'Sometimes a cycle forms in the relationship: the more one seeks contact, pushes, asks or criticizes, the more the other defends or withdraws. And the more one withdraws, the more the other feels anxiety, anger and a need to reach their partner.'}
              </p>
              <p>
                {language === 'lt'
                  ? 'Terapijos tikslas nėra nustatyti, kuris iš partnerių „kaltas”. Jis yra padėti pamatyti, kas vyksta tarp jų ir kas slypi po jų reakcijomis.'
                  : 'The goal of therapy is not to determine which partner is "at fault". It is to help see what happens between them and what lies beneath their reactions.'}
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* How therapy works */}
      <section className="py-12 md:py-16 bg-therapy-warm-50/60 border-t border-therapy-warm-200/60">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-[1.375rem] md:text-[1.625rem] font-serif text-therapy-warm-800 font-normal mb-6">
              {language === 'lt' ? 'Kaip vyksta porų terapija?' : 'How does couples therapy work?'}
            </h2>
            <div className="space-y-4 text-base md:text-lg text-therapy-warm-700 leading-relaxed">
              <p>
                {language === 'lt'
                  ? 'Kiekviena pora į terapiją atsineša savą istoriją, sunkumus ir būdą būti kartu. Todėl nėra vienos schemos, kuri tiktų visiems. Terapijoje tyrinėjame ne tik tai, ką kiekvienas jaučiate atskirai, bet ir tai, kas vyksta tarp jūsų: kaip bandote pasiekti vienas kitą, kur prarandate ryšį ir kokie pasikartojantys ciklai jus įtraukia.'
                  : 'Every couple brings their own history, difficulties and way of being together into therapy. There is therefore no single formula that fits everyone. In therapy, we explore not only what each of you feels individually, but also what happens between you: how you try to reach one another, where connection gets lost, and which recurring cycles pull you both in.'}
              </p>
              <p>
                {language === 'lt'
                  ? 'Paprastai susitinkame kartą per savaitę.'
                  : 'We usually meet once a week.'}
              </p>
              <p className="text-sm text-therapy-warm-500 italic">
                {language === 'lt' ? 'Sesija – 60 minučių' : 'Session – 60 minutes'}
              </p>
              <p>
                {language === 'lt'
                  ? 'Konsultuoju gyvai Vilniuje ir internetu. Dirbu lietuvių, anglų ir rusų kalbomis.'
                  : 'I offer sessions in person in Vilnius and online. I work in Lithuanian, English and Russian.'}
              </p>
            </div>
            <div className="mt-8 space-y-8">
              {[
                {
                  title: language === 'lt' ? 'Pirmasis susitikimas' : 'First meeting',
                  description:
                    language === 'lt'
                      ? 'Susipažįstame ir kalbamės apie tai, kas jus atvedė į terapiją. Bandome suprasti, kaip kiekvienas matote santykio sunkumus, kas šiuo metu skaudžiausia ir ko tikitės iš terapijos.'
                      : 'We get to know one another and talk about what has brought you to therapy. We begin to understand how each of you sees the difficulties in the relationship, what feels most painful at the moment, and what you hope for from therapy.',
                },
                {
                  title: language === 'lt' ? 'Santykio ciklo supratimas' : 'Understanding the relationship cycle',
                  description:
                    language === 'lt'
                      ? 'Pamažu tyrinėjame, kas vyksta tarp jūsų konfliktų ar atitolimo metu. Kas nutinka vienam, kai kitas atsitraukia, kritikuoja, ginasi ar užsisklendžia? Dažnai pora pradeda matyti ne tik vienas kito reakcijas, bet ir pasikartojantį ratą, į kurį abu patenka.'
                      : 'Gradually, we explore what happens between you during conflict or periods of distance. What happens to one partner when the other withdraws, criticises, becomes defensive or shuts down? Couples often begin to see not only one another\u2019s reactions, but also the recurring cycle that both partners become caught in.',
                },
                {
                  title: language === 'lt' ? 'Naujo ryšio kūrimas' : 'Creating a new way of connecting',
                  description:
                    language === 'lt'
                      ? 'Kai ciklas tampa aiškesnis, atsiranda daugiau galimybių išgirsti, kas slypi po pykčiu, kritika ar atsitraukimu. Terapijoje ieškome būdų kalbėti apie jautresnius poreikius, baimes ir ilgesį taip, kad kitas galėtų ne tik išgirsti, bet ir pasilikti santykyje.'
                      : 'As the cycle becomes clearer, there is more space to hear what lies underneath anger, criticism or withdrawal. In therapy, we look for ways to speak about more vulnerable needs, fears and longings so that the other person can not only hear them, but remain emotionally present.',
                },
              ].map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-therapy-sage-100 border border-therapy-sage-200 flex items-center justify-center mt-0.5">
                    <span className="text-therapy-sage-700 text-sm font-medium">{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-serif text-therapy-warm-800 font-normal mb-1.5">{step.title}</h3>
                    <p className="text-sm md:text-base text-therapy-warm-700 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <p className="text-base md:text-lg text-therapy-warm-700 leading-relaxed">
                {language === 'lt'
                  ? 'Tikslas nėra tapti „porai be konfliktų”, o kurti santykį, kuriame vis dažniau galima vienas kitą pasiekti net tada, kai sunku.'
                  : 'The aim is not to become a \u201cconflict-free couple\u201d, but to build a relationship in which you are increasingly able to reach one another even when things are difficult.'}
              </p>
            </div>
            <div className="mt-8 p-5 bg-white rounded-sm border border-therapy-warm-200">
              <p className="text-sm font-medium text-therapy-warm-700 mb-1">{t.contact.cancellationTitle}</p>
              <div className="space-y-2 mb-2">
                {t.contact.cancellationPolicy.split('\n\n').map((para, i) => (
                  <p key={i} className="text-sm text-therapy-warm-600 leading-relaxed">{para}</p>
                ))}
              </div>
              <p className="text-sm text-therapy-warm-600">{t.contact.paymentNote}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-therapy-warm-50/60 border-y border-therapy-warm-200/60">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-[1.375rem] md:text-[1.625rem] font-serif text-therapy-warm-800 font-normal mb-6">
              {language === 'lt' ? 'Dažniausiai užduodami klausimai' : 'Frequently asked questions'}
            </h2>
            <div className="border-t border-therapy-warm-200">
              {faqItems.map((item, index) => {
                const isOpen = openFaq === index;
                const answerId = `couples-faq-answer-${index}`;
                return (
                  <div key={item.question} className="border-b border-therapy-warm-200">
                    <button
                      type="button"
                      className="w-full min-h-[56px] flex items-center justify-between gap-6 py-4 text-left text-base md:text-lg text-therapy-warm-800 hover:text-therapy-sage-700 transition-colors"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span>{item.question}</span>
                      {isOpen ? <Minus size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
                    </button>
                    <div id={answerId} hidden={!isOpen} className="pb-5 pr-10 text-base text-therapy-warm-700 leading-[1.7]">
                      {item.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Related articles */}
      <section className="py-12 md:py-16 bg-white border-t border-therapy-warm-200/60">
        <div className="max-w-4xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-lg md:text-xl font-serif text-therapy-warm-700 font-normal mb-6">
              {language === 'lt' ? 'Tekstai apie porų santykius' : 'Writing about couples relationships'}
            </h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-5">
            {articles.map((article, i) => (
              <FadeIn key={article.slug} delay={i * 0.1}>
                <ArticleCard article={article} language={language} compact />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={language === 'lt' ? 'Jaučiate, kad porų terapija galėtų padėti?' : 'Feel couples therapy could help?'}
        buttonText={t.contact.cta}
        to="/kontaktai?service=couples"
      />
    </div>
  );
}
