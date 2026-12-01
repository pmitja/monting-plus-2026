import { companyName, sharedContact, street, town, vatNumber } from "./shared";
import type { SiteCopy } from "./types";

export const sl: SiteCopy = {
  meta: {
    title: "Montažne ekipe za jeklene konstrukcije in industrijske montaže",
    description:
      "Lastne ekipe monterjev in varilcev z vodjo, ki govori nemško, za jeklene konstrukcije, transportne sisteme in remonte v Nemčiji, Avstriji, Švici, Belgiji in na Nizozemskem.",
  },
  nav: {
    links: [
      { href: "/services", label: "Storitve" },
      { href: "/projects", label: "Reference" },
      { href: "/about", label: "O podjetju" },
    ],
    cta: "Pošljite povpraševanje",
    menu: "Odpri meni",
    home: "Domov",
  },
  hero: {
    tag: "Montažne ekipe iz Slovenije",
    title: "Lastne ekipe za jeklene konstrukcije, transportne sisteme in industrijske montaže.",
    crew: "Povprašajte za ekipo",
    pack: "Oddajte celoten paket",
    facts: [
      { label: "Certifikati", lines: ["SCC", "DIN EN ISO 9606-1", "Delo na višini"] },
      { label: "Delamo v", lines: ["DE · AT · CH", "BE · NL"] },
      { label: "Ekipa", lines: ["25 monterjev in varilcev", "4–6 ljudi takoj"] },
    ],
  },
  field: {
    label: "Naša ekipa",
    lines: [
      "25 redno zaposlenih monterjev in varilcev, ki že leta delajo skupaj na gradbiščih.",
      "Vsaka ekipa pride z vodjo, ki govori nemško.",
    ],
  },
  areas: [
    {
      tag: "Jeklene konstrukcije in transportni sistemi",
      title: "Od nosilne konstrukcije do poravnanega traku.",
      text: "Montiramo jeklene konstrukcije, transportne sisteme, industrijske prezračevalne sisteme in prireditvene šotore ter sodelujemo pri remontih.",
      cta: { href: "/services", label: "Oglejte si storitve" },
      items: ["Montaža jeklenih konstrukcij", "Transportni sistemi", "Industrijske montaže in naprave", "Industrijski prezračevalni sistemi", "Montaža prireditvenih šotorov"],
    },
    {
      tag: "Remonti in varjenje",
      title: "Cele ekipe za remonte.",
      text: "Zagotovimo tudi atestirane varilce po DIN EN ISO 9606-1 in monterje prezračevanja.",
      cta: { href: "/projects", label: "Oglejte si reference" },
      items: ["Remonti in zaustavitve", "Varjenje po ISO 9606-1"],
    },
  ],
  refs: {
    tag: "Reference",
    title: "Gradbišča, na katerih so delale naše ekipe",
    listLabel: "Projekti",
    all: "Vse reference",
    prev: "Prejšnja fotografija",
    next: "Naslednja fotografija",
    items: [
      {
        key: "Železarna",
        place: "Eisenhüttenstadt, Nemčija",
        title: "Menjava nosilca žerjavne proge v železarni",
        text: "Zamenjava 78 t težkega nosilca žerjavne proge (Kranbahnträger) v železarni, s tandemskim dvigom z dvema avtodvigaloma.",
        facts: ["78 t nosilec žerjavne proge", "Menjava v železarni", "Tandemski dvig z dvema avtodvigaloma"],
      },
      {
        key: "Cement",
        place: "Dotternhausen, Nemčija",
        title: "Prototip elektrarne v cementarni",
        text: "Gradnja prototipa elektrarne v cementarni: montaža 850 t jeklene konstrukcije in 450 t težkega toplotnega izmenjevalnika, z 12 lastnimi monterji in varilci.",
        facts: ["850 t jeklene konstrukcije", "450 t toplotni izmenjevalnik", "12 monterjev in varilcev"],
      },
      {
        key: "Schwermetall",
        place: "Stolberg, Nemčija",
        title: "Menjava nosilcev žerjavne proge pri Schwermetallu",
        text: "Zamenjava nosilcev žerjavne proge (Kranbahnträger) v skupni dolžini 220 m v proizvodni hali podjetja Schwermetall.",
        facts: ["220 m nosilcev žerjavne proge", "Demontaža in montaža", "Delo z dvižnih ploščadi in odrov"],
      },
      {
        key: "Aurubis",
        place: "Hamburg, Nemčija",
        title: "Vgradnja novega konverterja pri Aurubisu",
        text: "Vgradnja novega konverterja v topilnici bakra Aurubis: jeklena konstrukcija in kompletna mehanska oprema.",
        facts: ["Nov konverter", "Jeklena konstrukcija", "Kompletna mehanska oprema"],
      },
      {
        key: "Schwenk",
        place: "Allmendingen, Nemčija",
        title: "Manjša elektrarna v cementarni Schwenk",
        text: "Gradnja manjše elektrarne v cementarni Schwenk: montaža 300 t jeklene konstrukcije in 200 t težkega toplotnega izmenjevalnika z vso pripadajočo mehansko opremo.",
        facts: ["300 t jeklene konstrukcije", "200 t toplotni izmenjevalnik", "Vsa pripadajoča mehanska oprema"],
      },
    ],
  },
  models: [
    {
      label: "Znotraj vaše organizacije gradbišča",
      title: "Ekipa za projekt",
      text: "Ekipa dela po vaših načrtih in terminskem planu, vaše vodstvo gradbišča določa naloge. Sodelujemo za posamezen projekt ali z dolgoročno, večletno pogodbo.",
      cta: "Povprašajte za ekipo",
      items: ["4–6 ljudi takoj", "Do 12 ljudi srednjeročno", "Lasten vodja ekipe", "Po projektu ali večletna pogodba", "Cele ekipe za remonte"],
    },
    {
      label: "Dogovorjen obseg, rok in cena",
      title: "Celoten paket del",
      text: "Prevzamemo montažo jeklene konstrukcije, transportnega sistema ali drugega zaključenega paketa del in odgovarjamo za izvedbo.",
      cta: "Oddajte celoten paket",
      items: ["Pavšal ali cena na enoto", "Odgovornost za izvedbo", "Pogodba o delu, ne posredovanje delavcev"],
    },
  ],
  specs: {
    tag: "Pred prihodom",
    title: "Kar uredimo, preden ekipa pride na gradbišče",
    rows: [
      { title: "Velikost ekipe", text: "4–6 ljudi takoj, do 12 srednjeročno, za remonte cele ekipe.", icon: "crew" },
      { title: "Vodenje", text: "Vsaka ekipa ima vodjo, ki govori nemško. Vodja gradbišča ima 14 let dela v tujini.", icon: "lead" },
      { title: "Napotitev", text: "Obrazci A1 in prijava napotitve v državi dela, urejeni pred odhodom.", icon: "papers" },
      { title: "Orodje in oprema", text: "Orodje in opremo lahko uredimo po dogovoru.", icon: "tools" },
      { title: "Nastanitev in prevoz", text: "Nastanitev in prevoz ekipe organiziramo mi.", icon: "travel" },
    ],
  },
  faq: {
    tag: "Vprašanja",
    title: "Vprašanja o napotitvi in delu na terenu",
    items: [
      {
        q: "Ali gre za posredovanje delavcev?",
        a: "Ne. Delamo po pogodbi o delu ali kot podizvajalec. Ekipo vodi naš vodja, vaše vodstvo gradbišča določi obseg in roke.",
      },
      {
        q: "Koliko ljudi lahko zagotovite?",
        a: "4 do 6 ljudi takoj, do 12 srednjeročno. Za remonte cele ekipe načrtujemo skupaj z vami vnaprej.",
      },
      {
        q: "Kdo uredi A1 in prijavo napotitve?",
        a: "Mi. Obrazci A1 in prijava v državi dela so urejeni, preden ekipa odpotuje.",
      },
      {
        q: "Kako obračunate delo?",
        a: "Ekipo najamete za posamezen projekt ali z dolgoročno, večletno pogodbo. Za celoten paket del se dogovorimo za pavšal ali ceno na enoto.",
      },
      {
        q: "Ali ekipa pripelje orodje in ima nastanitev?",
        a: "Ekipa nima lastnega orodja in opreme, lahko pa ju uredimo po dogovoru. Nastanitev in prevoz organiziramo mi.",
      },
      {
        q: "Ali imate VCA?",
        a: "Ne. Imamo SCC, preizkuse varilcev po DIN EN ISO 9606-1 pri TÜV Rheinland, usposabljanje za delo na višini ter izpite za viličar, teleskopski viličar in dvižne ploščadi.",
      },
      {
        q: "V katerih državah delate?",
        a: "V Nemčiji, Avstriji, Švici, Belgiji in na Nizozemskem. Delali smo že tudi na Švedskem. Sedež imamo v Lenartu v Slovenskih goricah.",
      },
      {
        q: "Kako hitro dobimo ponudbo?",
        a: "Odgovorimo v enem delovnem dnevu, s predlogom ekipe in načinom obračuna.",
      },
    ],
  },
  contact: {
    tag: "Kontakt",
    title: "Povpraševanje za vaše gradbišče",
    personLabel: "Vaša kontaktna oseba",
    personRole: "Direktor",
    emailLabel: "E-pošta",
    phoneLabel: "Telefon",
    whatsapp: "WhatsApp",
    formTitle: "Obrazec za povpraševanje",
    formText: "Z lokacijo, obsegom, začetkom del in številom ljudi lahko pripravimo ponudbo. Odgovorimo v enem delovnem dnevu.",
    fields: {
      name: "Ime in priimek",
      company: "Podjetje",
      email: "E-pošta",
      phone: "Telefon",
      site: "Lokacija gradbišča",
      start: "Začetek del",
      people: "Število ljudi",
      model: "Model",
      scope: "Obseg del",
    },
    models: ["Ekipa za projekt", "Celoten paket del"],
    consent: "Strinjam se, da Monting Plus hrani moje podatke za obdelavo povpraševanja.",
    submit: "Pošljite povpraševanje",
  },
  footer: {
    contact: "Kontakt",
    pages: "Strani",
    company: "Podjetje",
    legal: "Pravno obvestilo",
    country: "Slovenija",
    photoNote: "Fotografije v galerijah pri referencah so naše, ostale so nadomestne, dokler ne objavimo lastnih.",
  },
  pages: {
    services: {
      tag: "Storitve",
      meta: "Storitve",
      title: "Montaža jeklenih konstrukcij, transportnih sistemov in industrijskih naprav",
      text: "Lastne ekipe z vodjo na terenu, kot okrepitev vašega gradbišča ali kot izvajalec celotnega paketa del.",
      items: [
        {
          title: "Montaža jeklenih konstrukcij",
          text: "Težke jeklene konstrukcije, hale, platforme in nosilne konstrukcije.",
          points: ["Hale in nosilne konstrukcije", "Vijačenje in varjenje", "Platforme, stopnice, ograje"],
        },
        {
          title: "Transportni sistemi",
          text: "Transporterji in sistemi za pretok materiala, od nosilne konstrukcije do poravnanega in predanega traku.",
          points: ["Tračni transporterji", "Nosilne konstrukcije", "Poravnava in predaja"],
        },
        {
          title: "Industrijske montaže",
          text: "Montaža naprav in strojev, industrijske platforme in predelave obstoječih linij.",
          points: ["Montaža naprav", "Industrijske platforme", "Predelave linij"],
        },
        {
          title: "Remonti in zaustavitve",
          text: "Cele ekipe za načrtovane zaustavitve obrata in nujna dela, kjer šteje vsaka ura.",
          points: ["Načrtovani remonti", "Zaustavitve obrata", "Nujna dela"],
        },
        {
          title: "Varjenje",
          text: "Varilci s preizkusi po DIN EN ISO 9606-1 za konstrukcije, remonte in montažo na terenu.",
          points: ["DIN EN ISO 9606-1", "Konstrukcijsko varjenje", "Varjenje na gradbišču"],
        },
        {
          title: "Prezračevanje in klimatizacija",
          text: "Industrijski kanali, prezračevalni sistemi in naprave za pripravo zraka.",
          points: ["Industrijski kanali", "Prezračevalni sistemi", "Naprave za pripravo zraka"],
        },
      ],
    },
    projects: {
      tag: "Reference",
      meta: "Reference",
      title: "Projekti, na katerih so delale naše ekipe",
      text: "Vrsta projekta, obseg in vloga ekipe. Podatke naročnikov objavimo le, kadar to dovolijo.",
    },
    about: {
      tag: "O podjetju",
      meta: "O podjetju",
      title: "Montažno podjetje iz Slovenije z lastnimi ekipami za gradbišča po Evropi",
      text: "Sedež imamo v Lenartu v Slovenskih goricah. Na gradbišča v tujini pošiljamo lastne monterje in varilce, ki jih vodi naš vodja.",
      statement:
        "Nismo agencija za posredovanje delavcev. Na gradbišče pridemo kot organizirana ekipa, z vodjo in odgovornostjo za svoj del.",
      facts: [
        { value: "25", label: "Redno zaposlenih monterjev in varilcev" },
        { value: "14 let", label: "Dela v tujini ima naš vodja gradbišča" },
        { value: "650 t", label: "Jeklene konstrukcije na enem projektu" },
        { value: "5 držav", label: "Nemčija, Avstrija, Švica, Belgija, Nizozemska" },
      ],
      teamTag: "Ekipa",
      teamTitle: "Ljudje, ki pridejo na vaše gradbišče",
      team: [
        { title: "Vodja gradbišča", text: "14 let dela v industrijski montaži v tujini. Usklajuje se neposredno z vašim vodjo projekta." },
        { title: "Vodje ekip", text: "Govorijo nemško in vodijo delo, varnost in poročanje na gradbišču." },
        { title: "Monterji in varilci", text: "Stalna ekipa, uigrana na industrijskih gradbiščih. Varilci s preizkusi po ISO 9606-1." },
      ],
      chainTag: "Vodenje",
      chainTitle: "Kdo komu poroča na gradbišču",
      chain: ["Vodja projekta naročnika", "Vodja gradbišča Monting Plus", "Vodje ekip", "Monterji in varilci"],
      industriesTag: "Industrije",
      industriesTitle: "Obrati, v katerih delamo",
      industries: [
        { title: "Cementna industrija", text: "Montaže in remonti v cementarnah." },
        { title: "Apnena industrija", text: "Delo v vročih in prašnih okoljih." },
        { title: "Kemična industrija", text: "Usklajena montaža v reguliranih obratih." },
        { title: "Energetika", text: "Jeklene konstrukcije, kanali in tehnični sistemi." },
        { title: "Predelava lesa", text: "Transportni sistemi in industrijske naprave." },
        { title: "Težka industrija", text: "Ekipe za zahtevne projekte po Evropi." },
      ],
    },
    legal: {
      tag: "Pravno obvestilo",
      meta: "Pravno obvestilo",
      title: "Pravno obvestilo in podatki o podjetju",
      text: `Podatki o podjetju ${companyName} za poslovne partnerje.`,
      rows: [
        { label: "Podjetje", value: companyName },
        { label: "Naslov", value: `${street}\n${town}\nSlovenija` },
        { label: "Direktor", value: sharedContact.managingDirector },
        { label: "Telefon", value: sharedContact.phone },
        { label: "E-pošta", value: sharedContact.email },
        { label: "ID za DDV", value: vatNumber },
        { label: "Registrsko sodišče", value: "Okrožno sodišče Maribor" },
        { label: "Matična številka", value: "Čaka na uradno potrditev" },
      ],
    },
  },
};
