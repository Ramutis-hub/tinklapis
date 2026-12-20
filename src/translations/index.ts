export type Language = 'lt' | 'en';

export interface Translations {
  nav: {
    couples: string;
    individual: string;
    sexuality: string;
    about: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    intro: string;
    description: string;
    cta: string;
    ctaCouples: string;
    ctaIndividual: string;
    quote: string;
    quoteAuthor: string;
  };
  introBlock: {
    title: string;
    text: string;
  };
  services: {
    title: string;
    subtitle: string;
    couples: {
      title: string;
      description: string;
      topics: string[];
      duration: string;
    };
    individual: {
      title: string;
      description: string;
      topics: string[];
      duration: string;
      accessibilityTitle: string;
      accessibilityText: string;
    };
    sexuality: {
      title: string;
      description: string;
      topics: string[];
      note: string;
    };
  };
  process: {
    title: string;
    subtitle: string;
    sessionInfo: string;
    steps: {
      first: { title: string; description: string };
      safe: { title: string; description: string };
      integration: { title: string; description: string };
    };
  };
  about: {
    title: string;
    paragraphs: string[];
    approachTitle: string;
    approach: string;
    education: {
      title: string;
      items: { title: string; institution: string; details?: string }[];
      note: string;
    };
  };
  themes: {
    title: string;
    intro: string;
    items: { label: string }[];
  };
  contact: {
    title: string;
    subtitle: string;
    description: string;
    languages: string;
    lgbtFriendly: string;
    phone: string;
    email: string;
    address: string;
    hours: string;
    workingHours: string;
    cancellationTitle: string;
    cancellationPolicy: string;
    paymentNote: string;
    paymentSubsequent: string;
    cta: string;
    ctaContact: string;
    form: {
      name: string;
      email: string;
      phone: string;
      phoneOptional: string;
      service: string;
      servicePlaceholder: string;
      serviceIndividual: string;
      serviceCouples: string;
      serviceOther: string;
      message: string;
      privacy: string;
      privacyLink: string;
      privacyNotice: string;
      submit: string;
      sending: string;
      success: string;
      errorGeneric: string;
      errorRateLimit: string;
      requiredName: string;
      requiredEmail: string;
      invalidEmail: string;
      requiredMessage: string;
      requiredPrivacy: string;
      requiredService: string;
      formIntro: string;
      formResponse: string;
    };
  };
  footer: {
    quote: string;
    copyright: string;
    rights: string;
  };
}

