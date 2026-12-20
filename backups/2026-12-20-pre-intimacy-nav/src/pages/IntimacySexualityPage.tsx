import React from 'react';
import { Link } from 'react-router-dom';
import { FadeIn } from '../components/ui/animations';
import { CTASection } from '../components/shared/CTASection';
import { ArticleCard } from '../components/shared/ArticleCard';
import { getArticlesForSexualityPage } from '../content';
import { useLanguage } from '../hooks/useLanguage';
import { useTranslations } from '../translations';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function IntimacySexualityPage() {
  const { language } = useLanguage();
  const t = useTranslations(language);
  useDocumentMeta('sexuality', language);
  const articles = getArticlesForSexualityPage();

  const lt = language === 'lt';

  const intro = lt
    ? [
        'Apie seksualumą kartais sunku kalbėtis net su žmogumi, kuriam pasitikime. Tai sritis, kurioje dažnai susipina troškimas, gėda, atstūmimo baimė ir noras būti priimtam. Todėl terapijoje apie seksualumą kalbame ne „per jėgą“, o tuomet, kai tam atsiranda vietos ir saugumas.',
        'Dirbdamas su žmonėmis ir poromis pastebiu, kad seksualumo tema dažnai atsiverčia ne atskirai nuo kitų santykio klausimų, o kartu su jais. Kaip pora išgyvena artumą ir atstumą, kaip kiekvienas jaučiasi su savo kūnu, ar žmogus gali išsakyti savo norus ir bijo jų atmestumo – visa tai susiję su seksualiniu gyvenimu.',
        'Seksualumas man įdomus ir kaip būdas pažinti žmogų: kaip jis patiria save, kaip išmoko priimti savo kūną ir norus, kaip klausia savęs, ar gali būti mylimas toks, koks yra. Šie klausimai gali atsiverti ir individualioje terapijoje, ir poros darbe.',
      ]
    : [
        'Sexuality can be difficult to talk about, even with a person we trust. It is an area where desire, shame, the fear of rejection and the wish to be accepted often meet. In therapy, we therefore do not speak about sexuality “by force”, but when a place of safety for it has opened up.',
        'In my work with individuals and couples, I notice that the theme of sexuality rarely stands apart from other questions of the relationship; it usually appears together with them. How the couple experiences closeness and distance, how each person feels about their body, whether a person can express their desires and how they fear they will be met – all of this is connected to our sexual lives.',
        'Sexuality also interests me as a way of coming to know a person: how they experience themselves, how they learn to accept their body and desires, how they ask whether they can be loved as they are. These questions can open up in individual therapy as well as in work with couples.',
      ];

  const differingDesire = lt
    ? [
        'Viena dažniausių priežasčių, dėl kurių poros kreipiasi dėl seksualumo, yra skirtingas partnerių noras. Vienam artumas svarbesnis dažniau, kitam rečiau, ir laikui bėgant tai gali tapti ne aptarimo tema, o tylos, atstūmimo ar kaltės šaltiniu.',
        'Tokioje situacijoje porų terapijoje nesiūlome „sprendimo“, kuris išspręstų viską. Vietoj to stengiamės suprasti, ką kiekvienas partneris išgyvena artėdamas ar atsitraukdamas, kokie jausmai slypi už atmetimo ar reikalavimo, ko kiekvienam iš jų trūksta santykyje.',
        'Kartais paaiškėja, kad seksualinio artumo klausimas glaudžiai susijęs su kitais santykio dalykais: pasitikėjimu, emociniu saugumu, nesutarimais dėl vaidmenų ar neišsakytais įžeidimais. Tuomet apie seksualumą kalbamės kaip apie vieną iš poros santykio dalių, o ne atskirą „problemą“.',
      ]
    : [
        'One of the most common reasons couples come to talk about sexuality is a difference in desire. Closeness may matter more often to one partner and less often to the other, and over time this can become not a subject for conversation, but a source of silence, rejection or guilt.',
        'In such a situation, couples therapy does not offer a “solution” that would settle everything. Instead, we try to understand what each partner experiences when drawing near or pulling away, what feelings lie beneath rejection or demanding, and what each of them is missing in the relationship.',
        'It sometimes becomes clear that the question of sexual intimacy is closely tied to other parts of the relationship: trust, emotional safety, disagreements about roles or unspoken hurts. We then speak about sexuality as one part of the couple’s relationship, not as a separate “problem”.',
      ];

  const individualSexuality = lt
    ? [
        'Apie seksualumą galima kalbėti ir individualioje terapijoje – nebūtinai su partneriu. Tai gali būti santykis su savo kūnu, gėda ar kaltė, ankstesnės patirtys, kurios paliečia intymų gyvenimą, arba klausimas, kaip iš viso išgyvenu artumą ir atstumą.',
        'Kartais žmogus ateina ne su konkrečia „seksualine problema“, o su neapibrėžtu jausmu, kad kažkas intymiame gyvenime vyksta ne taip: trūksta noro, bijoma artumo, sunku būti matomam. Tokioje terapijoje tyrinėjame šios patirties kontekstą ir tai, ką ji žmogui reiškia.',
        'Individuali terapija gali būti ir pirmasis žingsnis, kai apie seksualumą kalbėti su partneriu kol kas sudėtinga. Čia galima lėčiau ir saugiau susiformuoti santykį su savo patirtimi, o vėliau – spręsti, ko jums norėtųsi santykyje su kitu žmogumi.',
      ]
    : [
        'Sexuality can also be spoken about in individual therapy – it does not have to involve a partner. This may concern one’s relationship with one’s body, shame or guilt, earlier experiences that touch one’s intimate life, or the question of how one experiences closeness and distance at all.',
        'Sometimes a person comes not with a specific “sexual problem”, but with an undefined sense that something in their intimate life is not as it should be: desire is lacking, closeness is frightening, or it feels difficult to be seen. In such therapy, we explore the context of this experience and what it means for the person.',
        'Individual therapy can also be a first step when speaking about sexuality with a partner still feels too difficult. Here, you can more slowly and more safely form a relationship with your own experience, and later decide what you would like in a relationship with another person.',
      ];

  const talkAboutItems = lt
    ? [
        'Skirtingą partnerių seksualinį norą',
        'Sumažėjusį ar pasikeitusį potraukį',
        'Fizinio artumo ir švelnumo stoką',
        'Gėdą, kaltę ar nerimą',
        'Santykį su savo kūnu',
        'Sunkumus išsakant norus ir ribas',
        'Atstūmimo baimę ir seksualinį nepasitikėjimą savimi',
        'Fantazijas, pavydą, ištikimybę ir neištikimybę',
        'Ankstesnių patirčių įtaką intymiam gyvenimui',
      ]
    : [
        'Differences in partners’ sexual desire',
        'A decrease or change in attraction',
        'A lack of physical closeness and tenderness',
        'Shame, guilt or anxiety',
        'One’s relationship with one’s body',
        'Difficulty expressing desires and boundaries',
        'The fear of rejection and sexual self-doubt',
        'Fantasies, jealousy, fidelity and infidelity',
        'The influence of earlier experiences on one’s intimate life',
      ];

  return (
    <div className="bg-white">
      <div className="max-w-3xl mx-auto px-6 pt-16 md:pt-24 pb-10 md:pb-14">
        <FadeIn>
          <span className="text-xs tracking-[0.15em] uppercase text-therapy-sage-600 font-medium mb-4 block">
            {lt ? 'Artumas ir seksualumas' : 'Intimacy & sexuality'}
          </span>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif text-therapy-warm-800 font-normal leading-tight mb-8">
            {t.services.sexuality.title}
          </h1>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div className="space-y-4">
            {intro.map((para, i) => (
              <p key={i} className="text-base md:text-lg text-therapy-warm-700 leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* When partners' desires differ */}
      <section className="py-12 md:py-16 bg-therapy-warm-50/60 border-y border-therapy-warm-200/60">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-xl md:text-2xl font-serif text-therapy-warm-800 font-normal mb-6">
              {lt ? 'Kai partnerių norai skiriasi' : 'When partners’ desires differ'}
            </h2>
            <div className="space-y-4">
              {differingDesire.map((para, i) => (
                <p key={i} className="text-base md:text-lg text-therapy-warm-700 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Sexuality in individual therapy */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-xl md:text-2xl font-serif text-therapy-warm-800 font-normal mb-6">
              {lt ? 'Seksualumas individualioje terapijoje' : 'Sexuality in individual therapy'}
            </h2>
            <div className="space-y-4">
              {individualSexuality.map((para, i) => (
                <p key={i} className="text-base md:text-lg text-therapy-warm-700 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* What can we talk about */}
      <section className="py-12 md:py-16 bg-therapy-warm-50/60 border-y border-therapy-warm-200/60">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-xl md:text-2xl font-serif text-therapy-warm-800 font-normal mb-6">
              {lt ? 'Apie ką galime kalbėtis?' : 'What can we talk about?'}
            </h2>
            <ul className="space-y-3">
              {talkAboutItems.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm md:text-base text-therapy-warm-700">
                  <span className="mt-[7px] w-1 h-1 rounded-full bg-therapy-sage-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-base md:text-lg text-therapy-warm-700 leading-[1.7]">
              {lt
                ? 'Man svarbu, kad apie seksualumą galėtumėte kalbėti savo tempu, nebijodami būti atstumtu ar įvertintam. Apie tai, ką ir kaip norėtumėte tyrinėti, visada sprendžiame kartu.'
                : 'It matters to me that you can speak about sexuality at your own pace, without fearing rejection or judgement. What and how we explore is always something we decide together.'}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                to="/individuali-terapija"
                className="inline-flex items-center justify-center border border-therapy-sage-500 text-therapy-sage-700 px-6 py-3 hover:bg-therapy-sage-50 transition-all duration-300 font-medium rounded-sm text-sm tracking-wide"
              >
                {lt ? 'Individuali psichoterapija' : 'Individual psychotherapy'} <span aria-hidden="true" className="ml-1">→</span>
              </Link>
              <Link
                to="/poru-terapija"
                className="inline-flex items-center justify-center border border-therapy-sage-500 text-therapy-sage-700 px-6 py-3 hover:bg-therapy-sage-50 transition-all duration-300 font-medium rounded-sm text-sm tracking-wide"
              >
                {lt ? 'Porų terapija' : 'Couples therapy'} <span aria-hidden="true" className="ml-1">→</span>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Related articles */}
      <section className="py-12 md:py-16 bg-therapy-warm-50/60 border-t border-therapy-warm-200/60">
        <div className="max-w-4xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-lg md:text-xl font-serif text-therapy-warm-700 font-normal mb-6">
              {lt ? 'Susiję tekstai' : 'Related writing'}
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
        title={lt ? 'Norite pasikalbėti apie artumą ar seksualumą?' : 'Want to talk about intimacy or sexuality?'}
        buttonText={t.contact.cta}
      />
    </div>
  );
}
