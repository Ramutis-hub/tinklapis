import type { Article } from './types';

// EN fields intentionally repeat the Lithuanian original — no invented translations.
const newArticles: Article[] = [
  {
    slug: 'kokia-kaina-vaikai-moka-uz-tevu-tyla',
    slugEn: 'what-price-do-children-pay-for-silence',
    title: {
      lt: 'Kokią kainą vaikai moka už tėvų tylą?',
      en: 'What price do children pay for their parents’ silence?',
    },
    category: 'Santykiai',
    excerpt: {
      lt: 'Ką vaikas pastebi, kai šeimoje apie kai kuriuos dalykus nutylima? Kaip jam augti, jei tėvai kartu lieka dėl jo?',
      en: 'What does a child notice when some things are left unsaid in the family? How can they grow up if their parents stay together for their sake?',
    },
    epigraph: {
      quote: {
        lt: 'Istorija apie prisiminimus, kurie mus persekioja, ir tiesą, kuri mus išlaisvina.',
        en: 'A story about the memories that haunt us, and the truth that sets us free.',
      },
      source: {
        lt: 'Iš filmo „Potvynių princas“ (1991) plakato, vertimas iš anglų kalbos',
        en: 'From the poster for the film “The Prince of Tides” (1991)',
      },
    },
    content: [
      {
        lt: 'Kiekviena šeima turi savo istoriją, tačiau ne apie visus jos įvykius galima laisvai kalbėti. Kartais nuo vaiko slepiama jo biologinio tėvo tapatybė, nutylima neištikimybė, nekalbama apie nusižudžiusį senelį, šeimos nario įvykdytą nusikaltimą ar moterį, kuri vertėsi prostitucija. Vienos istorijos slepiamos iš gėdos, kitos iš baimės įskaudinti artimuosius, prarasti jų meilę ar sugriauti šeimos reputaciją.',
        en: 'Every family has its own story, yet not everything in it can be spoken about freely. Sometimes a child is kept from knowing the identity of their biological father, an affair is passed over in silence, nothing is said about a grandfather who took his own life, a crime committed by a family member, or a woman who worked in prostitution. Some stories are hidden out of shame, others out of fear of hurting those close to us, losing their love, or ruining the family’s reputation.',
      },
      {
        lt: 'Prancūzų psichoanalitikė Françoise Dolto daug dėmesio skyrė vaiko santykiui su tiesa. Jos požiūriu, vaikas nuo pat gimimo yra subjektas, turintis savo patyrimą ir teisę į savo istoriją. Jis gali nežinoti, kas įvyko šeimoje, tačiau pastebi, kaip pasikeičia suaugusiųjų veidai ištarus tam tikro žmogaus vardą, kaip nutyla pokalbis jam įėjęs į kambarį, kaip mama atsitraukia nuo tėčio. Vaikas jaučia, kad kažkas vyksta, tačiau neturi žodžių tam suprasti. O jeigu suaugusieji neigia tai, ką jis patiria, ilgainiui jam gali tapti sunku pasitikėti savo paties jausmais ir suvokimu.',
        en: 'The French psychoanalyst Françoise Dolto devoted a great deal of attention to the child’s relationship with the truth. In her view, the child is a subject from birth, with their own experience and a right to their own story. They may not know what happened in the family, yet they notice how the adults’ faces change when a certain name is spoken, how conversation falls silent when they enter the room, how mother draws away from father. The child senses that something is going on, but has no words to make sense of it. And if the adults deny what the child is experiencing, then over time it can become difficult for them to trust their own feelings and perceptions.',
      },
      {
        lt: 'Savo knygoje „Tout est langage“ („Viskas yra kalba“) Dolto kalba apie tai, kaip vaikas savo kūnu ir elgesiu gali išreikšti tai, ko negali įvardyti žodžiais.',
        en: 'In her book “Tout est langage” (“Everything is language”), Dolto speaks about how a child can express, through their body and behaviour, what they cannot yet put into words.',
      },
      {
        href: 'https://www.freud-lacan.com/documents-ged/note-sur-lenfant/',
        text: {
          lt: 'Jacques’as Lacanas tekste „Note sur l’enfant“ rašė, kad vaiko simptomas gali reprezentuoti tėvų poros tiesą.',
          en: 'In his text “Note sur l’enfant”, Jacques Lacan wrote that a child’s symptom can represent the truth of the parents’ couple.',
        },
      },
      {
        lt: 'Porų terapijoje kartais girdžiu žodžius „Jeigu neturėtume vaikų, jau seniai būtume išsiskyrę.“ Žmonės nebenori artumo, nebesidomi vienas kitu, kartais net vengia likti dviese. Tačiau lieka kartu, nuoširdžiai tikėdami, kad taip apsaugo savo vaikus.',
        en: 'In couples therapy I sometimes hear the words, “If we didn’t have children, we would have divorced long ago.” The partners no longer want closeness, have lost interest in one another, sometimes even avoid being alone together. And yet they stay together, sincerely believing that this is how they protect their children.',
      },
      {
        lt: 'Man kyla klausimas, ką reiškia vaikui augti šeimoje, kurioje jo buvimas tapo pagrindine priežastimi, dėl kurios du žmonės neišsiskiria. Ar jis gali laisvai augti, atsiskirti nuo tėvų ir kurti savo gyvenimą, jeigu nujaučia, kad jam išėjęs jų santykiai gali subyrėti? Kiek atsakomybės už savo tėvų laimę jis prisiima, pats to nesuvokdamas?',
        en: 'I am left asking what it means for a child to grow up in a family where their very existence has become the main reason two people do not separate. Can they grow freely, separate from their parents and build their own life, if they sense that once they are gone the relationship may fall apart? How much responsibility for their parents’ happiness do they carry without even realising it?',
      },
      {
        lt: 'Tas vaikas ilgainiui tampa suaugusiu žmogumi. Galbūt jis taip ir nesužinojo, kas iš tiesų vyko jo šeimoje, tačiau išmoko atidžiai stebėti kitų nuotaikas, abejoti savo jausmais ir saugoti santykius net tuomet, kai juose pats kenčia. Jam gali būti sunku atpažinti savo norus, jis gali jausti kaltę rinkdamasis savo gyvenimą, bijoti nuvilti artimuosius. Galbūt jam sunku palikti santykius, kuriuose jis nelaimingas, nes vaikystėje išmoko, kad mylėti reiškia kentėti, o atsiskirti reiškia įskaudinti.',
        en: 'In time, that child becomes an adult. Perhaps they never learned what really went on in their family, but they did learn to watch other people’s moods carefully, to doubt their own feelings, and to guard relationships even when they are the one suffering inside them. They may find it hard to recognise their own wants; they may feel guilty when choosing their own life, afraid of disappointing those close to them. Perhaps they find it hard to leave a relationship in which they are unhappy, because in childhood they learned that to love is to suffer, and to separate is to cause pain.',
      },
      {
        lt: 'Kartais toks žmogus pats tampa tėvu ar motina ir, nuoširdžiai norėdamas apsaugoti savo vaikus, ima kartoti tai, nuo ko kadaise kentėjo pats. Taip šeimos istorija gali tęstis iš kartos į kartą, net jeigu apie ją niekada nebuvo kalbėta.',
        en: 'Sometimes such a person becomes a parent themselves and, sincerely wishing to protect their own children, begins to repeat the very things they once suffered from. In this way the family story can carry on from generation to generation, even if it was never spoken about.',
      },
      {
        lt: 'Šia tema man įsiminė Barbros Streisand filmas „Potvynių princas“ (1991). Jame jautriai atskleidžiama, kaip tos pačios šeimos vaikai skirtingai prisitaiko prie skaudžios šeimos istorijos, apie kurią jiems neleidžiama kalbėti. Jie užauga, kuria savo santykius, tačiau vaikystėje patirti išgyvenimai ir išmoktas tylėjimas vis dar veikia jų gyvenimą. Filme galima pamatyti, kiek žmogui kartais kainuoja pastangos išlikti ištikimam savo šeimai ir jos paslaptims.',
        en: 'One film on this theme that stayed with me is Barbra Streisand’s “The Prince of Tides” (1991). With great sensitivity it shows how children of the same family each adapt differently to a painful family history they are not allowed to talk about. They grow up and build their own relationships, yet what they lived through in childhood, and the silence they learned, still shapes their lives. The film shows what it can sometimes cost a person to remain faithful to their family and its secrets.',
      },
      {
        lt: 'Dolto pabrėžė tiesos sakymo vaikui reikšmę. Vaikui nereikia žinoti visų intymaus tėvų gyvenimo detalių, tačiau jis turi teisę pagal savo amžių ir brandą sužinoti tai, kas susiję su jo kilme, gyvenimu ir vieta šeimoje. Tiesa gali būti skausminga, tačiau ją įvardijus atsiranda galimybė klausti, pykti, liūdėti ir ilgainiui suprasti savo istoriją.',
        en: 'Dolto emphasised how much it matters to tell children the truth. A child does not need to know every detail of their parents’ intimate life, but they do have the right, in keeping with their age and maturity, to learn what concerns their origins, their life and their place in the family. The truth can be painful, yet once it is named there is room to ask questions, to be angry, to grieve, and in time to understand one’s own story.',
      },
      {
        lt: 'Porų terapijos tikslas nėra bet kokia kaina išsaugoti porą ar paskatinti ją išsiskirti. Man svarbu, kad du žmonės galėtų atviriau kalbėtis apie tai, ką iš tiesų jaučia vienas kitam, ko ilgisi, ko bijo ir ar vis dar nori būti kartu. Kad atsakomybė už jų santykius liktų jiems patiems.',
        en: 'The aim of couples therapy is neither to keep a couple together at any price nor to push them towards separation. What matters to me is that two people can speak more openly about what they truly feel for one another, what they long for, what they fear, and whether they still want to be together. So that responsibility for their relationship stays with them.',
      },
      {
        lt: 'Vaikas turi teisę mylėti abu savo tėvus, tačiau jam neturėtų tekti užduotis išsaugoti jų santykius. Jis turi teisę užaugti ir kurti savo gyvenimą, nesijausdamas kaltas dėl to, kokį gyvenimą pasirinko jo tėvai.',
        en: 'A child has the right to love both of their parents, but it should not fall to them to hold their parents’ relationship together. They have the right to grow up and build their own life without feeling guilty for the life their parents chose.',
      },
    ],
    relatedSlugs: ['kai-artumas-tampa-atrama', 'kai-rysys-gydo', 'ar-as-esu-suauges'],
    publishedAt: '2026-12-21',
  },
  {
    slug: 'kai-noredami-artumo-vienas-kita-atstumiame',
    slugEn: 'pushing-each-other-away-while-longing-for-closeness',
    title: {
      lt: 'Kai norėdami artumo vienas kitą atstumiame',
      en: 'When we push each other away while longing for closeness',
    },
    category: 'Porų terapija',
    excerpt: {
      lt: 'Vienas vis atkakliau mėgina prisibelsti, kitas vis labiau traukiasi. Ką kiekvienas iš jų girdi, kai partneris priekaištauja arba nutyla?',
      en: 'One partner tries ever harder to reach the other, while the other withdraws ever further. What does each of them hear when their partner complains, or falls silent?',
    },
    content: [
      {
        lt: 'Emociškai fokusuotos porų terapijos (EFT) mokymuose nagrinėjome vieną iš paradoksų, su kuriuo dažnai susiduriu dirbdamas su poromis.',
        en: 'In training in Emotionally Focused Therapy (EFT), we examined one of the paradoxes I often come across in my work with couples.',
      },
      {
        lt: 'Kuo labiau vienas partneris bijo prarasti ryšį, tuo atkakliau mėgina pasiekti kitą. Kuo daugiau jis reikalauja, kritikuoja ar priekaištauja, tuo labiau kitas linkęs atsitraukti. O kuo labiau kitas atsitraukia, tuo stipriau pirmasis jaučiasi atstumtas. Taip žmogus, kuris labai ilgisi artumo, savo elgesiu gali prisidėti prie to, ko labiausiai bijo – emocinio atitolimo.',
        en: 'The more one partner fears losing the connection, the harder they try to reach the other. The more they demand, criticise or reproach, the more the other tends to pull away. And the more the other pulls away, the more rejected the first one feels. In this way a person who deeply longs for closeness can, through their own behaviour, contribute to the very thing they fear most – emotional distance.',
      },
      {
        lt: '„Tau visiškai nerūpi, kaip aš jaučiuosi“, „Tu niekada neturi man laiko“, „Su tavimi neįmanoma pasikalbėti“.',
        en: '“You don’t care at all how I feel,” “You never have time for me,” “It’s impossible to talk to you.”',
      },
      {
        lt: 'Už šių žodžių gali slypėti skausmas, vienatvė, ilgesys ar baimė būti nemylimam. Tačiau partneris, girdėdamas priekaištus, gali jaustis nepakankamas, bijoti dar kartą nuvilti ir atsitraukti, mėgindamas išvengti konflikto. Taip abiejų pastangos apsisaugoti nuo skausmingų išgyvenimų palaiko jų tarpusavio atstumą.',
        en: 'Behind these words there may be pain, loneliness, longing, or a fear of being unloved. Yet the partner, hearing the reproaches, may feel inadequate, afraid of failing yet again, and pull away in an attempt to avoid conflict. In this way both partners’ efforts to protect themselves from painful feelings keep them at a distance from each other.',
      },
      {
        lt: 'Man, kaip terapeutui, svarbu, kad žmogus galėtų atpažinti ir išreikšti tai, ką išgyvena, įskaitant pyktį. Tačiau ne kiekvienas emocijų išraiškos būdas padeda kurti ryšį. Pasakyti „man tavęs labai trūksta, jaučiuosi vienišas šalia tavęs ir bijau, kad nebesu tau svarbus“ kartais yra daug sunkiau nei apkaltinti partnerį abejingumu.',
        en: 'For me as a therapist, it matters that a person can recognise and express what they are experiencing, anger included. But not every way of expressing emotion helps build connection. Saying “I miss you so much, I feel lonely next to you, and I am afraid I no longer matter to you” is sometimes far harder than accusing your partner of indifference.',
      },
      {
        lt: 'Porų terapijoje man visada įdomu stebėti, kaip keičiasi partnerių sąveika, kai jie pradeda geriau pažinti vienas kito emocinį pasaulį. Kai vienas išdrįsta kalbėti apie savo skausmą ir artumo poreikį, o kitas gali tai išgirsti, likti šalia ir emociškai atsiliepti. Tokiais momentais partneriai įgyja naują buvimo kartu patirtį, kuri pamažu gali keisti jų santykį ir už terapijos kabineto ribų.',
        en: 'In couples therapy I always find it fascinating to watch how the partners’ interaction changes as they come to know each other’s emotional world better. When one of them dares to speak about their pain and their need for closeness, and the other is able to hear it, stay present and respond emotionally. In such moments the partners gain a new experience of being together, one that can gradually change their relationship outside the therapy room as well.',
      },
    ],
    relatedSlugs: ['kai-santykiuose-baisu-likti-vienam', 'po-neistikimybes', 'kai-artumas-tampa-atrama'],
    publishedAt: '2026-12-21',
  },
  {
    slug: 'kai-santykiuose-baisu-likti-vienam',
    slugEn: 'afraid-to-be-alone-in-a-relationship',
    title: {
      lt: 'Kai santykiuose baisu likti vienam',
      en: 'When it feels terrifying to be alone in a relationship',
    },
    category: 'Santykiai',
    excerpt: {
      lt: 'Kartais net konfliktišką kontaktą lengviau pakelti nei tylą. Kas vyksta laukiant partnerio žinutės, kai niekuo kitu nepavyksta užsiimti?',
      en: 'Sometimes even a conflictual contact is easier to bear than silence. What happens while waiting for a partner’s message, when nothing else can hold your attention?',
    },
    content: [
      {
        lt: 'Kai kuriems žmonėms būti santykiuose sunku, tačiau būti vieniems dar sunkiau. Nepaisant pasikartojančių konfliktų ir nusivylimo partneriu, mintis apie gyvenimą be jo gali kelti stiprų nerimą.',
        en: 'For some people, being in a relationship is hard, but being alone is harder still. Despite recurring conflicts and disappointment with their partner, the thought of life without them can arouse intense anxiety.',
      },
      {
        lt: 'Net trumpas partnerio atsitraukimas kartais išgyvenamas kaip atstūmimas. Kyla poreikis nuolat palaikyti kontaktą, sulaukti meilės patvirtinimo, žinoti, ką kitas veikia ir kada sugrįš. Nerimas gali peraugti į pyktį, priekaištus ar mėginimą kontroliuoti.',
        en: 'Even a partner’s brief withdrawal is sometimes experienced as rejection. A need arises to maintain contact constantly, to receive proof of love, to know what the other is doing and when they will come back. The anxiety can grow into anger, reproaches or attempts to control.',
      },
      {
        lt: 'Kartais net konfliktiškas kontaktas yra lengviau pakeliamas nei jo nebuvimas.',
        en: 'Sometimes even a conflictual contact is easier to bear than its absence.',
      },
      {
        lt: 'Geštalto terapijoje kalbame apie susiliejimą (confluence), kai žmogui tampa sunku atskirti savo patirtį nuo kito žmogaus patirties. Partnerio nuotaika, norai ir elgesys ima stipriai lemti jo paties savijautą.',
        en: 'In Gestalt therapy we speak of confluence, when it becomes difficult for a person to distinguish their own experience from that of the other. The partner’s mood, desires and behaviour begin to strongly determine their own sense of wellbeing.',
      },
      {
        lt: 'Susiliejimas savaime nėra patologinis reiškinys. Jį patiriame įsimylėdami, išgyvendami artumą. Sunkumų atsiranda tuomet, kai tampa sunku toleruoti skirtumus ir atsiskyrimą.',
        en: 'Confluence is not pathological in itself. We experience it when we fall in love, when we live through closeness. Difficulties arise when it becomes hard to tolerate difference and separation.',
      },
      { type: 'h2', text: { lt: 'Kaip tai gali atrodyti terapijoje?', en: 'What might this look like in therapy?' } },
      {
        lt: 'Įsivaizduokime klientę, kuri terapijoje daug kalba apie partnerį. Apie tai, ką jis pasakė, kaip į ją pažiūrėjo, kodėl neatsakė į žinutę.',
        en: 'Let us imagine a client who talks a great deal in therapy about her partner. About what he said, how he looked at her, why he did not reply to her message.',
      },
      {
        lt: 'Pasakodama apie vakarą, praleistą laukiant partnerio žinutės, ji trumpam nutyla ir pažvelgia į mane.',
        en: 'As she describes an evening spent waiting for a message from her partner, she falls silent for a moment and looks at me.',
      },
      {
        lt: '– Jūs turbūt irgi galvojate, kad aš per daug iš jo reikalauju?',
        en: '– You probably think I demand too much from him as well?',
      },
      {
        lt: 'Pastebiu, kad man kyla noras ją nuraminti. Kartu man smalsu, kaip ji išgyveno tas kelias valandas būdama viena.',
        en: 'I notice an urge to reassure her. At the same time I am curious about how she lived through those few hours alone.',
      },
      {
        lt: '– Klausydamasis jūsų vis galvoju apie tą vakarą. Kaip jums buvo laukti?',
        en: '– As I listen to you, I keep thinking about that evening. What was it like for you, waiting?',
      },
      {
        lt: '– Nežinojau, kur save dėti. Negalėjau niekuo užsiimti.',
        en: '– I didn’t know where to put myself. I couldn’t settle to anything.',
      },
      {
        lt: 'Ji nutyla. Neskubu užduoti kito klausimo.',
        en: 'She falls silent. I am in no hurry to ask the next question.',
      },
      {
        lt: '– Man net namuose kažkaip nejauku, kai jo nėra, – kiek vėliau priduria ji.',
        en: '– Even at home I somehow feel uneasy when he’s not there, – she adds a little later.',
      },
      {
        lt: 'Šioje situacijoje man būtų svarbu pasilikti prie jos išgyvenimo. Taip pat domėtis, kas vyksta tarp mūsų, kai ji nesulaukia greito patvirtinimo iš manęs.',
        en: 'In this situation it would matter to me to stay with her experience. Also to be curious about what happens between us when she does not receive quick reassurance from me.',
      },
      {
        lt: 'Pamažu terapijoje gali išryškėti, kaip kartojasi tas pats santykių ciklas. Partneriui atsitraukus kyla nerimas ir baimė likti vienai. Ji vis atkakliau ieško kontakto su juo. Nesulaukusi atsako ima priekaištauti. Jis dar labiau atsitraukia, o ji jaučiasi dar nesaugiau.',
        en: 'Gradually, it may come to light in therapy how the same cycle repeats itself. The partner withdraws, and anxiety and the fear of being left alone arise. She seeks contact with him ever more insistently. Not receiving a response, she begins to reproach. He withdraws further, and she feels even less safe.',
      },
      {
        lt: 'Po konflikto partneriai susitaiko, nerimas kuriam laikui sumažėja. Tačiau atsiskyrimo sunkumai išlieka.',
        en: 'After the conflict, the partners make up, and the anxiety subsides for a while. But the difficulty with separation remains.',
      },
      {
        lt: 'Panaši dinamika gali formuotis ir terapiniame santykyje. Todėl man svarbu pastebėti ir savo reakcijas. Kada kyla noras klientą papildomai nuraminti, o kada pačiam norisi atsitraukti?',
        en: 'A similar dynamic can take shape in the therapeutic relationship as well. Which is why it matters that I notice my own reactions. When do I feel an urge to reassure the client further, and when do I myself want to withdraw?',
      },
      {
        lt: 'Geštalto terapijos lauko požiūriu šių sunkumų negalime aiškinti vien žmogaus asmenybės ypatumais. Nesaugumas gali būti susijęs ir su realiu partnerio emociniu neprieinamumu, nenuspėjamumu ar ankstesnėmis išdavystėmis.',
        en: 'From a field-theoretical perspective in Gestalt therapy, these difficulties cannot be explained solely by the traits of a person’s character. Insecurity may also be connected with the partner’s real emotional unavailability, unpredictability, or earlier betrayals.',
      },
      {
        lt: 'Terapijoje man rūpi ir tai, koks žmogaus gyvenimas už poros santykių ribų. Ar jis žino, ko pats nori? Ar geba kuo nors susidomėti, mėgautis, kai partnerio nėra šalia?',
        en: 'In therapy I also care about what a person’s life is like beyond the boundaries of the couple. Do they know what they themselves want? Are they able to take an interest in something, to enjoy it, when their partner is not there?',
      },
      {
        lt: 'Psichoterapijos tikslas nėra tapti nepriklausomam nuo kitų. Gebėjimas atsiremti į kitą žmogų yra svarbi mūsų gyvenimo dalis. Tačiau santykiuose reikia ir galimybės būti atskirai, išgyventi skirtumus, ilgėtis vienas kito neprarandant savo gyvenimo.',
        en: 'The aim of psychotherapy is not to become independent of others. The capacity to lean on another person is an important part of our lives. But a relationship also needs the possibility of being apart, of living through differences, of longing for one another without losing one’s own life.',
      },
      {
        lt: 'Pateikta terapinė situacija yra iliustracinė.',
        en: 'The therapeutic situation presented is illustrative.',
      },
    ],
    relatedSlugs: ['kai-noredami-artumo-vienas-kita-atstumiame', 'kai-rysys-gydo', 'kai-artumas-tampa-atrama'],
    publishedAt: '2026-12-21',
  },
  {
    slug: 'kunas-kuri-matome-ir-kunas-kuri-jauciame',
    slugEn: 'the-body-we-see-and-the-body-we-feel',
    title: {
      lt: 'Kūnas, kurį matome, ir kūnas, kurį jaučiame',
      en: 'The body we see and the body we feel',
    },
    category: 'Psichoterapija',
    excerpt: {
      lt: 'Galime daug papasakoti apie savo kūno išvaizdą. Kodėl kartais taip sunku atsakyti į klausimą „Ką dabar jauti?“',
      en: 'We can say a great deal about how our body looks. Why is it sometimes so hard to answer the question “What are you feeling right now?”',
    },
    content: [
      {
        lt: 'Šiuolaikinėje visuomenėje kūnas tapo nuolatinio dėmesio objektu. Tai galime pastebėti užsukę į sporto klubus, kuriuose žmonės stengiasi priartėti prie tam tikro susikurto idealo, formuojamo socialinių medijų, vaizduotės ir įsitikinimų. „Instagramo kūnas“ tapo toks patrauklus. Jo formos tolygiai pereina viena į kitą, nepalikdamos nė menkiausios vietos netobulumui. Kūnas tampa tarsi mados skalpeliu išraižyta skulptūra, kurioje vis mažiau vietos lieka gyvybei, o vis daugiau nepaliaujamam tos skulptūros taisymui.',
        en: 'In today’s society, the body has become an object of constant attention. We can notice this the moment we step into a gym, where people strive to come closer to a certain made-up ideal shaped by social media, imagination and beliefs. The “Instagram body” has become so appealing. Its forms flow smoothly into one another, leaving not the slightest room for imperfection. The body becomes a kind of sculpture carved by the scalpel of fashion, in which less and less space is left for life, and more and more for the ceaseless repair of that sculpture.',
      },
      {
        lt: 'Kalorijos, žingsniai, kardio treniruotės, didelio intensyvumo intervalinės treniruotės (HIIT) tampa sveikatos matavimo vienetais. Regis, toks dėmesys turėtų padėti mums geriau pažinti savo kūną, atidžiau į jį įsiklausyti. Tačiau paradoksalu, kad kūnas vis labiau tampa vartojimo visuomenės dalimi, objektu, kurį reikia nuolat tobulinti, prižiūrėti ir išlaikyti patrauklų. Jeigu jis sensta, skubame ieškoti botokso injekcijų, masažų, įvairių procedūrų. Stebime, ar pilvas vis dar pakankamai plokščias, ar sėdmenys išlaikė savo formas. Gink Dieve, kad tik neiškristume iš to patrauklumo intervalo, kurį patys sau nustatėme ar kurį mums nustatė visuomenė.',
        en: 'Calories, step counts, cardio, high-intensity interval training (HIIT) become units for measuring health. It would seem that all this attention should help us know our body better, to listen to it more carefully. Yet, paradoxically, the body increasingly becomes part of a society of consumption, an object to be constantly improved, maintained and kept attractive. When it ages, we rush to look for botox injections, massages, all manner of procedures. We monitor whether our stomach is still flat enough, whether our backside has kept its shape. Heaven forbid we should fall out of the band of attractiveness that we ourselves have set, or that society has set for us.',
      },
      {
        lt: 'Ir tai nebūtinai priklauso nuo amžiaus. Paauglys stengiasi būti gražus ir stiprus, dvidešimtmečiui kūnas tampa jaunystės, patrauklumo ir galios simboliu. Vėliau pastebime pirmąsias raukšles ir imame ieškoti būdų joms panaikinti. Tarsi mūsų santykis su kūnu būtų nuolatinės derybos su laiku, kuriose nenorime pripažinti jo tėkmės.',
        en: 'Nor does this depend on age. A teenager strives to be beautiful and strong; for a twenty-year-old the body becomes a symbol of youth, attractiveness and power. Later we notice the first wrinkles and begin looking for ways to erase them. As if our relationship with our body were a constant negotiation with time, in which we refuse to acknowledge its flow.',
      },
      {
        lt: 'Psichoterapijos kabinete tenka sutikti įvairaus amžiaus žmonių, nuo dvidešimtmečių iki gerokai vyresnių. Kartais atrodo, kad nemaža dalis mūsų norėtų paragauti to amžinos jaunystės eliksyro, kurio stiklinėje metams bėgant vis mažėja. Atrodytų, tiek daug dėmesio skirdami kūnui, turėtume puikiai pažinti šį nuostabų gamtos kūrinį. Deja, ne visada.',
        en: 'In a psychotherapy practice one meets people of all ages, from those in their twenties to those considerably older. At times it seems that many of us would like to taste that elixir of eternal youth, whose glass holds less and less as the years go by. You would think that with so much attention given to the body we would know this marvellous work of nature intimately. Alas, not always.',
      },
      {
        lt: 'Prasidėjus psichoterapijai žmonės dažnai ima pasakoti savo istorijas. Vieną po kitos, kartais beveik nesustodami. Jie pasakoja, kas nutiko, kodėl taip pasielgė, ką galvoja apie save ir kitus. Kartais puikiai supranta savo sunkumus, gali juos paaiškinti, tačiau kai pakviečiu atsigręžti į tai, kas vyksta jų kūne, susiduriame su visai kitokia patirtimi. Kartais trumpam sustabdau pasakojimą.',
        en: 'When psychotherapy begins, people often start telling their stories. One after another, sometimes almost without pausing. They tell what happened, why they acted as they did, what they think about themselves and others. Sometimes they understand their difficulties perfectly well and can explain them, yet when I invite them to turn to what is happening in their body, we meet with an entirely different kind of experience. Sometimes I stop the story for a moment.',
      },
      {
        lt: '– O kaip visa tai išgyveni kūniškai? Ką dabar jauti?',
        en: '– And how do you experience all of this bodily? What are you feeling right now?',
      },
      {
        lt: '– Blogai. Nemalonu. Nenoriu to jausti.',
        en: '– Bad. Unpleasant. I don’t want to feel it.',
      },
      {
        lt: 'Man tai įdomus paradoksas. Priešais save matau jauną, išoriškai sveiką žmogų, kuris gali daug papasakoti apie savo kūno išvaizdą, tačiau sunkiai atpažįsta, kas vyksta jo viduje. Galbūt mes taip išmokome ignoruoti savo kūniškus signalus, kad juos pastebime tik tuomet, kai jie jau veržiasi pro mūsų sąmonės duris. Kai įtampa tampa nebepakeliama, kai atsiranda nerimas, kai kūnas ima drebėti ar netikėtai pasirodo ašaros.',
        en: 'I find this a fascinating paradox. Before me sits a young, outwardly healthy person who can say a great deal about how their body looks, yet hardly recognises what is going on inside them. Perhaps we have learned to ignore our bodily signals so thoroughly that we notice them only when they are already breaking through the doors of our consciousness. When the tension becomes unbearable, when anxiety arises, when the body begins to tremble, or tears appear quite unexpectedly.',
      },
      {
        lt: 'Kartais vėl pakviečiu žmogų trumpam sustoti.',
        en: 'Sometimes I invite the person to pause for a moment once more.',
      },
      {
        lt: '– O kas dabar vyksta? Kur kūne tai jauti? Ar gali pastebėti, kaip kvėpuoji, kur kaupiasi įtampa, koks judesys norėtų įvykti?',
        en: '– And what is happening now? Where in your body do you feel it? Can you notice how you are breathing, where the tension is gathering, what movement would want to happen?',
      },
      {
        lt: 'Ir staiga akyse pasirodo ašaros.',
        en: 'And suddenly there are tears in their eyes.',
      },
      {
        lt: '– Nežinau, ką jaučiu. Matau, kad verkiu, bet nesuprantu kodėl. Atrodo, kad šie jausmai mane užvaldo.',
        en: '– I don’t know what I feel. I see that I’m crying, but I don’t understand why. It feels as if these feelings have taken hold of me.',
      },
      {
        lt: 'Tai jautrus momentas. Kartais pirmasis atsargus prisilietimas prie patyrimo, kuris ilgą laiką buvo ignoruojamas, slopinamas ar tiesiog nepastebimas. Ne visada reikia skubėti jį paaiškinti ar suteikti jam prasmę. Kartais svarbu pabūti su tuo, kas vyksta, ir pamažu atrasti galimybę tai išgyventi. Pirmasis prisilietimas prie kūno, prie to, kuo liečiame kitą žmogų ir pasaulį, prie to, kas yra arčiausiai mūsų ir kartu kartais taip toli nuo mūsų pačių patyrimo.',
        en: 'This is a delicate moment. Sometimes it is the first careful touch of an experience that for a long time was ignored, suppressed, or simply went unnoticed. There is not always a need to hurry to explain it or give it meaning. Sometimes what matters is to stay with what is happening, and gradually to discover the possibility of living through it. The first touch of the body, of that by which we touch another person and the world, of what is closest to us and yet at times so far from our own experience.',
      },
      {
        lt: 'Terapijoje man svarbu tyrinėti, ką žmogus galvoja apie savo gyvenimą ir kaip jį išgyvena. Kūnas nėra vien mūsų emocijų ar pojūčių talpykla. Mes kūniškai dalyvaujame santykyje su kitais žmonėmis. Matydamas kito žmogaus ašaras, ir pats galiu susigraudinti. Matydamas jo šypseną, pastebiu, kaip pakyla mano lūpų kampučiai. Kai žmogus priešais mane įsitempia, kartais ir pats pajuntu pokytį savo kūne.',
        en: 'In therapy it matters to me to explore what a person thinks about their life and how they live it. The body is not merely a container for our emotions or sensations. We participate bodily in our relationships with other people. Seeing another person’s tears, I too may feel a tightening in my throat. Seeing their smile, I notice the corners of my own mouth lift. When the person in front of me tenses, sometimes I feel the change in my own body.',
      },
      {
        lt: 'Mano reakcija nebūtinai paaiškina, ką išgyvena kitas žmogus. Tačiau mūsų buvimas kartu nėra vien apsikeitimas žodžiais ar mintimis. Mes susitinkame ir žvilgsniais, balsais, judesiais, kvėpavimu, tyla. Kūnas nuolat dalyvauja šiame susitikime, net ir tuomet, kai jam neskiriame dėmesio.',
        en: 'My reaction does not necessarily explain what the other person is experiencing. Yet our being together is not merely an exchange of words or thoughts. We meet also in glances, voices, movements, breathing, silence. The body takes part in this meeting constantly, even when we pay it no attention.',
      },
      {
        lt: 'Psichoterapija gali būti viena iš vietų, kurioje pamažu mokomės išgirsti savo kūną, nebandydami jo iš karto pakeisti, sukontroliuoti ar priversti atitikti tam tikrą idealą. Taip galime geriau pažinti savo išgyvenimus, poreikius, ribas ir santykį su pasauliu. Tuomet kūnas gali nustoti būti vien skulptūra, kurią nepaliaujamai taisome, tobuliname, ir vėl tapti gyvu mūsų patyrimo dalyviu.',
        en: 'Psychotherapy can be one of the places where we gradually learn to hear our body, without immediately trying to change it, control it or force it to match a certain ideal. In this way we can come to know our experiences, needs, boundaries and relationship with the world more fully. Then the body can cease to be merely a sculpture that we endlessly repair and perfect, and become a living participant in our experience once more.',
      },
    ],
    relatedSlugs: ['ar-terapija-turi-nuraminti', 'gedulas-ir-kalte', 'kai-rysys-gydo'],
    publishedAt: '2026-12-21',
  },
];

export { newArticles };