const translations: Record<Language, Translations> = {
  lt: {
    nav: {
      couples: 'Porų terapija',
      individual: 'Individuali psichoterapija',
      sexuality: 'Artumas ir seksualumas',
      about: 'Apie mane',
      contact: 'Kontaktai',
    },
    hero: {
      title: 'Psichoterapija poroms ir individualiai',
      subtitle: 'Klinikinis psichologas, psichoterapeutas',
      intro: 'Vilnius · Žvėrynas · Nuotolinės konsultacijos',
      description:
        'Dirbu su žmonėmis ir poromis, susiduriančiais su santykių sunkumais, nerimu, vienatve, neištikimybe, emociniu nutolimu ir seksualinio artumo klausimais.\n\nTerapijoje man svarbu suprasti, kas vyksta tarp žmonių. Kaip nutinka, kad ilgėdamiesi artumo vienas nuo kito tolstame, o norėdami būti išgirsti vis dažniau ginamės arba nutylame.\n\nKonsultuoju Vilniuje ir nuotoliniu būdu lietuvių, anglų ir rusų kalbomis.',
      cta: 'Registruotis konsultacijai',
      ctaCouples: 'Porų terapija',
      ctaIndividual: 'Individuali terapija',
      quote: '„Klausytis – tai ne tik girdėti žodžius, bet ir tai, kas slepiasi už jų.”',
      quoteAuthor: '— J. Lacan',
    },
    introBlock: {
      title: 'Kai ryšys tampa sunkus, terapijoje galima pradėti jį kurti iš naujo.',
      text: 'Kartais poros ateina ne todėl, kad meilė baigėsi, o todėl, kad nebežino, kaip vienas kitą pasiekti. Išoriškai tai gali atrodyti kaip konfliktai dėl buities, vaikų, pinigų, seksualumo ar dėmesio. Tačiau po tais ginčais dažnai slypi jautresni klausimai: ar aš tau dar svarbus? Ar tu mane matai? Ar galiu prie tavęs būti savimi?',
    },
    services: {
      title: 'Kaip galiu padėti',
      subtitle: '',
      couples: {
        title: 'Porų terapija',
        description:
          'Porų terapija gali būti naudinga, kai santykyje daugėja konfliktų, tylos, atsitraukimo, pykčio ar jausmo, kad vienas kito nebepasiekiate.\n\nTerapijoje padedu tyrinėti ne tik ginčo turinį, bet ir gilesnį emocinį ciklą: kas vyksta tarp jūsų, kai vienas puola, kitas atsitraukia; kai vienas ilgisi artumo, o kitas jaučiasi spaudžiamas; kai abu nori ryšio, bet neberanda kelio vienas pas kitą.\n\nEsu Tarptautinio į emocijas orientuotos terapijos centro (ICEEFT) narys. Dirbdamas su poromis remiuosi geštalto terapijos ir į emocijas orientuotos porų terapijos (EFT) principais. Savo profesines kompetencijas nuolat gilinu tarptautiniuose mokymuose ir supervizijose.',
        topics: [
          'Pasikartojantys konfliktai',
          'Emocinis ar fizinis nutolimas',
          'Pasitikėjimo sunkumai',
          'Neištikimybės, pavydo ar nesaugumo temos',
          'Seksualumo, noro ir artumo klausimai',
          'Sunkumai kalbėti apie poreikius',
          'Santykio krizės, skyrybų ar apsisprendimo klausimai',
        ],
        duration: 'Sesija – 60 minučių',
      },
      individual: {
        title: 'Individuali psichoterapija',
        description:
          'Individuali psichoterapija yra erdvė tyrinėti savo vidinį gyvenimą, santykių modelius, emocinius sunkumus ir pasikartojančias situacijas.\n\nĮ terapiją galima ateiti ne tik tada, kai „viskas blogai”. Kartais žmogus ateina, nes jaučia, kad gyvenime kažkas nebeatitinka jo paties: santykiai neteikia gyvumo, darbe sunku jausti prasmę, kūne daug įtampos, o viduje kartojasi nerimas, kaltė, gėda ar tuštuma.',
        topics: [
          'Nerimas, įtampa, vidinis spaudimas',
          'Santykių sunkumai',
          'Vienišumas, atstūmimas, pavydas, gėda',
          'Priklausomybės ir kompulsyvūs elgesio modeliai',
          'Ribos ir savęs vertinimas',
          'Seksualumo, kūniškumo ir artumo tyrinėjimas',
          'Netektys, gedėjimas ir gyvenimo pokyčiai',
          'Sunkumas jausti, pasirinkti ar būti savimi',
        ],
        duration: 'Sesija – 50 minučių',
        accessibilityTitle: 'Terapijos prieinamumas',
        accessibilityText:
          'Savo praktikoje turiu keletą vietų individualiai terapijai už mažesnę kainą studentams ir žmonėms, kuriems šiuo metu įprasta terapijos kaina būtų sunkiai prieinama. Jei tai Jums aktualu, galite apie tai parašyti kreipdamiesi dėl konsultacijos.',
      },
      sexuality: {
        title: 'Artumas ir seksualumas',
        description:
          'Seksualumas terapijoje nėra tik apie techniką, funkciją ar „problemą”. Dažnai tai jautri santykio su savimi, kūnu, gėda, troškimu, ribomis ir kitu žmogumi sritis.\n\nPorose seksualumo tema dažnai susijusi su emociniu saugumu: ar galiu būti matomas, ar galiu kalbėti apie savo poreikius, ar galiu būti priimtas su savo pažeidžiamumu.\n\nIndividualioje terapijoje seksualumas gali atsiverti kaip santykio su kūnu, artumo baimės, kaltės, ankstesnių patirčių ar vidinių konfliktų tema.',
        topics: [
          'Sumažėjęs ar pasikeitęs seksualinis noras',
          'Gėda, kaltė ar įtampa dėl seksualumo',
          'Sunkumas kalbėti apie poreikius',
          'Skirtingas partnerių noras poroje',
          'Seksualumo ir emocinio artumo ryšys',
          'Ankstesnių patirčių įtaka dabartiniam santykiui',
          'Pavydas, fantazijos, ribos, ištikimybės klausimai',
        ],
        note: 'Ši tema terapijoje tyrinėjama pagarbiai, be spaudimo ir be vertinimo.',
      },
    },
    process: {
      title: 'Kaip vyksta terapija?',
      subtitle: 'Kiekvienas susitikimas yra unikalus, nes jį kuria du žmonės. Paprastai susitinkame kartą per savaitę.',
      sessionInfo: '',
      steps: {
        first: {
          title: 'Pirmasis susitikimas',
          description: 'Susipažįstame ir aptariame jūsų situaciją. Tyrinėjame, kas jus atvedė į terapiją ir kokių lūkesčių turite.',
        },
        safe: {
          title: 'Saugus dialogas',
          description: 'Kuriame pasitikėjimu grįstą terapinį santykį. Dėmesys tam, kas vyksta čia ir dabar – tarp mūsų, kūne, jausmuose.',
        },
        integration: {
          title: 'Patirties integracija',
          description: 'Terapijos metu atrandate naujas prasmes, giliau suprantate pasikartojančius ciklus ir atgaunate vidinę erdvę rinktis.',
        },
      },
    },
    about: {
      title: 'Apie mane',
      paragraphs: [
        'Man įdomu, kaip mes, žmonės, kuriame santykius. Kaip nutinka, kad ilgėdamiesi artumo vienas nuo kito tolstame, mylėdami įskaudiname, o kartais būdami šalia artimiausio žmogaus jaučiamės vieniši. Šie klausimai man pažįstami ir iš mano paties gyvenimo. Asmeninė psichoterapija, studijos, susitikimai su mokytojais, artimais žmonėmis ir tais, kuriuos sutinku savo kabinete, iki šiol keičia mano supratimą apie save ir kitus.',
        'Esu smalsus žmogus. Mėgstu skaityti, keliauti, lankytis teatre, daug metų domiuosi meditacija. Man patinka judėti, bėgioti, važiuoti dviračiu. Vertinu laiką vienumoje ir pokalbius, kuriuose galiu dalytis tuo, kas man iš tiesų rūpi.',
        'Dirbdamas psichoterapeutu dažnai susimąstau, kiek daug apie žmogų galima sužinoti tiesiog būnant su juo. Kaip jis pasakoja apie save, kada nutyla, kaip jam sekasi priimti dėmesį, išsakyti savo norus ar nesutikti su manimi.',
        'Mūsų susitikimuose dalijuosi tuo, ką pastebiu, kartais ir tuo, ką jaučiu būdamas su jumis. Mane paliečia žmonių pasakojimai, jų išgyvenimai. Kartais kartu juokiamės, džiaugiamės tuo, kas vyksta jų gyvenime.',
        'Man svarbu, kad galėtume kalbėti ir apie tai, kas vyksta tarp mūsų. Jeigu pasijusite nesuprasti, supyksite ant manęs, nusivilsite ar pastebėsite, kad stengiatės man įtikti, norėčiau, kad galėtume prie to sustoti ir kartu patyrinėti, ar kas nors panašaus vyksta jūsų santykiuose su kitais žmonėmis.',
        'Iš savo patirties žinau, kaip gera, kai šalia kito žmogaus galiu sau leisti būti jautrus, abejojantis, kartais prieštaringas. Ir kiek daug man reiškia, kai išdrįstu parodyti tai, ką ilgai slėpiau, ir jaučiu, kad kitas žmogus vis dar yra šalia. Man svarbu, kad ir jūs galėtumėte tai patirti mano kabinete. Galbūt kai kuriems iš jūsų tai bus gana nauja patirtis: kalbėti apie savo gėdą, baimes, troškimus, pyktį ar prieštaringus jausmus ir pastebėti, kad dėl to mūsų santykis nenutrūksta. Man įdomu, kaip ši patirtis ilgainiui gali atsispindėti ir jūsų santykiuose su artimais žmonėmis.',
      ],
      approachTitle: 'Kaip dirbu',
      approach:
        'Mano darbui artimas dialoginis geštalto terapijos požiūris. Susitikimuose daug dėmesio skiriu tam, ką žmogus išgyvena kalbėdamas apie savo patirtį ir kas tuo metu vyksta tarp mūsų.\n\nPsichoanalitinis mąstymas man padeda išlikti smalsiam tam, ko žmogus apie save dar nežino. Kodėl tam tikros situacijos jo gyvenime kartojasi, kodėl kartais elgiamės priešingai, nei patys norėtume.\n\nDirbdamas su poromis remiuosi geštalto terapijos ir į emocijas orientuotos porų terapijos (EFT) principais. Man svarbu suprasti, kas vyksta tarp partnerių, kai vienas vis atkakliau siekia artumo, o kitas vis labiau atsitraukia. Ką tuo metu išgyvena kiekvienas iš jų ir kaip vieno reakcija veikia kitą.',
      education: {
        title: 'Išsilavinimas ir profesinė patirtis',
        items: [
          {
            title: 'Klinikinės psichologijos magistras, su pagyrimu',
            institution: 'Université Côte d\'Azur, Prancūzija',
            details: 'Mokymai, kuriuose daug dėmesio skirta lakaniškai psichoanalitinei teorijai',
          },
          { title: 'Psichologijos bakalauras', institution: 'Mykolo Romerio universitetas, Lietuva' },
          { title: 'Geštalto terapijos mokymai (GATLA programa)', institution: 'Gestalt Associates Training Los Angeles, JAV' },
          { title: 'Kyjivo geštalto ir psichodramos institutas', institution: 'Київський інститут гештальту та психодрами, Ukraina' },
          { title: 'Tarptautinis giluminės psichologijos institutas', institution: 'Міжнародний інститут глибинної психології, Ukraina' },
          { title: 'Psichoterapijos studijos', institution: 'Scuola di Psicoterapia Torino – IPSIG, Italija' },
          { title: 'Į emocijas orientuotos porų terapijos (EFCT) mokymai', institution: 'International Centre for Excellence in Emotionally Focused Therapy (ICEEFT)' },
          { title: 'Tęstinės grupinės į emocijas orientuotos porų terapijos (EFT) supervizijos', institution: 'Dr. Rebecca Jorgensen – ICEEFT sertifikuota EFT supervizorė ir mokymų vedėja' },
        ],
        note: 'Nuolat gilinuosi tarptautiniuose mokymuose ir bendradarbiauju su kolegomis iš įvairių šalių.',
      },
    },
    themes: {
      title: 'Temos, kurios gali atsiverti terapijoje',
      intro: 'Terapijoje žmogus dažnai ateina ne su viena aiškia problema, o su patirties mazgu, kuriame susipina santykiai, kūnas, savivertė, praeitis ir dabartiniai pasirinkimai.',
      items: [
        { label: 'Santykių sunkumai' },
        { label: 'Ribos ir savęs vertinimas' },
        { label: 'Netektys ir gedėjimas' },
        { label: 'Trauminės patirtys' },
        { label: 'Psichosomatiniai simptomai ir emocinis stresas' },
        { label: 'Ankstyvosios patirtys ir „vidinio vaiko” tema' },
        { label: 'Tapatumo, priklausymo ir savęs priėmimo klausimai' },
        { label: 'LGBTIQA+ žmonių patirtys, santykiai ir savęs priėmimas' },
      ],
    },
    contact: {
      title: 'Kontaktai',
      subtitle: 'Jeigu norėtumėte susitarti dėl pirmojo susitikimo arba turite klausimų apie individualią ar porų terapiją, galite man parašyti.',
      description: 'Konsultacijos gyvai Vilniuje ir nuotoliniu būdu.',
      languages: 'Konsultuoju lietuvių, anglų ir rusų kalbomis.',
      lgbtFriendly: 'LGBT+ draugiška erdvė',
      phone: 'Telefonas',
      email: 'El. paštas',
      address: 'Adresas',
      hours: 'Konsultacijų laikas',
      workingHours: 'Darbo dienomis (I–V) 8.00–19.00.',
      cancellationTitle: 'Konsultacijų atšaukimo tvarka',
      cancellationPolicy: 'Suprantu, kad kartais aplinkybės keičiasi ir ne visada pavyksta dalyvauti sutartame susitikime. Jei negalite dalyvauti konsultacijoje, prašau apie tai pranešti bent prieš 48 valandas.\n\nNeatvykus į konsultaciją arba ją atšaukus likus mažiau nei 48 valandoms iki sutarto susitikimo, mokamas visas konsultacijos mokestis. Šis susitarimas galioja tiek individualiai, tiek porų terapijai, susitinkant gyvai ir nuotoliniu būdu.',
      paymentNote: 'Pirmojo susitikimo laiką patvirtinu gavęs išankstinį apmokėjimą. Už vėlesnius susitikimus galite sumokėti prieš konsultaciją arba iš karto po jos.',
      paymentSubsequent: 'Už vėlesnius susitikimus galite sumokėti prieš konsultaciją arba iš karto po jos.',
      cta: 'Registruotis konsultacijai',
      ctaContact: 'Susisiekti',
      form: {
        name: 'Vardas',
        email: 'El. paštas',
        phone: 'Telefono numeris',
        phoneOptional: '(neprivaloma)',
        service: 'Paslauga',
        servicePlaceholder: 'Pasirinkite paslaugą',
        serviceIndividual: 'Individuali psichoterapija',
        serviceCouples: 'Porų terapija',
        serviceOther: 'Kita užklausa',
        requiredService: 'Prašau pasirinkti paslaugą.',
        message: 'Žinutė',
        privacy: 'Sutinku, kad mano kontaktinė informacija būtų naudojama man atsakyti į šią užklausą.',
        privacyLink: 'Prašau šioje formoje nepateikti jautrios informacijos apie savo sveikatą.',
        privacyNotice: 'Prašau šioje formoje nepateikti jautrios informacijos apie savo sveikatą.',
        submit: 'Siųsti žinutę',
        sending: 'Siunčiama…',
        success: 'Ačiū už Jūsų žinutę. Susisieksiu su Jumis asmeniškai.',
        errorGeneric: 'Atsiprašau, įvyko klaida. Žinutė neišsiųsta. Pagalbandykite dar kartą arba susisiekite el. paštu.',
        errorRateLimit: 'Per trumpą laiką išsiųsta per daug žinučių. Prašau pabandykite vėliau.',
        requiredName: 'Prašau įrašyti vardą.',
        requiredEmail: 'Prašau įrašyti el. pašto adresą.',
        invalidEmail: 'Prašau įrašyti teisingą el. pašto adresą.',
        requiredMessage: 'Prašau parašyti žinutę.',
        requiredPrivacy: 'Prašau pažymėti sutikimą.',
        formIntro: 'Galite trumpai parašyti, dėl ko norėtumėte susitikti ir ar jums būtų patogiau susitikti Vilniuje, ar nuotoliu. Jeigu kol kas sunku įvardyti, kas jus atvedė, pakanka parašyti, kad norėtumėte susitarti dėl pirmojo susitikimo.',
        formResponse: 'Gavęs jūsų žinutę, susisieksiu su jumis ir aptarsime galimą susitikimo laiką. Užklausos išsiuntimas savaime nerezervuoja konsultacijos. Registracija patvirtinama po išankstinio apmokėjimo.',
      },
    },
    footer: {
      quote: '',
      copyright: `© ${new Date().getFullYear()} Ramutis Klimanskis`,
      rights: 'Individuali psichoterapija ir porų terapija · Vilnius · Nuotolinės konsultacijos',
    },
  },
  en: {
    nav: {
      couples: 'Couples Therapy',
      individual: 'Individual Therapy',
      sexuality: 'Intimacy & Sexuality',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      title: 'Psychotherapy for Couples and Individuals',
      subtitle: 'Clinical psychologist, psychotherapist',
      intro: 'Vilnius · Žvėrynas · Online consultations',
      description:
        'I work with individuals and couples facing relationship difficulties, anxiety, loneliness, infidelity, emotional distance and questions of sexual intimacy.\n\nIn my work, I pay particular attention to what happens between people and how they experience their relationships. How is it that, longing for closeness, we begin to move away from one another, and that, wanting to be heard, we increasingly defend ourselves or fall silent?\n\nI offer in-person sessions in Vilnius and online consultations in Lithuanian, English and Russian.',
      cta: 'Book a consultation',
      ctaCouples: 'Couples therapy',
      ctaIndividual: 'Individual therapy',
      quote: '"To listen is not only to hear words, but also what lies behind them."',
      quoteAuthor: '— J. Lacan',
    },
    introBlock: {
      title: 'When connection becomes difficult, therapy can offer a place to begin rebuilding it.',
      text: 'Sometimes couples come to therapy not because love has ended, but because they no longer know how to reach one another. On the surface, this may look like conflict about everyday responsibilities, children, money, sexuality or attention. Yet beneath these arguments there are often more vulnerable questions: Do I still matter to you? Do you see me? Can I be myself with you?',
    },
    services: {
      title: 'How I can help',
      subtitle: '',
      couples: {
        title: 'Couples Therapy',
        description:
          'Couples therapy can be helpful when conflict, silence, withdrawal or anger begin to take up more space in the relationship, or when you feel that you can no longer reach one another.\n\nIn therapy, we explore not only what you argue about, but also the deeper emotional cycle between you: what happens when one partner pursues and the other withdraws; when one longs for closeness while the other feels pressured; when both want connection but can no longer find a way towards one another.\n\nI am a member of the International Centre for Excellence in Emotionally Focused Therapy (ICEEFT). In my work with couples, I draw on Gestalt therapy and Emotionally Focused Couple Therapy (EFT) principles. I continue to deepen my professional competence through international training and supervision.',
        topics: [
          'Recurring conflict',
          'Emotional or physical distance',
          'Difficulties with trust',
          'Infidelity, jealousy or insecurity',
          'Sexuality, desire and intimacy',
          'Difficulty talking about needs',
          'Relationship crises, separation or uncertainty about whether to stay together',
        ],
        duration: 'Session – 60 minutes',
      },
      individual: {
        title: 'Individual Psychotherapy',
        description:
          'Individual psychotherapy offers a space to explore your inner life, relationship patterns, emotional difficulties and situations that keep repeating.\n\nYou do not have to wait until "everything is falling apart" to come to therapy. Sometimes people seek therapy because something in their life no longer feels aligned with who they are: relationships no longer feel alive, work has lost its sense of meaning, the body carries a great deal of tension, or anxiety, guilt, shame or emptiness keep returning.',
        topics: [
          'Anxiety, tension and inner pressure',
          'Relationship difficulties',
          'Loneliness, rejection, jealousy and shame',
          'Addiction and compulsive patterns of behaviour',
          'Boundaries and self-worth',
          'Exploring sexuality, embodiment and intimacy',
          'Loss, grief and life transitions',
          'Difficulty feeling, making choices or being yourself',
        ],
        duration: 'Session – 50 minutes',
        accessibilityTitle: 'Therapy accessibility',
        accessibilityText:
          'I keep a small number of lower-fee places for individual therapy for students and people for whom the standard therapy fee would currently be difficult to afford. If this is relevant to you, you are welcome to mention it when contacting me about a consultation.',
      },
      sexuality: {
        title: 'Intimacy & Sexuality',
        description:
          'In therapy, sexuality is not only about technique, function or a "problem". It is often a sensitive area involving our relationship with ourselves, the body, shame, desire, boundaries and another person.\n\nIn couples, sexuality is often closely connected with emotional safety: Can I allow myself to be seen? Can I speak about what I need? Can I be accepted with my vulnerability?\n\nIn individual therapy, sexuality may emerge through questions about one\u2019s relationship with the body, fear of intimacy, guilt, earlier experiences or inner conflicts.',
        topics: [
          'Reduced or changing sexual desire',
          'Shame, guilt or tension around sexuality',
          'Difficulty talking about needs',
          'Differences in sexual desire between partners',
          'The relationship between sexuality and emotional intimacy',
          'The influence of earlier experiences on current relationships',
          'Jealousy, fantasies, boundaries and questions of fidelity',
        ],
        note: 'These experiences are explored in therapy respectfully, without pressure or judgement.',
      },
    },
    process: {
      title: 'How does therapy work?',
      subtitle: 'Each session is unique, shaped by two people. We usually meet once a week.',
      sessionInfo: '',
      steps: {
        first: {
          title: 'First meeting',
          description: 'We get acquainted and discuss your situation. We explore what brought you to therapy and what you hope for.',
        },
        safe: {
          title: 'Safe dialogue',
          description: 'We build a trust-based therapeutic relationship. Attention to what is happening here and now \u2013 between us, in the body, in feelings.',
        },
        integration: {
          title: 'Experience integration',
          description: 'During therapy you discover new meanings, come to understand recurring cycles more deeply, and regain inner space to make choices.',
        },
      },
    },
    about: {
      title: 'About me',
      paragraphs: [
        "I am interested in how we, as people, create relationships. How it happens that, longing for closeness, we move away from one another; that, loving one another, we hurt each other; and that sometimes, while being beside the person closest to us, we feel alone. These questions are familiar to me from my own life as well. Personal psychotherapy, my studies, meetings with teachers, people close to me, and those I meet in my consulting room continue to change how I understand myself and others.",
        "I am a curious person. I enjoy reading, travelling, going to the theatre, and have been interested in meditation for many years. I like to move, run and cycle. I value time alone and conversations in which I can share what truly matters to me.",
        "As a psychotherapist, I often find myself thinking about how much we can learn about a person simply by being with them. How they speak about themselves, when they fall silent, how easy it is for them to receive attention, express what they want, or disagree with me.",
        "In our meetings, I share what I notice, and sometimes what I feel while being with you. People’s stories and their experiences touch me. Sometimes we laugh together, rejoicing in what is happening in their lives.",
        "It matters to me that we can talk about what is happening between us. If you feel misunderstood, become angry with me, feel disappointed, or notice that you are trying to please me, I would like us to be able to pause there and explore together whether something similar happens in your relationships with other people.",
        "From my own experience, I know how good it can feel to allow myself to be sensitive, uncertain and sometimes contradictory in the presence of another person. And how much it means to me when I dare to show what I have long kept hidden and feel that the other person is still there with me. It matters to me that you can experience this in my consulting room as well. For some of you, this may be a rather new experience: to speak about your shame, fears, longings, anger or contradictory feelings and notice that our relationship does not break because of it. I am curious how, over time, this experience may be reflected in your relationships with the people close to you.",
      ],
      approachTitle: 'How I work',
      approach:
        'My work is grounded in a dialogical approach to Gestalt therapy. In our meetings, I pay a great deal of attention to what a person experiences while speaking about their own experience, and to what is happening between us in that moment.\n\nPsychoanalytic thinking helps me stay curious about what a person does not yet know about themselves. Why certain situations in their life keep repeating, and why we sometimes act contrary to what we ourselves would want.\n\nIn my work with couples, I draw on Gestalt therapy and Emotionally Focused Couples Therapy (EFT) principles. It matters to me to understand what happens between partners when one pursues closeness ever more persistently while the other withdraws further and further. What each of them experiences in those moments, and how one partner’s reaction affects the other.',
      education: {
        title: 'Education and professional experience',
        items: [
          {
            title: 'Master\u2019s degree in Clinical Psychology, with honours',
            institution: 'Université Côte d\'Azur, France',
            details: 'Training with an emphasis on Lacanian psychoanalytic theory',
          },
          { title: 'Bachelor\u2019s degree in Psychology', institution: 'Mykolas Romeris University, Lithuania' },
          { title: 'Gestalt Therapy Training (GATLA programme)', institution: 'Gestalt Associates Training Los Angeles, USA' },
          { title: 'Kyiv Gestalt and Psychodrama Institute', institution: 'Київський інститут гештальту та психодрами, Ukraine' },
          { title: 'International Institute of Depth Psychology', institution: 'Міжнародний інститут глибинної психології, Ukraine' },
          { title: 'Psychotherapy Studies', institution: 'Scuola di Psicoterapia Torino \u2013 IPSIG, Italy' },
          { title: 'Emotionally Focused Couple Therapy (EFCT) training', institution: 'International Centre for Excellence in Emotionally Focused Therapy (ICEEFT)' },
          { title: 'Ongoing group supervision in Emotionally Focused Couple Therapy (EFT)', institution: 'Dr. Rebecca Jorgensen \u2013 ICEEFT certified EFT supervisor and trainer' },
        ],
        note: 'I continue my professional development through international training and collaboration with colleagues from different countries.',
      },
    },
    themes: {
      title: 'Themes that may arise in therapy',
      intro: 'People often come to therapy not with one clear problem, but with a tangle of experience in which relationships, the body, self-worth, the past and present choices are all intertwined.',
      items: [
        { label: 'Relationship difficulties' },
        { label: 'Boundaries and self-worth' },
        { label: 'Loss and grief' },
        { label: 'Traumatic experiences' },
        { label: 'Psychosomatic symptoms and emotional stress' },
        { label: 'Early experiences and the "inner child" theme' },
        { label: 'Identity, belonging and self-acceptance' },
        { label: 'LGBTIQA+ experiences, relationships and self-acceptance' },
      ],
    },
    contact: {
      title: 'Contact',
      subtitle: 'If you would like to arrange a first meeting or have questions about individual or couples therapy, you are welcome to write to me.',
      description: 'I offer in-person sessions in Vilnius and online consultations.',
      languages: 'Consultations are available in Lithuanian, English and Russian.',
      lgbtFriendly: 'LGBT+ friendly practice',
      phone: 'Phone',
      email: 'Email',
      address: 'Address',
      hours: 'Appointment times',
      workingHours: 'Weekdays (Mon–Fri), 8:00–19:00.',
      cancellationTitle: 'Consultation Cancellation Policy',
      cancellationPolicy: 'I understand that circumstances sometimes change and it is not always possible to attend a scheduled meeting. If you are unable to attend a consultation, please let me know at least 48 hours in advance.\n\nIf a consultation is missed or cancelled less than 48 hours before the scheduled meeting, the full consultation fee applies. This agreement applies to both individual and couples therapy, whether meeting in person or online.',
      paymentNote: 'Your first appointment is confirmed once I receive payment in advance. You can pay for subsequent sessions before or immediately after each session.',
      paymentSubsequent: 'You can pay for subsequent sessions before or immediately after each session.',
      cta: 'Book a consultation',
      ctaContact: 'Contact me',
      form: {
        name: 'Name',
        email: 'Email address',
        phone: 'Phone number',
        phoneOptional: '(optional)',
        service: 'Service',
        servicePlaceholder: 'Select a service',
        serviceIndividual: 'Individual psychotherapy',
        serviceCouples: 'Couples therapy',
        serviceOther: 'Other enquiry',
        requiredService: 'Please select a service.',
        message: 'Message',
        privacy: 'I agree that my contact information may be used to reply to this enquiry.',
        privacyLink: 'Please do not share sensitive health information in this form.',
        privacyNotice: 'Please do not share sensitive health information in this form.',
        submit: 'Send message',
        sending: 'Sending…',
        success: 'Thank you for your message. I will reply to you personally.',
        errorGeneric: 'Sorry, something went wrong. Your message was not sent. Please try again or reach me by email.',
        errorRateLimit: 'Too many messages sent in a short time. Please try again later.',
        requiredName: 'Please enter your name.',
        requiredEmail: 'Please enter your email address.',
        invalidEmail: 'Please enter a valid email address.',
        requiredMessage: 'Please write a message.',
        requiredPrivacy: 'Please tick the consent box.',
        formIntro: 'You may write briefly about what you would like to meet for, and whether it would be more convenient for you to meet in Vilnius or online. If it is difficult to name yet what has brought you, it is enough to write that you would like to arrange a first meeting.',
        formResponse: 'Having received your message, I will get in touch with you and we will discuss a possible meeting time. Sending an enquiry does not in itself reserve a consultation. Registration is confirmed once payment is made in advance.',
      },
    },
    footer: {
      quote: '',
      copyright: `© ${new Date().getFullYear()} Ramutis Klimanskis`,
      rights: 'Individual psychotherapy and couples therapy · Vilnius · Online consultations',
    },
  },
};

export function useTranslations(language: Language): Translations {
  return translations[language];
}
