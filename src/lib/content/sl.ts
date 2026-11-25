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
  eyebrow: "Industrijska montaža po Evropi",
  title:
    "Jeklene konstrukcije, transportni sistemi in industrijska montaža za Nemčijo, Avstrijo in Benelux",
  subtitle:
    "Lastni monterji in varilci z nemško govorečim vodjo ekipe. Okrepimo vaše gradbišče ali prevzamemo celoten sklop del – od jeklene konstrukcije do zmontirane transportne linije.",
  primaryCta: "Pošlji povpraševanje",
  secondaryCta: "Oglej si reference",
  heroCrewCta: "Potrebujem ekipo",
  heroPackageCta: "Oddam celoten sklop",
  photoNote: "Fotografije so ponazoritve, ustvarjene z umetno inteligenco, dokler ne objavimo lastnih fotografij z gradbišč.",
  menuLabel: "Meni",
  disciplinesLabel: "Področja dela",
  phases: ["Planiranje", "Inženiring", "Izdelava", "Montaža", "Predaja"],
  trust: [
    "25 lastnih monterjev in varilcev",
    "Nemško govoreči vodje ekip",
    "EN 1090 EXC4",
    "SCC",
    "Varilci po ISO 9606-1",
    "DE · AT · BE · SE",
  ],
  stats: [
    { title: "25", text: "lastnih monterjev in varilcev" },
    { title: "650 t", text: "jeklene konstrukcije na enem projektu" },
    { title: "EXC4", text: "izvedbeni razred po EN 1090" },
    { title: "4 države", text: "projekti v Nemčiji, Avstriji, Belgiji in na Švedskem" },
  ],
  whyTitle: "Zakaj nas naročniki najamejo",
  whyIntro:
    "Nismo agencija za posredovanje delavcev. Na gradbišče pridemo kot organizirana ekipa – z vodjo, orodjem in odgovornostjo za svoj del.",
  why: [
    {
      title: "Stalna ekipa",
      text: "Stalni monterji in varilci namesto ljudi, ki se menjajo – uigrani na industrijskih gradbiščih.",
    },
    {
      title: "Vodenje na terenu",
      text: "Vsaka ekipa ima nemško govorečega vodjo, ki se neposredno usklajuje z vašim vodstvom gradbišča.",
    },
    {
      title: "Hitra mobilizacija",
      text: "4–6 ljudi na kratek rok, do 12 za daljše projekte, celotne ekipe za shutdowne.",
    },
  ],
  modelsTitle: "Dva načina sodelovanja",
  modelsIntro:
    "Potrebujete okrepitev na svojem gradbišču ali izvajalca, ki prevzame zaključen sklop del? Oboje je mogoče.",
  models: [
    {
      title: "Montažna ekipa po urah",
      text: "Uigrana ekipa z lastnim vodjo dela po vaših načrtih in terminskem planu. Obračunamo opravljene ure.",
      items: ["4 do 12 monterjev in varilcev", "lasten vodja ekipe", "obračun po urah (režija)"],
    },
    {
      title: "Prevzem celotnega sklopa",
      text: "Prevzamemo montažo jeklene konstrukcije, transportne linije ali drugega zaključenega sklopa – z dogovorjenim obsegom, rokom in ceno.",
      items: ["dogovorjen obseg del", "pavšalna ali enotna cena", "odgovornost za izvedbo"],
    },
  ],
  contractorEyebrow: "Za glavne izvajalce in EPC",
  contractorTitle: "Vključimo se v vašo projektno strukturo",
  contractorText:
    "Naš vodja gradbišča samostojno vodi ljudi, varnost in izvedbo ter poroča neposredno vašemu vodji projekta. Vi se ukvarjate s projektom, ne z organizacijo ekipe.",
  servicesTitle: "Kaj montiramo",
  servicesIntro:
    "Jeklene konstrukcije, transportne sisteme in industrijske naprave – v cementni, kemični, energetski in lesnopredelovalni industriji.",
  services: [
    {
      title: "Montaža jeklenih konstrukcij",
      text: "Montaža težkih jeklenih konstrukcij, hal, platform in nosilnih konstrukcij po EN 1090.",
      items: ["EN 1090 EXC4", "vijačenje in varjenje", "platforme, stopnice, ograje"],
    },
    {
      title: "Transportni sistemi",
      text: "Montaža transporterjev, transportne tehnike in sistemov za pretok materiala – od nosilne konstrukcije do poravnane linije.",
      items: ["transporterji", "nosilne konstrukcije", "poravnava in predaja"],
    },
    {
      title: "Industrijska montaža",
      text: "Montaža obratov in naprav, industrijske platforme ter predelave obstoječih linij.",
      items: ["montaža naprav", "industrijske platforme", "predelave"],
    },
    {
      title: "Shutdowni in remonti",
      text: "Ekipe za načrtovane zaustavitve in nujna dela, kjer šteje vsaka ura.",
      items: ["vzdrževalni zastoji", "turnaround", "nujne intervencije"],
    },
    {
      title: "Varjenje",
      text: "Certificirani varilci po DIN EN ISO 9606-1 za konstrukcije, remonte in montažo na terenu.",
      items: ["ISO 9606-1", "konstrukcijsko varjenje", "varjenje na terenu"],
    },
    {
      title: "HVAC in ventilacija",
      text: "Industrijski kanali, prezračevalni sistemi in naprave za obdelavo zraka.",
      items: ["industrijski kanali", "prezračevalni sistemi", "AHU naprave"],
    },
  ],
  processTitle: "Od povpraševanja do predaje",
  processIntro: "Pet korakov, jasno razdeljenih med vas in nas.",
  process: [
    { title: "Povpraševanje", text: "Pošljete lokacijo, obseg del, termin in potrebno število ljudi." },
    { title: "Ponudba", text: "V enem delovnem dnevu odgovorimo s predlogom ekipe in načina obračuna." },
    { title: "Mobilizacija", text: "Uredimo dokumente za napotitev, nastanitev, orodje in prihod ekipe." },
    { title: "Izvedba", text: "Naš vodja vodi ekipo in varnost ter poroča vašemu vodji projekta." },
    { title: "Predaja", text: "Zaključimo dela, pospravimo delovišče in predamo dokumentacijo." },
  ],
  workflowTitle: "Kako delamo",
  workflowText:
    "Delujemo kot podizvajalec v naročnikovi projektni hierarhiji. Naš vodja organizira ljudi, izvedbo in varnost na terenu.",
  workflow: [
    "Projektni vodja naročnika",
    "Vodja gradbišča Monting Plus",
    "Vodje ekip",
    "Monterji in varilci",
  ],
  includedTitle: "Kaj prinese vsaka ekipa",
  includedIntro:
    "Dobite delujočo ekipo, ne seznama imen. Vse spodaj je urejeno, preden ekipa pride na gradbišče.",
  included: [
    "Nemško govoreč vodja ekipe",
    "Lastno orodje in delovna oprema",
    "Obrazci A1 in prijava napotitve",
    "Zavarovanje odgovornosti",
    "Urejena nastanitev in prevoz",
    "SCC in osebna varovalna oprema",
  ],
  certificationsTitle: "Certifikati in dokazila",
  certificationsIntro:
    "Dokumentacija za projekte v Nemčiji, Avstriji, Beneluksu in drugod – na zahtevo jo pošljemo pred začetkom del.",
  certifications: [
    "EN 1090 (EXC4)",
    "SCC",
    "Certifikati varilcev (DIN EN ISO 9606-1)",
    "Certifikat za reševalca",
    "OZO za delo na višini",
    "Dokazilo o zavarovanju",
    "Potrdilo o davčni oprostitvi",
    "Obrazci A1",
  ],
  downloads: [
    "EN 1090 PDF",
    "SCC PDF",
    "Certifikati varilcev",
    "OZO",
    "Dokazilo o zavarovanju",
    "Potrdilo o davčni oprostitvi",
  ],
  teamTitle: "Lastna ekipa z jasnim vodenjem",
  teamIntro:
    "Zaupanje gradimo z organizacijo: senior foreman, vodje ekip ter izkušeni monterji in varilci.",
  team: [
    { title: "Senior foreman", text: "14 let mednarodnih izkušenj v industrijski montaži." },
    { title: "Vodje ekip", text: "Nemško govoreča koordinacija neposredno na gradbišču." },
    { title: "Monterji in varilci", text: "Izkušeni strokovnjaki za zahtevne industrijske montaže." },
  ],
  projectsTitle: "Reference",
  projectsIntro:
    "Prikažemo vrsto projekta, obseg in vlogo ekipe, občutljive podatke naročnikov pa varujemo.",
  projects: [
    {
      title: "Cementna industrija — Nemčija",
      meta: "12 monterjev in varilcev",
      items: ["montaža jeklenih konstrukcij", "650 t jeklene konstrukcije", "vgradnja toplotnega izmenjevalnika"],
    },
    {
      title: "Industrijska ventilacija — Nemčija",
      meta: "med zaustavitvijo obrata",
      items: ["HVAC sistemi", "industrijski kanali", "koordinacija v zastoju"],
    },
    {
      title: "Airinotec — industrijska ventilacija",
      meta: "referenčni projekt",
      items: ["industrijska ventilacija", "montaža", "izvedba na terenu"],
    },
    {
      title: "Binderholz — lesnopredelovalna industrija",
      meta: "referenčni projekt",
      items: ["industrijska montaža", "izvedba", "koordinacija na terenu"],
    },
  ],
  availabilityTitle: "Razpoložljive ekipe",
  availabilityIntro: "Za kratkoročne potrebe, srednjeročne montaže in večje shutdown projekte.",
  availability: [
    { title: "Kratkoročno", text: "4–6 monterjev in varilcev" },
    { title: "Srednjeročno", text: "do 12 ljudi" },
    { title: "Shutdowni", text: "celotne izvedbene ekipe" },
  ],
  finalTitle: "Potrebujete montažno ekipo ali izvajalca za celoten sklop?",
  finalText:
    "Pošljite lokacijo, obseg in termin. V enem delovnem dnevu odgovorimo s predlogom ekipe.",
};

