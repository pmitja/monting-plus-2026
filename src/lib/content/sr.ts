import {
  certificationCards,
  contactCards,
  copyright,
  companyName,
  legalCards,
  projectCards,
  sharedContact,
  toCards,
  vatNumber,
} from "./shared";
import type { SiteContent } from "./types";

const home: SiteContent["home"] = {
  eyebrow: "Industrijska montaža širom Evrope",
  title: "Čelične konstrukcije, transportni sistemi i industrijska montaža za Nemačku, Austriju i Beneluks",
  subtitle:
    "Sopstveni monteri i zavarivači sa vođom ekipe koji govori nemački. Ojačavamo vaše gradilište ili preuzimamo ceo paket radova – od čelične konstrukcije do montirane transportne linije.",
  primaryCta: "Pošalji upit",
  secondaryCta: "Pogledaj reference",
  heroCrewCta: "Treba mi ekipa",
  heroPackageCta: "Predajem ceo paket",
  photoNote: "Fotografije su ilustracije napravljene veštačkom inteligencijom, dok ne objavimo sopstvene fotografije sa gradilišta.",
  menuLabel: "Meni",
  disciplinesLabel: "Oblasti rada",
  phases: ["Planiranje", "Inženjering", "Izrada", "Montaža", "Primopredaja"],
  trust: [
    "25 sopstvenih montera i zavarivača",
    "Vođe ekipa koji govore nemački",
    "EN 1090 EXC4",
    "SCC",
    "Zavarivači po ISO 9606-1",
    "DE · AT · BE · SE",
  ],
  stats: [
    { title: "25", text: "sopstvenih montera i zavarivača" },
    { title: "650 t", text: "čelične konstrukcije na jednom projektu" },
    { title: "EXC4", text: "klasa izvođenja po EN 1090" },
    { title: "4 zemlje", text: "projekti u Nemačkoj, Austriji, Belgiji i Švedskoj" },
  ],
  whyTitle: "Zašto nas naručioci angažuju",
  whyIntro:
    "Nismo agencija za posredovanje radnika. Na gradilište dolazimo kao organizovana ekipa – sa vođom, alatom i odgovornošću za svoj deo posla.",
  why: [
    {
      title: "Stalna ekipa",
      text: "Stalni monteri i zavarivači umesto ljudi koji se menjaju – uigrani na industrijskim gradilištima.",
    },
    {
      title: "Vođenje na terenu",
      text: "Svaka ekipa ima vođu koji govori nemački i direktno se usklađuje sa vašim rukovodstvom gradilišta.",
    },
    {
      title: "Brza mobilizacija",
      text: "4–6 ljudi u kratkom roku, do 12 za duže projekte, kompletne ekipe za remonte.",
    },
  ],
  modelsTitle: "Dva načina saradnje",
  modelsIntro:
    "Treba vam pojačanje na sopstvenom gradilištu ili podizvođač koji preuzima zaokružen paket radova? Moguće je oboje.",
  models: [
    {
      title: "Montažna ekipa po satu",
      text: "Uigrana ekipa sa sopstvenim vođom radi po vašim crtežima i terminskom planu. Obračunavamo odrađene sate.",
      items: ["4 do 12 montera i zavarivača", "sopstveni vođa ekipe", "obračun po satu (režija)"],
    },
    {
      title: "Preuzimanje celog paketa",
      text: "Preuzimamo montažu čelične konstrukcije, transportne linije ili drugog zaokruženog paketa – sa dogovorenim obimom, rokom i cenom.",
      items: ["dogovoren obim radova", "paušalna ili jedinična cena", "odgovornost za izvođenje"],
    },
  ],
  contractorEyebrow: "Za glavne izvođače i EPC",
  contractorTitle: "Uklapamo se u vašu projektnu strukturu",
  contractorText:
    "Naš rukovodilac gradilišta samostalno vodi ljude, bezbednost i izvođenje i izveštava direktno vašeg rukovodioca projekta. Vi se bavite projektom, ne organizacijom ekipe.",
  servicesTitle: "Šta montiramo",
  servicesIntro:
    "Čelične konstrukcije, transportne sisteme i industrijska postrojenja – u industriji cementa, hemije, energetike i prerade drveta.",
  services: [
    {
      title: "Montaža čeličnih konstrukcija",
      text: "Montaža teških čeličnih konstrukcija, hala, platformi i nosećih konstrukcija po EN 1090.",
      items: ["EN 1090 EXC4", "spajanje vijcima i zavarivanje", "platforme, stepenice, ograde"],
    },
    {
      title: "Transportni sistemi",
      text: "Montaža transportera, transportne tehnike i sistema za tok materijala – od noseće konstrukcije do poravnate linije.",
      items: ["transporteri", "noseće konstrukcije", "poravnanje i primopredaja"],
    },
    {
      title: "Industrijska montaža",
      text: "Montaža postrojenja i mašina, industrijske platforme i prepravke postojećih linija.",
      items: ["montaža postrojenja", "industrijske platforme", "prepravke"],
    },
    {
      title: "Remonti i zastoji",
      text: "Ekipe za planirane zastoje i hitne radove, gde se računa svaki sat.",
      items: ["remontni zastoji", "turnaround", "hitne intervencije"],
    },
    {
      title: "Zavarivanje",
      text: "Sertifikovani zavarivači po DIN EN ISO 9606-1 za konstrukcije, remonte i montažu na terenu.",
      items: ["ISO 9606-1", "konstrukcijsko zavarivanje", "zavarivanje na terenu"],
    },
    {
      title: "HVAC i ventilacija",
      text: "Industrijski kanali, ventilacioni sistemi i klima komore.",
      items: ["industrijski kanali", "ventilacioni sistemi", "klima komore"],
    },
  ],
  processTitle: "Od upita do primopredaje",
  processIntro: "Pet koraka, jasno podeljenih između vas i nas.",
  process: [
    { title: "Upit", text: "Pošaljete lokaciju, obim radova, termin i potreban broj ljudi." },
    { title: "Ponuda", text: "U roku od jednog radnog dana odgovaramo predlogom ekipe i načina obračuna." },
    { title: "Mobilizacija", text: "Sređujemo dokumente za upućivanje, smeštaj, alat i dolazak ekipe." },
    { title: "Izvođenje", text: "Naš vođa vodi ekipu i bezbednost i izveštava vašeg rukovodioca projekta." },
    { title: "Primopredaja", text: "Završavamo radove, raščišćavamo radno mesto i predajemo dokumentaciju." },
  ],
  workflowTitle: "Kako radimo",
  workflowText:
    "Radimo kao podizvođač u projektnoj hijerarhiji naručioca. Naš vođa organizuje ljude, izvođenje i bezbednost na terenu.",
  workflow: [
    "Rukovodilac projekta naručioca",
    "Rukovodilac gradilišta Monting Plus",
    "Vođe ekipa",
    "Monteri i zavarivači",
  ],
  includedTitle: "Šta donosi svaka ekipa",
  includedIntro:
    "Dobijate ekipu koja radi, ne spisak imena. Sve ispod je sređeno pre nego što ekipa stigne na gradilište.",
  included: [
    "Vođa ekipe koji govori nemački",
    "Sopstveni alat i radna oprema",
    "A1 obrasci i prijava upućivanja",
    "Osiguranje od odgovornosti",
    "Organizovan smeštaj i prevoz",
    "SCC i lična zaštitna oprema",
  ],
  certificationsTitle: "Sertifikati i dokazi",
  certificationsIntro:
    "Dokumentacija za projekte u Nemačkoj, Austriji, Beneluksu i šire – na zahtev je šaljemo pre početka radova.",
  certifications: [
    "EN 1090 (EXC4)",
    "SCC",
    "Sertifikati zavarivača (DIN EN ISO 9606-1)",
    "Sertifikat za spasioca",
    "LZO za rad na visini",
    "Dokaz o osiguranju",
    "Potvrda o poreskom oslobođenju",
    "A1 obrasci",
  ],
  downloads: [
    "EN 1090 PDF",
    "SCC PDF",
    "Sertifikati zavarivača",
    "LZO",
    "Dokaz o osiguranju",
    "Potvrda o poreskom oslobođenju",
  ],
  teamTitle: "Sopstvena ekipa sa jasnim vođenjem",
  teamIntro:
    "Poverenje gradimo organizacijom: senior foreman, vođe ekipa i iskusni monteri i zavarivači.",
  team: [
    { title: "Senior foreman", text: "14 godina međunarodnog iskustva u industrijskoj montaži." },
    { title: "Vođe ekipa", text: "Koordinacija na nemačkom direktno na gradilištu." },
    { title: "Monteri i zavarivači", text: "Iskusni stručnjaci za zahtevne industrijske montaže." },
  ],
  projectsTitle: "Reference",
  projectsIntro:
    "Prikazujemo vrstu projekta, obim i ulogu ekipe, a osetljive podatke naručilaca čuvamo.",
  projects: [
    {
      title: "Industrija cementa — Nemačka",
      meta: "12 montera i zavarivača",
      items: ["montaža čeličnih konstrukcija", "650 t čelične konstrukcije", "ugradnja izmenjivača toplote"],
    },
    {
      title: "Industrijska ventilacija — Nemačka",
      meta: "tokom zastoja postrojenja",
      items: ["HVAC sistemi", "industrijski kanali", "koordinacija u zastoju"],
    },
    {
      title: "Airinotec — industrijska ventilacija",
      meta: "referentni projekat",
      items: ["industrijska ventilacija", "montaža", "izvođenje na terenu"],
    },
    {
      title: "Binderholz — drvoprerađivačka industrija",
      meta: "referentni projekat",
      items: ["industrijska montaža", "izvođenje", "koordinacija na terenu"],
    },
  ],
  availabilityTitle: "Raspoložive ekipe",
  availabilityIntro: "Za kratkoročne potrebe, srednjoročne montaže i veće remonte.",
  availability: [
    { title: "Kratkoročno", text: "4–6 montera i zavarivača" },
    { title: "Srednjoročno", text: "do 12 ljudi" },
    { title: "Remonti", text: "kompletne izvođačke ekipe" },
  ],
  finalTitle: "Treba vam montažna ekipa ili izvođač za ceo paket?",
  finalText:
    "Pošaljite lokaciju, obim i termin. U roku od jednog radnog dana odgovaramo predlogom ekipe.",
};

