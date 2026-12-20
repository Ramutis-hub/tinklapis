import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FadeIn } from '../components/ui/animations';
import { CTASection } from '../components/shared/CTASection';
import { ArticleCard } from '../components/shared/ArticleCard';
import { getArticlesForIndividualPage } from '../content';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslations } from '../translations';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function IndividualTherapyPage() {
  const { language } = useLanguage();
  const t = useTranslations(language);
  useDocumentMeta('individual', language);
  const articles = getArticlesForIndividualPage();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const reflectionPoints = language === 'lt'
    ? [
        'Sunku suprasti, ko iš tiesų noriu.',
        'Dažnai prisitaikau prie kitų, net kai pats norėčiau kitaip.',
        'Bijau būti paliktas ar atstumtas.',
        'Santykiuose prarandu save.',
        'Darbe sekasi, tačiau asmeniniame gyvenime jaučiu tuštumą.',
        'Sunku kurti ilgalaikius artimus santykius.',
        'Jaučiu nerimą, nors išoriškai gyvenime viskas atrodo gerai.',
        'Skirtinguose santykiuose vis susiduriu su panašiais sunkumais.',
      ]
    : [
        'I find it difficult to understand what I truly want.',
        'I often adapt to other people, even when I would prefer something else.',
        'I am afraid of being left or rejected.',
        'I lose myself in relationships.',
        'Work is going well, yet I feel empty in my personal life.',
        'I find it difficult to build lasting intimate relationships.',
        'I feel anxious even though, from the outside, my life seems to be going well.',
        'I keep encountering similar difficulties in different relationships.',
      ];

  const faqItems = [
    {
      question: language === 'lt' ? 'Ar galiu ateiti, jeigu nežinau, nuo ko pradėti?' : 'Can I come even if I do not know where to begin?',
      answer: language === 'lt'
        ? 'Taip. Kartais žmogus gana aiškiai žino, apie ką norėtų kalbėti, o kartais jaučia, kad kažkas jo gyvenime vyksta, tačiau sunku tai įvardyti. Galime pradėti ir nuo šio nežinojimo. Pirmajam susitikimui specialiai ruoštis nereikia.'
        : 'Yes. Sometimes a person knows quite clearly what they would like to talk about, while at other times they feel that something in their life is happening but find it hard to name. We can begin from this not knowing. The first meeting requires no special preparation.',
    },
    {
      question: language === 'lt' ? 'Kiek laiko trunka psichoterapija?' : 'How long does psychotherapy take?',
      answer: language === 'lt'
        ? 'Tai priklauso nuo jūsų situacijos, sunkumų, su kuriais susiduriate, ir to, ko tikitės iš terapijos. Vieniems žmonėms pakanka kelių susitikimų konkrečiam klausimui aptarti, kiti renkasi ilgesnį terapinį darbą. Apie tai, kaip jums sekasi ir ką norėtumėte tyrinėti toliau, kalbamės terapijos metu.'
        : 'It depends on your situation, the difficulties you are facing, and what you hope for from therapy. For some people, a few meetings are enough to discuss a specific question, while others choose longer therapeutic work. How you are doing and what you would like to explore next is something we discuss during therapy.',
    },
    {
      question: language === 'lt' ? 'Kodėl svarbu susitikti reguliariai?' : 'Why is it important to meet regularly?',
      answer: language === 'lt'
        ? 'Reguliarūs susitikimai padeda išlaikyti mūsų pokalbių tęstinumą. Ilgainiui galime pastebėti dalykus, kurie vieno susitikimo metu galbūt liktų nepastebėti. Kaip keičiasi jūsų savijauta, kaip reagujate skirtingose situacijose, kas kartojasi jūsų santykiuose ir kas vyksta tarp mūsų. Paprastai susitinkame kartą per savaitę.'
        : 'Regular meetings help maintain the continuity of our conversations. Over time, we may notice things that a single meeting might have left unnoticed. How your wellbeing changes, how you respond in different situations, what repeats itself in your relationships, and what happens between us. We usually meet once a week.',
    },
    {
      question: language === 'lt' ? 'Ar terapijoje būtina kalbėti apie vaikystę?' : 'Do I have to talk about my childhood in therapy?',
      answer: language === 'lt'
        ? 'Apie vaikystę kalbamės tuomet, kai ji tampa svarbi siekiant suprasti dabartinę jūsų patirtį. Kartais prie ankstesnių išgyvenimų sugrįžtame kalbėdami apie šiandieninius santykius, savo reakcijas, baimes ar sunkumus išsakyti tai, ko norime.'
        : 'We talk about your childhood when it becomes relevant to understanding your present experience. Sometimes we return to earlier experiences while speaking about today\u2019s relationships, your reactions, fears, or difficulties expressing what you want.',
    },
    {
      question: language === 'lt' ? 'Kaip suprasti, ar man tinka pasirinktas terapeutas?' : 'How do I know whether the therapist I have chosen is right for me?',
      answer: language === 'lt'
        ? 'Po pirmųjų susitikimų galite atkreipti dėmesį į tai, kaip jaučiatės būdami su manimi. Ar jaučiatės išgirsti? Ar galite kalbėti apie tai, kas jums svarbu? Ar galite nesutikti, išsakyti savo abejones? Man svarbu, kad apie tai galėtume kalbėti ir pačios terapijos metu.'
        : 'After the first few meetings, you may pay attention to how you feel being with me. Do you feel heard? Can you talk about what matters to you? Can you disagree and voice your doubts? It matters to me that we can also speak about this within the therapy itself.',
    },
    {
      question: language === 'lt' ? 'Ar galiu individualiai kalbėti apie santykius su partneriu?' : 'Can I talk about my relationship with my partner in individual therapy?',
      answer: language === 'lt'
        ? 'Taip. Galime tyrinėti, kaip jaučiatės šiame santykyje, ko ilgitės, kas jus skaudina, kaip reaguojate į partnerio elgesį ir ką patys darote, kai tarp jūsų kyla sunkumų. Individualiai galite kreiptis ir tuomet, kai jūsų partneris nenori dalyvauti porų terapijoje.'
        : 'Yes. We can explore how you feel in this relationship, what you long for, what hurts you, how you respond to your partner\u2019s behaviour, and what you yourself do when difficulties arise between you. You can also come individually when your partner does not wish to take part in couples therapy.',
    },
    {
      question: language === 'lt' ? 'Ar galiu konsultuotis nuotoliniu būdu gyvendamas užsienyje?' : 'Can I have online consultations while living abroad?',
      answer: language === 'lt'
        ? 'Taip, dėl nuotolinių konsultacijų galite kreiptis ir gyvendami užsienyje. Pirmojo kontakto metu aptarsime konsultacijų galimybes, atsižvelgdami į šalį, kurioje gyvenate, ir laiko skirtumą. Konsultuoju lietuvių, anglų ir rusų kalbomis.'
        : 'Yes, you are welcome to contact me about online consultations while living abroad. In our first contact, we will discuss the possibilities, taking into account the country you live in and the time difference. I offer consultations in Lithuanian, English and Russian.',
    },
  ];

  return (
    <div className="bg-white">
      <div className="max-w-3xl mx-auto px-6 pt-16 md:pt-24 pb-10 md:pb-14">
        <FadeIn>
          <span className="text-xs tracking-[0.15em] uppercase text-therapy-sage-700 font-medium mb-4 block">
            {language === 'lt' ? 'Individuali psichoterapija Vilniuje' : 'Individual psychotherapy · Vilnius'}
          </span>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif text-therapy-warm-800 font-normal leading-tight mb-8">
            {t.services.individual.title}
          </h1>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div className="space-y-4">
            {t.services.individual.description.split('\n\n').map((para, i) => (
              <p key={i} className="text-base md:text-lg text-therapy-warm-700 leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={0.25}>
          <p className="mt-6 text-base md:text-lg text-therapy-warm-700 leading-relaxed italic border-l-2 border-therapy-sage-200 pl-5">
            {language === 'lt'
              ? 'Terapijoje nesiekiu pateikti paruoštų atsakymų. Man svarbiau kartu tyrinėti, kas vyksta jūsų patirtyje, ir ieškoti daugiau erdvės jūsų pačių pasirinkimams.'
              : 'In therapy, I do not aim to provide ready-made answers. What matters more to me is exploring together what is happening in your experience and creating more space for your own choices.'}
          </p>
        </FadeIn>
      </div>

      <FadeIn delay={0.3}>
        <figure className="max-w-3xl mx-auto px-6 pb-12 md:pb-16">
          <img
            src="/images/ramutis-individual-portrait-1024.webp"
            srcSet="/images/ramutis-individual-portrait-640.webp 640w, /images/ramutis-individual-portrait-1024.webp 1024w, /images/ramutis-individual-portrait-1440.webp 1440w"
            sizes="(min-width: 768px) 768px, calc(100vw - 3rem)"
            width="1734"
            height="907"
            alt={language === 'lt' ? 'Ramutis Klimanskis, nespalvotas portretas, galva atremta į delną' : 'Black-and-white portrait of Ramutis Klimanskis resting his head on his hand'}
            className="block w-full h-auto"
            loading="lazy"
            decoding="async"
          />
        </figure>
      </FadeIn>

      <section className="py-12 md:py-16 bg-therapy-warm-50/60 border-y border-therapy-warm-200/60">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-xl md:text-2xl font-serif text-therapy-warm-800 font-normal mb-4">
              {language === 'lt' ? 'Su kuo žmonės ateina į terapiją?' : 'What brings people to therapy?'}
            </h2>
            <p className="text-base md:text-lg text-therapy-warm-700 leading-[1.7] mb-7">
              {language === 'lt'
                ? 'Kartais žmogus gana aiškiai žino, kas jį atvedė į terapiją. Kartais sunkiau įvardyti, kas vyksta, nors jau kurį laiką jaučiasi, kad norėtųsi gyventi ar kurti santykius kitaip.'
                : 'Sometimes a person knows quite clearly what has brought them to therapy. At other times, it is harder to name what is happening, even though they have felt for some time that they would like to live or build relationships differently.'}
            </p>
            <ul className="border-t border-therapy-warm-200">
              {reflectionPoints.map((point) => (
                <li key={point} className="border-b border-therapy-warm-200 py-3.5 text-base md:text-lg text-therapy-warm-700 leading-relaxed">
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-base md:text-lg text-therapy-warm-700 leading-[1.7]">
              {language === 'lt'
                ? 'Į mane taip pat galite kreiptis išgyvendami netektį, gedėjimą, skyrybas, susidurdami su priklausomybėmis, seksualumo, kūno priėmimo ar savivertės sunkumais. Kartais noras pradėti psichoterapiją kyla ir tuomet, kai gyvenime, atrodytų, viskas klostosi neblogai, tačiau vis dažniau kyla klausimas, ar taip, kaip gyvenu, iš tiesų noriu gyventi.'
                : 'You may also come to me when experiencing loss, bereavement, separation, or difficulties with addictions, sexuality, accepting your body or your self-worth. Sometimes the wish to begin psychotherapy arises even when life, it would seem, is going fairly well, yet the question keeps returning: is this the way I truly want to live?'}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* How therapy works */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-[1.375rem] md:text-[1.625rem] font-serif text-therapy-warm-800 font-normal mb-6">
              {language === 'lt'
                ? 'Kaip vyksta individuali terapija?'
                : 'How does individual therapy work?'}
            </h2>
            <p className="text-base md:text-lg text-therapy-warm-700 leading-relaxed mb-8">
              {language === 'lt'
                ? 'Terapijoje nėra vienos iš anksto nustatytos schemos. Kiekvienas susitikimas formuojasi iš to, ką tuo metu atsinešate jūs ir kas atsiranda mūsų pokalbyje. Pradedame nuo to, kas šiuo metu jums svarbu, o toliau palaipsniui tyrinėjame jausmus, santykius, pasikartojančias situacijas ir tai, kaip esate pratę su jomis būti.'
                : 'There is no single predetermined formula for therapy. Each session develops from what you bring with you at that moment and from what emerges in our conversation. We begin with what feels important to you now, and gradually explore emotions, relationships, recurring situations, and the ways you have learned to respond to them.'}
            </p>
          </FadeIn>

          <div className="space-y-8">
            {[
              {
                title: language === 'lt' ? 'Pirmasis susitikimas' : 'The first meeting',
                body: language === 'lt'
                  ? [
                      'Susipažįstame ir kalbamės apie tai, kas jus atvedė į terapiją. Bandome suprasti, kas šiuo metu svarbiausia, kas kelia sunkumų ir ko tikitės iš mūsų darbo.',
                      'Jeigu nežinote, nuo ko pradėti, tai nėra problema. Pakanka ateiti su tuo, kas šiuo metu kelia nerimą, skausmą, sumaištį ar tiesiog norą geriau save suprasti.',
                    ]
                  : [
                      'We get to know one another and talk about what has brought you to therapy. We begin to understand what feels most important at the moment, what is causing difficulty, and what you hope for from our work together.',
                      'If you are not sure where to begin, that is not a problem. It is enough to come with whatever currently feels troubling, painful, confusing, or simply with a wish to understand yourself better.',
                    ],
              },
              {
                title: language === 'lt' ? 'Tyrinėjame tai, kas kartojasi' : 'Exploring what keeps repeating',
                body: language === 'lt'
                  ? [
                      'Terapijoje dėmesį kreipiame ne tik į tai, apie ką kalbate, bet ir į tai, kaip patiriate save, santykius ir kitus žmones. Pamažu gali išryškėti pasikartojantys būdai gintis, trauktis, prisitaikyti, ieškoti artumo ar jo vengti.',
                    ]
                  : [
                      'In therapy, we pay attention not only to what you talk about, but also to how you experience yourself, your relationships and other people. Gradually, recurring ways of protecting yourself, withdrawing, adapting, seeking closeness or avoiding it may become clearer.',
                    ],
              },
              {
                title: language === 'lt' ? 'Atsiranda daugiau pasirinkimo' : 'More room for choice',
                body: language === 'lt'
                  ? [
                      'Kai tai, kas anksčiau vyko beveik automatiškai, tampa aiškiau matoma ir išgyvenama, atsiranda daugiau galimybių rinktis.',
                      'Ne todėl, kad terapija pateikia vieną teisingą atsakymą, o todėl, kad geriau pažįstate save, savo poreikius, ribas ir tai, kaip kuriate savo gyvenimą bei santykius.',
                    ]
                  : [
                      'When patterns that previously happened almost automatically become more visible and can be experienced more consciously, there is more room for choice.',
                      'Not because therapy provides one correct answer, but because you come to know yourself, your needs, your boundaries, and the ways you shape your life and relationships more clearly.',
                    ],
              },
              {
                title: language === 'lt' ? 'Terapijos pabaiga' : 'Ending therapy',
                body: language === 'lt'
                  ? [
                      'Apie terapijos pabaigą kalbamės iš anksto. Kartu žiūrime, kas per laiką pasikeitė, ką pavyko geriau suprasti ir kas dar lieka svarbu.',
                      'Užbaigimas irgi yra terapinio proceso dalis. Jis gali atnešti palengvėjimo, liūdesio, dėkingumo ar kitų jausmų, todėl svarbu palikti vietos ir pačiam atsisveikinimui su terapiniu santykiu.',
                    ]
                  : [
                      'We talk about ending therapy in advance. Together, we look at what has changed over time, what has become clearer, and what still feels important.',
                      'Ending is also part of the therapeutic process. It can bring relief, sadness, gratitude or other feelings, so it is important to leave space for saying goodbye to the therapeutic relationship itself.',
                    ],
              },
            ].map((step, i) => (
              <FadeIn key={i} delay={0.1 * (i + 1)}>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-therapy-sage-100 border border-therapy-sage-200 flex items-center justify-center mt-0.5">
                    <span className="text-therapy-sage-700 text-sm font-medium">{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-serif text-therapy-warm-800 font-normal mb-2">{step.title}</h3>
                    <div className="space-y-3">
                      {step.body.map((para, j) => (
                        <p key={j} className="text-sm md:text-base text-therapy-warm-700 leading-relaxed">{para}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Practical information */}
      <section className="py-12 md:py-16 bg-therapy-warm-50/60 border-y border-therapy-warm-200/60">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-[1.375rem] md:text-[1.625rem] font-serif text-therapy-warm-800 font-normal mb-6">
              {language === 'lt' ? 'Praktinė informacija' : 'Practical information'}
            </h2>
            <ul className="space-y-3">
              {(language === 'lt'
                ? [
                    'Paprastai susitinkame kartą per savaitę.',
                    'Individuali sesija trunka 50 minučių.',
                    'Konsultuoju gyvai Vilniuje ir nuotoliu, lietuvių, anglų ir rusų kalbomis.',
                    'Terapijos trukmės iš anksto nenustatome. Ją aptariame eigoje, atsižvelgdami į jūsų situaciją, poreikius ir tai, kaip vystosi terapinis procesas.',
                    'Tai, kuo dalijatės terapijoje, yra konfidencialu.',
                  ]
                : [
                    'We usually meet once a week.',
                    'Individual sessions last 50 minutes.',
                    'I offer sessions in person in Vilnius and online, in Lithuanian, English and Russian.',
                    'The length of therapy is not determined in advance. We discuss it as the work develops, taking into account your situation, your needs and the therapeutic process.',
                    'What you share in therapy is confidential.',
                  ]
              ).map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm md:text-base text-therapy-warm-700 leading-relaxed">
                  <span className="mt-[7px] w-1 h-1 rounded-full bg-therapy-sage-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-[1.375rem] md:text-[1.625rem] font-serif text-therapy-warm-800 font-normal mb-6">
              {language === 'lt' ? 'Dažniausiai užduodami klausimai' : 'Frequently asked questions'}
            </h2>
            <div className="border-t border-therapy-warm-200">
              {faqItems.map((item, index) => {
                const isOpen = openFaq === index;
                const answerId = `individual-faq-answer-${index}`;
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
      <section className="py-12 md:py-16 bg-therapy-warm-50/60 border-t border-therapy-warm-200/60">
        <div className="max-w-4xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-lg md:text-xl font-serif text-therapy-warm-700 font-normal mb-6">
              {language === 'lt' ? 'Tekstai apie terapiją ir žmogaus patirtį' : 'Writing about therapy and human experience'}
            </h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-5">
            {articles.map((article, i) => (
              <FadeIn key={article.slug} delay={i * 0.08}>
                <ArticleCard article={article} language={language} compact />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={language === 'lt' ? 'Jaučiate, kad terapija galėtų padėti?' : 'Feel therapy could help?'}
        buttonText={t.contact.cta}
        to="/kontaktai?service=individual"
      />
    </div>
  );
}