export const sl: SiteContent = {
  meta: {
    title: "Monting Plus | Montaža jeklenih konstrukcij in transportnih sistemov",
    description:
      "Lastne montažne ekipe z vodjo na terenu za jeklene konstrukcije, transportne sisteme in industrijsko montažo v Nemčiji, Avstriji in Beneluksu.",
    keywords: [
      "montaža jeklenih konstrukcij",
      "industrijska montaža",
      "transportni sistemi",
      "montažne ekipe",
      "remonti",
      "EN 1090",
    ],
  },
  nav: {
    quote: "Povpraševanje",
    items: [
      { href: "/about", label: "O podjetju" },
      { href: "/services", label: "Storitve" },
      { href: "/certifications", label: "Certifikati" },
      { href: "/projects", label: "Reference" },
      { href: "/contact", label: "Kontakt" },
      { href: "/legal", label: "Pravni podatki" },
    ],
  },
  contact: {
    ...sharedContact,
    address: "Krajgerjeva ulica 19D, 2230 Lenart v Slov. Goricah, Slovenija",
    vat: `ID za DDV: ${vatNumber}`,
    registerCourt: "Okrožno sodišče Maribor",
    registrationNumber: "Čaka na uradno potrditev",
    response: "Odgovorimo v enem delovnem dnevu.",
  },
  form: {
    title: "Hitro povpraševanje",
    description: "Pošljite osnovne podatke o projektu in potrebni ekipi.",
    submit: "Pošlji povpraševanje",
    projectTypes: [
      "Montaža jeklenih konstrukcij",
      "Transportni sistemi",
      "Industrijska montaža",
      "Shutdown / remont",
      "Varjenje",
      "HVAC / ventilacija",
    ],
    fields: {
      name: "Ime",
      company: "Podjetje",
      country: "Država",
      email: "E-pošta",
      phone: "Telefon",
      projectType: "Vrsta projekta",
      workforce: "Velikost ekipe",
      startDate: "Predviden začetek",
    },
  },
  home,
  pages: {
    services: {
      eyebrow: "Storitve",
      title: "Jeklene konstrukcije, transportni sistemi in industrijska montaža",
      description:
        "Lastne ekipe z vodjo na terenu – kot okrepitev vašega gradbišča ali kot izvajalec celotnega sklopa del.",
      cards: home.services,
      ctaTitle: "Načrtujete projekt?",
      ctaText: "Pošljite termin, lokacijo in potrebno velikost ekipe.",
    },
    industries: {
      eyebrow: "Industrije",
      title: "Pripravljeni za zahtevne industrijske sektorje",
      description: "Podpiramo obrate, kjer so varnost, koordinacija in zanesljiva ekipa ključni.",
      cards: toCards([
        ["Cementna industrija", "Montaže in remonti v cementarnah."],
        ["Apnena industrija", "Delo v vročih in prašnih industrijskih okoljih."],
        ["Kemična industrija", "Koordinirana montaža v reguliranih obratih."],
        ["Energetika", "Jeklene konstrukcije, kanali in tehnični sistemi."],
        ["Lesna predelava", "Transportni sistemi in industrijske instalacije."],
        ["Težka industrija", "Ekipe za kompleksne evropske projekte."],
      ]),
      ctaTitle: "Je vaš projekt primeren?",
      ctaText: "Hitro ocenimo, katera struktura ekipe je smiselna.",
    },
    certifications: {
      eyebrow: "Skladnost",
      title: "Certifikati, varnostna dokumentacija in napotitev",
      description:
        "Dokumentacija za podizvajalske projekte v Nemčiji, Avstriji, Beneluksu in širše.",
      cards: certificationCards(home.certifications, "Pripravljeno za pregled pred začetkom projekta."),
      ctaTitle: "Zahtevajte dokumente",
      ctaText: "PDF-ji in varnostne mape so na voljo glede na projekt.",
    },
    projects: {
      eyebrow: "Reference",
      title: "Projekti iz težke industrije",
      description:
        "Izseki iz montaže jeklenih konstrukcij, HVAC in shutdown projektov brez občutljivih podatkov naročnikov.",
      cards: projectCards(home.projects),
      ctaTitle: "Podoben obseg?",
      ctaText: "Pogovorimo se o obsegu, ekipi in mobilizaciji.",
    },
    team: {
      eyebrow: "Ekipa",
      title: "Lastni strokovnjaki z vodenjem na terenu",
      description:
        "Struktura senior foreman, vodje ekip, monterji in varilci razbremeni organizacijo naročnika.",
      cards: home.team,
      ctaTitle: "Zahtevajte profil ekipe",
      ctaText: "Predstavimo razpoložljive velikosti ekip in kvalifikacije.",
    },
    about: {
      eyebrow: "O nas",
      title: "Montažni partner iz Slovenije za Evropo",
      description:
        "Monting Plus pomeni jasno vodenje, certificirano delo in zanesljivo vključitev v industrijske projekte.",
      cards: home.why,
      ctaTitle: "Pogovorimo se o projektu",
      ctaText: "Velikost ekipe in vodenje prilagodimo vaši strukturi gradbišča.",
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Hitro povpraševanje za montažne ekipe",
      description: "Telefon, WhatsApp, e-pošta ali kratek obrazec – kar vam je najhitreje.",
      cards: contactCards({ phone: "Telefon", whatsapp: "WhatsApp", email: "E-pošta" }),
      ctaTitle: "Preverite razpoložljivost",
      ctaText: "Odgovor v enem delovnem dnevu.",
    },
    legal: {
      eyebrow: "Pravni podatki",
      title: "Pravni podatki in podatki o podjetju",
      description: `Pravni podatki podjetja ${companyName} za poslovne partnerje po Evropi.`,
      cards: legalCards({
        company: "Podjetje",
        country: "Slovenija",
        director: "Direktor",
        contact: "Kontakt",
        vat: "ID za DDV",
        court: "Registrsko sodišče",
        courtName: "Okrožno sodišče Maribor",
        registration: "Matična številka",
        registrationValue: "Čaka na uradno potrditev",
      }),
      ctaTitle: "Vprašanja o dokumentaciji?",
      ctaText: "Kontaktirajte nas za aktualno dokumentacijo podjetja in projektov.",
    },
  },
  footer: {
    company: companyName,
    legal: "Pravni podatki",
    downloads: "Prenosi",
    certifications: "Certifikati",
    contact: "Kontakt",
    copyright,
  },
};