export const sr: SiteContent = {
  meta: {
    title: "Monting Plus | Montaža čeličnih konstrukcija i transportnih sistema",
    description:
      "Sopstvene montažne ekipe sa vođom na terenu za čelične konstrukcije, transportne sisteme i industrijsku montažu u Nemačkoj, Austriji i Beneluksu.",
    keywords: [
      "montaža čeličnih konstrukcija",
      "industrijska montaža",
      "transportni sistemi",
      "montažne ekipe",
      "remonti",
      "EN 1090",
    ],
  },
  nav: {
    quote: "Upit",
    items: [
      { href: "/", label: "Početna" },
      { href: "/about", label: "O nama" },
      { href: "/services", label: "Usluge" },
      { href: "/certifications", label: "Sertifikati" },
      { href: "/projects", label: "Reference" },
      { href: "/contact", label: "Kontakt" },
      { href: "/legal", label: "Pravni podaci" },
    ],
  },
  contact: {
    ...sharedContact,
    address: "Krajgerjeva ulica 19D, 2230 Lenart v Slov. Goricah, Slovenija",
    vat: `PIB za PDV: ${vatNumber}`,
    registerCourt: "Okrožno sodišče Maribor (Okružni sud Maribor)",
    registrationNumber: "Čeka zvaničnu potvrdu",
    response: "Odgovaramo u roku od jednog radnog dana.",
  },
  form: {
    title: "Brzi upit",
    description: "Pošaljite osnovne podatke o projektu i potrebnoj ekipi.",
    submit: "Pošalji upit",
    projectTypes: [
      "Montaža čeličnih konstrukcija",
      "Transportni sistemi",
      "Industrijska montaža",
      "Remont / zastoj",
      "Zavarivanje",
      "HVAC / ventilacija",
    ],
    fields: {
      name: "Ime",
      company: "Firma",
      country: "Država",
      email: "E-pošta",
      phone: "Telefon",
      projectType: "Vrsta projekta",
      workforce: "Veličina ekipe",
      startDate: "Planirani početak",
    },
  },
  home,
  pages: {
    services: {
      eyebrow: "Usluge",
      title: "Čelične konstrukcije, transportni sistemi i industrijska montaža",
      description:
        "Sopstvene ekipe sa vođom na terenu – kao pojačanje vašeg gradilišta ili kao izvođač celog paketa radova.",
      cards: home.services,
      ctaTitle: "Planirate projekat?",
      ctaText: "Pošaljite termin, lokaciju i potrebnu veličinu ekipe.",
    },
    industries: {
      eyebrow: "Industrije",
      title: "Spremni za zahtevne industrijske sektore",
      description: "Podržavamo postrojenja gde su bezbednost, koordinacija i pouzdana ekipa ključni.",
      cards: toCards([
        ["Industrija cementa", "Montaže i remonti u cementarama."],
        ["Industrija kreča", "Rad u vrućim i prašnjavim industrijskim okruženjima."],
        ["Hemijska industrija", "Koordinisana montaža u regulisanim postrojenjima."],
        ["Energetika", "Čelične konstrukcije, kanali i tehnički sistemi."],
        ["Prerada drveta", "Transportni sistemi i industrijske instalacije."],
        ["Teška industrija", "Ekipe za složene evropske projekte."],
      ]),
      ctaTitle: "Da li vaš projekat odgovara?",
      ctaText: "Brzo procenjujemo koja struktura ekipe ima smisla.",
    },
    certifications: {
      eyebrow: "Usklađenost",
      title: "Sertifikati, bezbednosna dokumentacija i upućivanje",
      description:
        "Dokumentacija za podizvođačke projekte u Nemačkoj, Austriji, Beneluksu i šire.",
      cards: certificationCards(home.certifications, "Spremno za pregled pre početka projekta."),
      ctaTitle: "Zatražite dokumente",
      ctaText: "PDF-ovi i bezbednosne fascikle dostupni su po projektu.",
    },
    projects: {
      eyebrow: "Reference",
      title: "Projekti iz teške industrije",
      description:
        "Izvodi iz projekata čeličnih konstrukcija, HVAC-a i remonta bez osetljivih podataka naručilaca.",
      cards: projectCards(home.projects),
      ctaTitle: "Sličan obim?",
      ctaText: "Razgovarajmo o obimu, ekipi i mobilizaciji.",
    },
    team: {
      eyebrow: "Ekipa",
      title: "Sopstveni stručnjaci sa vođenjem na terenu",
      description:
        "Struktura senior foreman, vođe ekipa, monteri i zavarivači rasterećuje organizaciju naručioca.",
      cards: home.team,
      ctaTitle: "Zatražite profil ekipe",
      ctaText: "Predstavljamo raspoložive veličine ekipa i kvalifikacije.",
    },
    about: {
      eyebrow: "O nama",
      title: "Montažni partner iz Slovenije za Evropu",
      description:
        "Monting Plus znači jasno vođenje, sertifikovan rad i pouzdano uključivanje u industrijske projekte.",
      cards: home.why,
      ctaTitle: "Razgovarajmo o projektu",
      ctaText: "Veličinu ekipe i vođenje prilagođavamo strukturi vašeg gradilišta.",
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Brzi upit za montažne ekipe",
      description: "Telefon, WhatsApp, e-pošta ili kratak obrazac – šta god vam je najbrže.",
      cards: contactCards({ phone: "Telefon", whatsapp: "WhatsApp", email: "E-pošta" }),
      ctaTitle: "Proverite raspoloživost",
      ctaText: "Odgovor u roku od jednog radnog dana.",
    },
    legal: {
      eyebrow: "Pravni podaci",
      title: "Pravni podaci i podaci o firmi",
      description: `Pravni podaci firme ${companyName} za poslovne partnere širom Evrope.`,
      cards: legalCards({
        company: "Firma",
        country: "Slovenija",
        director: "Direktor",
        contact: "Kontakt",
        vat: "PIB za PDV",
        court: "Registarski sud",
        courtName: "Okrožno sodišče Maribor (Okružni sud Maribor)",
        registration: "Matični broj",
        registrationValue: "Čeka zvaničnu potvrdu",
      }),
      ctaTitle: "Pitanja o dokumentaciji?",
      ctaText: "Kontaktirajte nas za aktuelnu dokumentaciju firme i projekata.",
    },
  },
  footer: {
    company: companyName,
    legal: "Pravni podaci",
    downloads: "Preuzimanja",
    certifications: "Sertifikati",
    contact: "Kontakt",
    copyright,
  },
};
