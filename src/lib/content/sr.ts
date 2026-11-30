import { companyName, sharedContact, street, town, vatNumber } from "./shared";
import type { SiteCopy } from "./types";

export const sr: SiteCopy = {
  meta: {
    title: "Montažni timovi za čelične konstrukcije i industrijske montaže",
    description:
      "Sopstveni timovi montera i zavarivača sa poslovođom koji govori nemački, za čelične konstrukcije, transportne sisteme i remonte u Nemačkoj, Austriji i Beneluksu.",
  },
  nav: {
    links: [
      { href: "/services", label: "Usluge" },
      { href: "/projects", label: "Reference" },
      { href: "/about", label: "O nama" },
    ],
    cta: "Pošaljite upit",
    menu: "Otvori meni",
    home: "Početna",
  },
  hero: {
    tag: "Montažni timovi iz Slovenije",
    title: "Sopstveni timovi za čelične konstrukcije, transportne sisteme i industrijske montaže.",
    crew: "Zatražite tim",
    pack: "Predajte ceo paket radova",
    facts: [
      { label: "Sertifikati", lines: ["EN 1090 EXC4", "SCC", "DIN EN ISO 9606-1"] },
      { label: "Radimo u", lines: ["Nemačkoj, Austriji", "Beneluksu"] },
      { label: "Tim", lines: ["25 montera i zavarivača", "4–6 ljudi odmah"] },
    ],
  },
  field: {
    label: "Naš tim",
    lines: [
      "25 stalno zaposlenih montera i zavarivača koji godinama rade zajedno na gradilištima.",
      "Svaki tim dolazi sa poslovođom koji govori nemački i sa sopstvenim alatom.",
    ],
  },
  areas: [
    {
      tag: "Čelične konstrukcije i transportni sistemi",
      text: "Montiramo čelične konstrukcije do klase EXC4 po EN 1090 i transportne sisteme od noseće konstrukcije do poravnate trake.",
      cta: { href: "/services", label: "Pogledajte usluge" },
      items: ["Montaža čeličnih konstrukcija", "Transportni sistemi", "Industrijske montaže i postrojenja"],
    },
    {
      tag: "Remonti i zavarivanje",
      text: "Za remonte dovodimo cele timove, a uz to atestirane zavarivače po DIN EN ISO 9606-1 i montere ventilacije.",
      cta: { href: "/projects", label: "Pogledajte reference" },
      items: ["Remonti i zastoji", "Zavarivanje po ISO 9606-1", "Ventilacija i klimatizacija"],
    },
  ],
  refs: {
    tag: "Reference",
    title: "Gradilišta na kojima su radili naši timovi",
    listLabel: "Projekti",
    all: "Sve reference",
    items: [
      {
        key: "Cement",
        place: "Nemačka",
        title: "Cementara",
        text: "Montaža 650 t čelične konstrukcije i ugradnja izmenjivača toplote, sa 12 sopstvenih montera i zavarivača.",
        facts: ["12 montera i zavarivača", "650 t čelične konstrukcije", "Izmenjivač toplote"],
      },
      {
        key: "Remont",
        place: "Nemačka",
        title: "Industrijska ventilacija",
        text: "Montaža ventilacije i industrijskih kanala tokom zastoja pogona, usklađena sa rukovodstvom remonta.",
        facts: ["Tokom zastoja pogona", "Industrijski kanali", "Ventilacioni sistemi"],
      },
      {
        key: "Vazduh",
        place: "Airinotec",
        title: "Industrijska ventilacija za Airinotec",
        text: "Montaža industrijskih ventilacionih uređaja na terenu, sa našim timom i sopstvenim poslovođom.",
        facts: ["Ventilacioni uređaji", "Montaža na terenu", "Sopstveni poslovođa"],
      },
      {
        key: "Drvo",
        place: "Binderholz",
        title: "Drvna industrija u Binderholzu",
        text: "Industrijska montaža u pogonu za preradu drveta, uz koordinaciju direktno na gradilištu.",
        facts: ["Prerada drveta", "Industrijska montaža", "Koordinacija na gradilištu"],
      },
    ],
  },
  models: [
    {
      label: "U okviru vaše organizacije gradilišta",
      title: "Tim po satu",
      text: "Tim radi po vašim planovima i terminskom planu, vaše rukovodstvo gradilišta određuje zadatke. Obračunavamo odrađene sate (režija).",
      cta: "Zatražite tim",
      items: ["4–6 ljudi odmah", "Do 12 ljudi srednjoročno", "Sopstveni poslovođa", "Obračun po satu", "Celi timovi za remonte"],
    },
    {
      label: "Dogovoren obim, rok i cena",
      title: "Ceo paket radova",
      text: "Preuzimamo montažu čelične konstrukcije, transportnog sistema ili drugog zaokruženog paketa radova i odgovaramo za izvođenje.",
      cta: "Predajte ceo paket radova",
      items: ["Paušal ili jedinična cena", "Odgovornost za izvođenje", "Ugovor o delu, ne ustupanje radnika"],
    },
  ],
  specs: {
    tag: "Pre dolaska",
    title: "Šta uredimo pre nego što tim stigne na gradilište",
    rows: [
      { title: "Veličina tima", text: "4–6 ljudi odmah, do 12 srednjoročno, za remonte celi timovi.", icon: "crew" },
      { title: "Rukovođenje", text: "Svaki tim ima poslovođu koji govori nemački. Šef gradilišta ima 14 godina rada u inostranstvu.", icon: "lead" },
      { title: "Upućivanje", text: "Obrasci A1 i prijava upućivanja u zemlji rada, uređeni pre polaska.", icon: "papers" },
      { title: "Alat", text: "Tim dolazi sa sopstvenim alatom i opremom.", icon: "tools" },
      { title: "Smeštaj i prevoz", text: "Smeštaj i prevoz tima organizujemo mi.", icon: "travel" },
    ],
  },
  faq: {
    tag: "Pitanja",
    title: "Pitanja o upućivanju i radu na terenu",
    items: [
      {
        q: "Da li je to ustupanje radnika?",
        a: "Ne. Radimo po ugovoru o delu ili kao podizvođač. Tim vodi naš poslovođa, vaše rukovodstvo gradilišta određuje obim i rokove.",
      },
      {
        q: "Koliko ljudi možete da obezbedite?",
        a: "4 do 6 ljudi odmah, do 12 srednjoročno. Cele timove za remonte planiramo sa vama unapred.",
      },
      {
        q: "Ko uređuje A1 i prijavu upućivanja?",
        a: "Mi. Obrasci A1 i prijava u zemlji rada su uređeni pre nego što tim otputuje.",
      },
      {
        q: "Kako obračunavate rad?",
        a: "Po odrađenim satima (režija) ili kao paušal, odnosno jediničnu cenu za dogovoren paket radova.",
      },
      {
        q: "Da li tim donosi alat i ima smeštaj?",
        a: "Tim dolazi sa sopstvenim alatom i opremom. Smeštaj i prevoz organizujemo mi.",
      },
      {
        q: "Da li imate VCA?",
        a: "Ne. Imamo SCC, EN 1090 EXC4 i atestirane zavarivače po DIN EN ISO 9606-1.",
      },
      {
        q: "U kojim zemljama radite?",
        a: "Do sada u Nemačkoj, Austriji, Belgiji i Švedskoj. Sedište nam je u Lenartu u Sloveniji.",
      },
      {
        q: "Koliko brzo dobijamo ponudu?",
        a: "Odgovaramo u roku od jednog radnog dana, sa predlogom tima i načinom obračuna.",
      },
    ],
  },
  contact: {
    tag: "Kontakt",
    title: "Upit za vaše gradilište",
    personLabel: "Vaša kontakt osoba",
    personRole: "Direktor",
    emailLabel: "E-pošta",
    phoneLabel: "Telefon",
    whatsapp: "WhatsApp",
    formTitle: "Obrazac za upit",
    formText: "Sa lokacijom, obimom, početkom radova i brojem ljudi možemo da pripremimo ponudu. Odgovaramo u roku od jednog radnog dana.",
    fields: {
      name: "Ime i prezime",
      company: "Firma",
      email: "E-pošta",
      phone: "Telefon",
      site: "Lokacija gradilišta",
      start: "Početak radova",
      people: "Broj ljudi",
      model: "Model",
      scope: "Obim radova",
    },
    models: ["Tim po satu", "Ceo paket radova"],
    consent: "Slažem se da Monting Plus čuva moje podatke radi obrade upita.",
    submit: "Pošaljite upit",
  },
  footer: {
    contact: "Kontakt",
    pages: "Stranice",
    company: "Firma",
    legal: "Pravno obaveštenje",
    country: "Slovenija",
    photoNote: "Fotografije su privremene, dok ne objavimo sopstvene fotografije sa gradilišta.",
  },
  pages: {
    services: {
      tag: "Usluge",
      meta: "Usluge",
      title: "Montaža čeličnih konstrukcija, transportnih sistema i industrijskih postrojenja",
      text: "Sopstveni timovi sa poslovođom na terenu, kao pojačanje vašeg gradilišta ili kao izvođač celog paketa radova.",
      items: [
        {
          title: "Montaža čeličnih konstrukcija",
          text: "Teške čelične konstrukcije, hale, platforme i noseće konstrukcije po EN 1090, do klase izvođenja EXC4.",
          points: ["EN 1090 EXC4", "Vijčani spojevi i zavarivanje", "Platforme, stepeništa, ograde"],
        },
        {
          title: "Transportni sistemi",
          text: "Trakasti transporteri i sistemi za tok materijala, od noseće konstrukcije do poravnate i predate trake.",
          points: ["Trakasti transporteri", "Noseće konstrukcije", "Poravnanje i primopredaja"],
        },
        {
          title: "Industrijske montaže",
          text: "Montaža postrojenja i mašina, industrijske platforme i prepravke postojećih linija.",
          points: ["Montaža postrojenja", "Industrijske platforme", "Prepravke linija"],
        },
        {
          title: "Remonti i zastoji",
          text: "Celi timovi za planirane zastoje pogona i hitne radove, gde se računa svaki sat.",
          points: ["Planirani remonti", "Zastoji pogona", "Hitni radovi"],
        },
        {
          title: "Zavarivanje",
          text: "Atestirani zavarivači po DIN EN ISO 9606-1 za konstrukcije, remonte i montažu na terenu.",
          points: ["DIN EN ISO 9606-1", "Konstrukcijsko zavarivanje", "Zavarivanje na gradilištu"],
        },
        {
          title: "Ventilacija i klimatizacija",
          text: "Industrijski kanali, ventilacioni sistemi i klima komore.",
          points: ["Industrijski kanali", "Ventilacioni sistemi", "Klima komore"],
        },
      ],
    },
    projects: {
      tag: "Reference",
      meta: "Reference",
      title: "Projekti na kojima su radili naši timovi",
      text: "Vrsta projekta, obim i uloga tima. Podatke naručilaca objavljujemo samo kada to dozvole.",
    },
    about: {
      tag: "O nama",
      meta: "O nama",
      title: "Montažna firma iz Slovenije sa sopstvenim timovima za gradilišta širom Evrope",
      text: "Sedište nam je u Lenartu u Sloveniji. Na gradilišta u inostranstvu šaljemo sopstvene montere i zavarivače, koje vodi naš poslovođa.",
      statement:
        "Nismo agencija za ustupanje radnika. Na gradilište dolazimo kao organizovan tim, sa poslovođom, alatom i odgovornošću za svoj deo posla.",
      facts: [
        { value: "25", label: "Stalno zaposlenih montera i zavarivača" },
        { value: "14 godina", label: "Rada u inostranstvu ima naš šef gradilišta" },
        { value: "650 t", label: "Čelične konstrukcije na jednom projektu" },
        { value: "4 zemlje", label: "Nemačka, Austrija, Belgija, Švedska" },
      ],
      teamTag: "Tim",
      teamTitle: "Ljudi koji dolaze na vaše gradilište",
      team: [
        { title: "Šef gradilišta", text: "14 godina industrijske montaže u inostranstvu. Usklađuje se direktno sa vašim rukovodiocem projekta." },
        { title: "Poslovođe", text: "Govore nemački i vode rad, bezbednost i izveštavanje na gradilištu." },
        { title: "Monteri i zavarivači", text: "Stalan tim, uigran na industrijskim gradilištima. Zavarivači atestirani po ISO 9606-1." },
      ],
      chainTag: "Rukovođenje",
      chainTitle: "Ko kome podnosi izveštaj na gradilištu",
      chain: ["Rukovodilac projekta naručioca", "Šef gradilišta Monting Plus", "Poslovođe", "Monteri i zavarivači"],
      industriesTag: "Industrije",
      industriesTitle: "Pogoni u kojima radimo",
      industries: [
        { title: "Industrija cementa", text: "Montaže i remonti u cementarama." },
        { title: "Industrija kreča", text: "Rad u vrućim i prašnjavim okruženjima." },
        { title: "Hemijska industrija", text: "Usklađena montaža u regulisanim pogonima." },
        { title: "Energetika", text: "Čelične konstrukcije, kanali i tehnički sistemi." },
        { title: "Prerada drveta", text: "Transportni sistemi i industrijska postrojenja." },
        { title: "Teška industrija", text: "Timovi za zahtevne projekte širom Evrope." },
      ],
    },
    legal: {
      tag: "Pravno obaveštenje",
      meta: "Pravno obaveštenje",
      title: "Pravno obaveštenje i podaci o firmi",
      text: `Podaci o firmi ${companyName} za poslovne partnere.`,
      rows: [
        { label: "Firma", value: companyName },
        { label: "Adresa", value: `${street}\n${town}\nSlovenija` },
        { label: "Direktor", value: sharedContact.managingDirector },
        { label: "Telefon", value: sharedContact.phone },
        { label: "E-pošta", value: sharedContact.email },
        { label: "PIB za PDV", value: vatNumber },
        { label: "Registarski sud", value: "Okružni sud u Mariboru (Okrožno sodišče Maribor)" },
        { label: "Matični broj", value: "Čeka zvaničnu potvrdu" },
      ],
    },
  },
};
