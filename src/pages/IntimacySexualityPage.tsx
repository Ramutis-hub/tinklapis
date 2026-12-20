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
        'Apie seksualumą kartais sunku kalbėtis net su žmogumi, su kuriuo dalijamės gyvenimu ir lova. Galime gana atvirai kalbėti apie vaikus, darbą, pinigus, ateities planus, tačiau gerokai sunkiau pasakyti, ko ilgimės būdami dviese, kas mums malonu, ko nenorime ar ko gėdijamės.',
        'Man įdomu, kaip mes išmokstame būti arti kito žmogaus. Kaip priimame savo kūną, savo norus, kaip išgyvename kito žmogaus susidomėjimą mumis ir kas su mumis nutinka, kai mūsų norai nesutampa.',
        'Seksualumas gali būti susijęs su malonumu, smalsumu, žaismingumu ir galimybe patirti artumą. Kartu tai sritis, kurioje galime jaustis itin pažeidžiami.',
      ]
    : [
        'Sexuality can be difficult to talk about, even with the person with whom we share our life and our bed. We may speak quite openly about children, work, money and plans for the future, yet find it far harder to say what we long for when we are together as a couple, what gives us pleasure, what we do not want, or what we feel ashamed of.',
        'I am interested in how we learn to be close to another person. How we accept our body and our desires, how we experience another person’s interest in us, and what happens within us when our desires do not meet.',
        'Sexuality can be connected with pleasure, curiosity, playfulness and the possibility of experiencing closeness. At the same time, it is an area in which we can feel deeply vulnerable.',
      ];

  const withdrawing = lt
    ? [
        'Vienas ilgisi prisilietimų, iniciatyvos, nori jaustis geidžiamas. Kitas pastebi, kad vis dažniau vengia fizinio artumo, nes net paprastas apkabinimas gali būti suprastas kaip kvietimas mylėtis.',
        'Ilgainiui vienas gali pasijusti nepageidaujamas, o kitas vis dažniau jausti spaudimą. Kartais pora nustoja net apsikabinti, nors abu ilgisi švelnumo.',
        'Dirbdamas su poromis domiuosi, ką kiekvienam iš jų reiškia seksualinis artumas. Ką išgyvena žmogus, kuris jau kurį laiką nesulaukia partnerio iniciatyvos? O kaip jaučiasi tas, kuris vis dažniau sutinka mylėtis bijodamas nuvilti, įskaudinti ar prarasti kitą?',
        'Kartais žmogui sunku pasakyti „nenoriu“, nes jis mato, kaip skaudžiai tai išgyvena partneris. Kitam darosi vis sunkiau parodyti savo norą, nes kiekvienas atsisakymas primena ankstesnes atstūmimo patirtis.',
        'Terapijoje galime kartu pažvelgti į tai, kas vyksta tarp jūsų tokiomis akimirkomis ir apie ką iki šiol buvo sunku pasikalbėti.',
      ]
    : [
        'One partner longs for touch and initiative, and wants to feel desired. The other notices that they increasingly avoid physical closeness, because even a simple embrace may be taken as an invitation to make love.',
        'Over time, one partner may come to feel unwanted, while the other feels under growing pressure. Sometimes a couple even stops embracing, although both of them long for tenderness.',
        'In my work with couples, I am interested in what sexual closeness means to each of them. What does the person experience who has not received their partner’s initiative for some time? And how does the other feel, who increasingly agrees to make love while fearing to disappoint, to hurt, or to lose the other?',
        'Sometimes it is difficult for a person to say “I don’t want to”, because they see how painfully their partner experiences it. For the other, it becomes increasingly hard to show their desire, as every refusal recalls earlier experiences of rejection.',
        'In therapy, we can look together at what happens between you in such moments, and at what has until now been difficult to talk about.',
      ];

  const individualSexuality = lt
    ? [
        'Kartais žmogus ilgai gyvena su klausimais, kurių nėra uždavęs niekam. Ar su manimi viskas gerai? Kodėl man sunku atsipalaiduoti būnant su kitu žmogumi? Kodėl ilgiuosi artumo, tačiau jam atsiradus norisi atsitraukti? Ar galiu mylėti žmogų ir nejausti jam seksualinio potraukio?',
        'Mūsų santykis su seksualumu formuojasi ir šeimoje, kurioje augome. Kaip joje buvo kalbama apie kūną, nuogumą, malonumą, moteriškumą ar vyriškumą? Kas buvo leidžiama, kas smerkiama, o apie ką apskritai nebuvo galima kalbėti?',
        'Man įdomu, kaip šiandien išgyvenate savo kūną ir seksualumą, kiek laisvės jaučiate išsakydami savo norus, atpažindami ribas ir susitikdami su kito žmogaus norais.',
        'Į individualią terapiją galite kreiptis ir tuomet, kai gyvenate poroje, tačiau apie kai kuriuos savo išgyvenimus pirmiausia norėtumėte pasikalbėti vieni.',
      ]
    : [
        'Sometimes a person lives for years with questions they have never asked anyone. Is everything all right with me? Why do I find it difficult to relax when I am with another person? Why do I long for closeness, yet once it appears, I want to pull away? Can I love a person and not feel sexual desire for them?',
        'Our relationship with sexuality also takes shape in the family we grew up in. How was the body, nudity, pleasure, womanhood or manhood spoken about there? What was allowed, what was disapproved of, and what could not be spoken about at all?',
        'I am interested in how you experience your body and your sexuality today, how much freedom you feel in expressing your desires, recognising your boundaries and meeting the desires of another person.',
        'You may also come to individual therapy when you live as a couple, yet would prefer to speak about some of your experiences on your own first.',
      ];

  const talkAboutItems = lt
    ? [
        'Skirtingus partnerių seksualinius poreikius.',
        'Sumažėjusį ar išnykusį seksualinį potraukį.',
        'Fizinio artumo, prisilietimų ir švelnumo stoką.',
        'Gėdą, kaltę ir nerimą seksualiniuose santykiuose.',
        'Santykį su savo kūnu ir patrauklumu.',
        'Sunkumus išsakant norus, fantazijas ir ribas.',
        'Seksualinę tapatybę ir orientaciją.',
        'Pavydą, ištikimybę ir neištikimybę.',
        'Ankstesnes seksualines patirtis ir jų įtaką dabartiniams santykiams.',
        'Artumą po išdavystės, ligos, gimdymo ar kitų gyvenimo pokyčių.',
      ]
    : [
        'Differences in partners’ sexual needs.',
        'A diminished or absent sexual desire.',
        'A lack of physical closeness, touch and tenderness.',
        'Shame, guilt and anxiety in sexual relationships.',
        'One’s relationship with one’s body and attractiveness.',
        'Difficulty expressing desires, fantasies and boundaries.',
        'Sexual identity and orientation.',
        'Jealousy, fidelity and infidelity.',
        'Earlier sexual experiences and their influence on present relationships.',
        'Closeness after betrayal, illness, childbirth or other life changes.',
      ];

  const howWeTalk = lt
    ? [
        'Suprantu, kad apie kai kuriuos savo išgyvenimus gali būti nedrąsu kalbėti ir su psichoterapeutu. Galbūt svarstysite, ką apie jus pagalvosiu, kaip sureaguosiu išgirdęs tai, kuo iki šiol su niekuo nesidalijote.',
        'Jeigu taip nutiktų, galėtume pasikalbėti ir apie tai.',
        'Man svarbu, kad mano kabinete galėtumėte patys pasirinkti, apie ką, kada ir kiek norite kalbėti. Galite abejoti, ieškoti žodžių, persigalvoti ar nuspręsti, kad šiandien apie kažką kalbėti dar nenorite.',
        'Apie artumą ir seksualumą galime kalbėtis tiek individualios, tiek porų terapijos susitikimuose.',
      ]
    : [
        'I understand that it may feel difficult to speak about some of your experiences even with a psychotherapist. You may wonder what I will think of you, or how I will react upon hearing something you have not yet shared with anyone.',
        'If that happens, we can also talk about this.',
        'It matters to me that in my consulting room you can choose for yourself what, when and how much you wish to speak about. You may doubt yourself, search for words, change your mind, or decide that today you would rather not speak about something.',
        'Intimacy and sexuality can be spoken about both in individual therapy and in couples therapy meetings.',
      ];

  return (
    <div className="bg-white">
      <div className="max-w-[780px] mx-auto px-5 md:px-6 pt-16 md:pt-24 pb-10 md:pb-14">
        <FadeIn>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif text-therapy-warm-800 font-normal leading-tight mb-8">
            {lt ? 'Artumas ir seksualumas' : 'Intimacy and sexuality'}
          </h1>
          <div className="space-y-5 text-[17px] md:text-lg text-therapy-warm-700 leading-[1.7]">
            {intro.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </FadeIn>
      </div>

      <div className="max-w-[780px] mx-auto px-5 md:px-6">
        <section className="pt-11 md:pt-[52px]">
          <FadeIn>
            <h2 className="text-[1.375rem] md:text-[1.625rem] font-serif text-therapy-warm-800 font-normal mb-5 md:mb-6">
              {lt ? 'Kai vienas nori, o kitas atsitraukia' : 'When one desires and the other withdraws'}
            </h2>
            <div className="space-y-5 text-[17px] md:text-lg text-therapy-warm-700 leading-[1.7]">
              {withdrawing.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </FadeIn>
        </section>

        <section className="pt-11 md:pt-[52px]">
          <FadeIn>
            <h2 className="text-[1.375rem] md:text-[1.625rem] font-serif text-therapy-warm-800 font-normal mb-5 md:mb-6">
              {lt ? 'Apie seksualumą individualioje terapijoje' : 'Sexuality in individual therapy'}
            </h2>
            <div className="space-y-5 text-[17px] md:text-lg text-therapy-warm-700 leading-[1.7]">
              {individualSexuality.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </FadeIn>
        </section>

        <section className="pt-11 md:pt-[52px]">
          <FadeIn>
            <h2 className="text-[1.375rem] md:text-[1.625rem] font-serif text-therapy-warm-800 font-normal mb-5 md:mb-6">
              {lt ? 'Apie ką galime kalbėtis?' : 'What can we talk about?'}
            </h2>
            <ul className="space-y-2.5 text-[17px] md:text-lg text-therapy-warm-700 leading-[1.7]">
              {talkAboutItems.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-[10px] w-1 h-1 rounded-full bg-therapy-warm-300 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </section>

        <section className="pt-11 md:pt-[52px] pb-6 md:pb-10">
          <FadeIn>
            <h2 className="text-[1.375rem] md:text-[1.625rem] font-serif text-therapy-warm-800 font-normal mb-5 md:mb-6">
              {lt ? 'Kaip apie tai kalbėsimės?' : 'How will we talk about it?'}
            </h2>
            <div className="space-y-5 text-[17px] md:text-lg text-therapy-warm-700 leading-[1.7]">
              {howWeTalk.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </FadeIn>
        </section>

        <FadeIn>
          <div className="flex flex-col sm:flex-row gap-4 pb-12 md:pb-16">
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
