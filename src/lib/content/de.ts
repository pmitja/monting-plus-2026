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
  eyebrow: "Industriemontage in Europa",
  title: "Stahlbau, Fördertechnik und Industriemontage für Deutschland, Österreich und Benelux",
  subtitle:
    "Eigene Monteure und Schweißer mit deutschsprachigem Vorarbeiter. Wir verstärken Ihre Baustelle oder übernehmen ein komplettes Gewerk – vom Stahlbau bis zur montierten Förderanlage.",
  primaryCta: "Anfrage senden",
  secondaryCta: "Referenzen ansehen",
  heroCrewCta: "Kolonne anfragen",
  heroPackageCta: "Gewerk vergeben",
  photoNote: "Die Fotos sind KI-generierte Illustrationen, bis eigene Baustellenfotos veröffentlicht sind.",
  menuLabel: "Menü",
  disciplinesLabel: "Leistungsbereiche",
  phases: ["Planung", "Engineering", "Fertigung", "Montage", "Übergabe"],
  trust: [
    "25 eigene Monteure und Schweißer",
    "Deutschsprachige Vorarbeiter",
    "EN 1090 EXC4",
    "SCC",
    "Schweißer nach ISO 9606-1",
    "DE · AT · BE · SE",
  ],
  stats: [
    { title: "25", text: "eigene Monteure und Schweißer" },
    { title: "650 t", text: "Stahlbau in einem Projekt" },
    { title: "EXC4", text: "Ausführungsklasse nach EN 1090" },
    { title: "4 Länder", text: "Projekte in Deutschland, Österreich, Belgien und Schweden" },
  ],
  whyTitle: "Warum Auftraggeber mit uns arbeiten",
  whyIntro:
    "Wir sind keine Personalvermittlung. Wir kommen als organisierte Montagekolonne auf die Baustelle – mit Vorarbeiter, Werkzeug und Verantwortung für unser Gewerk.",
  why: [
    {
      title: "Feste Mannschaft",
      text: "Feste Monteure und Schweißer statt wechselnder Leute – eingespielt auf Industriebaustellen.",
    },
    {
      title: "Führung vor Ort",
      text: "Jede Kolonne hat einen deutschsprachigen Vorarbeiter, der sich direkt mit Ihrer Bauleitung abstimmt.",
    },
    {
      title: "Schnelle Mobilisierung",
      text: "4–6 Personen kurzfristig, bis zu 12 für längere Projekte, komplette Teams für Stillstände.",
    },
  ],
  modelsTitle: "Zwei Wege der Zusammenarbeit",
  modelsIntro:
    "Sie brauchen Verstärkung auf Ihrer Baustelle oder einen Nachunternehmer für ein abgeschlossenes Gewerk? Beides ist möglich.",
  models: [
    {
      title: "Montagekolonne auf Stundenbasis",
      text: "Eingespieltes Team mit eigenem Vorarbeiter, das nach Ihren Plänen und Ihrem Terminplan arbeitet. Abgerechnet werden die geleisteten Stunden.",
      items: ["4 bis 12 Monteure und Schweißer", "eigener Vorarbeiter", "Abrechnung nach Stunden (Regie)"],
    },
    {
      title: "Komplettes Gewerk",
      text: "Wir übernehmen die Montage einer Stahlkonstruktion, einer Förderanlage oder eines anderen abgeschlossenen Gewerks – mit vereinbartem Umfang, Termin und Preis.",
      items: ["vereinbarter Leistungsumfang", "Pauschal- oder Einheitspreis", "Verantwortung für die Ausführung"],
    },
  ],
  contractorEyebrow: "Für Generalunternehmer und EPC",
  contractorTitle: "Wir fügen uns in Ihre Projektstruktur ein",
  contractorText:
    "Unser Bauleiter führt Personal, Arbeitssicherheit und Ausführung eigenständig und berichtet direkt an Ihren Projektleiter. Sie kümmern sich um das Projekt, nicht um die Organisation der Kolonne.",
  servicesTitle: "Was wir montieren",
  servicesIntro:
    "Stahlkonstruktionen, Fördertechnik und Industrieanlagen – in Zement-, Chemie-, Energie- und Holzindustrie.",
  services: [
    {
      title: "Stahlbaumontage",
      text: "Montage schwerer Stahlkonstruktionen, Hallen, Bühnen und Tragkonstruktionen nach EN 1090.",
      items: ["EN 1090 EXC4", "Schrauben und Schweißen", "Bühnen, Treppen, Geländer"],
    },
    {
      title: "Fördertechnik",
      text: "Montage von Förderbändern, Fördertechnik und Materialflusssystemen – von der Tragkonstruktion bis zur ausgerichteten Anlage.",
      items: ["Förderbänder", "Tragkonstruktionen", "Ausrichten und Übergabe"],
    },
    {
      title: "Industriemontage",
      text: "Anlagen- und Maschinenmontage, Industriebühnen und Umbauten bestehender Linien.",
      items: ["Anlagenmontage", "Industriebühnen", "Umbauten"],
    },
    {
      title: "Stillstände und Revisionen",
      text: "Teams für geplante Stillstände und dringende Einsätze, bei denen jede Stunde zählt.",
      items: ["Revisionen", "Turnarounds", "Notfalleinsätze"],
    },
    {
      title: "Schweißen",
      text: "Geprüfte Schweißer nach DIN EN ISO 9606-1 für Stahlbau, Revisionen und Montage vor Ort.",
      items: ["ISO 9606-1", "Konstruktionsschweißen", "Schweißen auf der Baustelle"],
    },
    {
      title: "Lüftungs- und Klimatechnik",
      text: "Industrielle Kanäle, Lüftungsanlagen und Lüftungsgeräte (RLT).",
      items: ["Industriekanäle", "Lüftungsanlagen", "RLT-Geräte"],
    },
  ],
  processTitle: "Von der Anfrage bis zur Übergabe",
  processIntro: "Fünf Schritte, klar zwischen Ihnen und uns aufgeteilt.",
  process: [
    { title: "Anfrage", text: "Sie senden Einsatzort, Leistungsumfang, Termin und benötigte Personenzahl." },
    { title: "Angebot", text: "Innerhalb eines Werktages antworten wir mit Teamvorschlag und Abrechnungsart." },
    { title: "Mobilisierung", text: "Wir regeln Entsendeunterlagen, Unterkunft, Werkzeug und Anreise." },
    { title: "Ausführung", text: "Unser Vorarbeiter führt Team und Arbeitssicherheit und berichtet Ihrem Projektleiter." },
    { title: "Übergabe", text: "Wir schließen die Arbeiten ab, räumen den Arbeitsbereich und übergeben die Dokumentation." },
  ],
  workflowTitle: "So arbeiten wir",
  workflowText:
    "Wir arbeiten als Nachunternehmer in der Projekthierarchie des Auftraggebers. Unser Vorarbeiter organisiert Personal, Ausführung und Sicherheit vor Ort.",
  workflow: [
    "Projektleiter des Auftraggebers",
    "Bauleiter Monting Plus",
    "Vorarbeiter",
    "Monteure und Schweißer",
  ],
  includedTitle: "Was jede Kolonne mitbringt",
  includedIntro:
    "Sie bekommen ein arbeitsfähiges Team, keine Namensliste. Alles unten ist geregelt, bevor die Kolonne auf der Baustelle ankommt.",
  included: [
    "Deutschsprachiger Vorarbeiter",
    "Eigenes Werkzeug und Arbeitsausrüstung",
    "A1-Bescheinigungen und Entsendemeldung",
    "Betriebshaftpflichtversicherung",
    "Unterkunft und Anreise organisiert",
    "SCC und persönliche Schutzausrüstung",
  ],
  certificationsTitle: "Zertifikate und Nachweise",
  certificationsIntro:
    "Unterlagen für Projekte in Deutschland, Österreich, Benelux und darüber hinaus – auf Anfrage vor Arbeitsbeginn.",
  certifications: [
    "EN 1090 (EXC4)",
    "SCC",
    "Schweißerzertifikate (DIN EN ISO 9606-1)",
    "Ersthelfer- und Rettungsnachweis",
    "PSA gegen Absturz",
    "Versicherungsnachweis",
    "Freistellungsbescheinigung",
    "A1-Bescheinigungen",
  ],
  downloads: [
    "EN 1090 PDF",
    "SCC PDF",
    "Schweißerzertifikate",
    "PSA",
    "Versicherungsnachweis",
    "Freistellungsbescheinigung",
  ],
  teamTitle: "Eigene Mannschaft mit klarer Führung",
  teamIntro:
    "Vertrauen entsteht durch Organisation: Oberbauleiter, Vorarbeiter sowie erfahrene Monteure und Schweißer.",
  team: [
    { title: "Oberbauleiter", text: "14 Jahre internationale Erfahrung in der Industriemontage." },
    { title: "Vorarbeiter", text: "Deutschsprachige Koordination direkt auf der Baustelle." },
    { title: "Monteure und Schweißer", text: "Erfahrene Fachkräfte für anspruchsvolle Industriemontagen." },
  ],
  projectsTitle: "Referenzen",
  projectsIntro:
    "Wir zeigen Projektart, Umfang und Rolle des Teams und schützen sensible Daten unserer Auftraggeber.",
  projects: [
    {
      title: "Zementindustrie — Deutschland",
      meta: "12 Monteure und Schweißer",
      items: ["Stahlbaumontage", "650 t Stahlkonstruktion", "Einbau eines Wärmetauschers"],
    },
    {
      title: "Industrielüftung — Deutschland",
      meta: "während eines Anlagenstillstands",
      items: ["Lüftungstechnik", "Industriekanäle", "Koordination im Stillstand"],
    },
    {
      title: "Airinotec — Industrielüftung",
      meta: "Referenzprojekt",
      items: ["Industrielüftung", "Montage", "Ausführung vor Ort"],
    },
    {
      title: "Binderholz — Holzindustrie",
      meta: "Referenzprojekt",
      items: ["Industriemontage", "Ausführung", "Koordination vor Ort"],
    },
  ],
  availabilityTitle: "Verfügbare Teams",
  availabilityIntro: "Für kurzfristigen Bedarf, mittelfristige Montagen und größere Stillstände.",
  availability: [
    { title: "Kurzfristig", text: "4–6 Monteure und Schweißer" },
    { title: "Mittelfristig", text: "bis zu 12 Personen" },
    { title: "Stillstände", text: "komplette Ausführungsteams" },
  ],
  finalTitle: "Sie brauchen eine Montagekolonne oder einen Nachunternehmer für ein Gewerk?",
  finalText:
    "Senden Sie Einsatzort, Umfang und Termin. Innerhalb eines Werktages antworten wir mit einem Teamvorschlag.",
};

export const de: SiteContent = {
  meta: {
    title: "Monting Plus | Stahlbaumontage und Fördertechnik",
    description:
      "Eigene Montagekolonnen mit Vorarbeiter für Stahlbau, Fördertechnik und Industriemontage in Deutschland, Österreich und Benelux.",
    keywords: [
      "Stahlbaumontage",
      "Industriemontage",
      "Fördertechnik Montage",
      "Montagekolonne",
      "Nachunternehmer Stahlbau",
      "EN 1090",
    ],
  },
  nav: {
    quote: "Anfrage",
    items: [
      { href: "/", label: "Home" },
      { href: "/about", label: "Über uns" },
      { href: "/services", label: "Leistungen" },
      { href: "/certifications", label: "Zertifikate" },
      { href: "/projects", label: "Referenzen" },
      { href: "/contact", label: "Kontakt" },
      { href: "/legal", label: "Impressum" },
    ],
  },
  contact: {
    ...sharedContact,
    address: "Krajgerjeva ulica 19D, 2230 Lenart v Slov. Goricah, Slowenien",
    vat: `USt-IdNr.: ${vatNumber}`,
    registerCourt: "Bezirksgericht Maribor (Okrožno sodišče Maribor)",
    registrationNumber: "Amtliche Bestätigung ausstehend",
    response: "Antwort innerhalb eines Werktages.",
  },
  form: {
    title: "Schnellanfrage",
    description: "Senden Sie die wichtigsten Angaben zu Projekt und benötigtem Team.",
    submit: "Anfrage senden",
    projectTypes: [
      "Stahlbaumontage",
      "Fördertechnik",
      "Industriemontage",
      "Stillstand / Revision",
      "Schweißen",
      "Lüftung / RLT",
    ],
    fields: {
      name: "Name",
      company: "Firma",
      country: "Land",
      email: "E-Mail",
      phone: "Telefon",
      projectType: "Projektart",
      workforce: "Teamgröße",
      startDate: "Geplanter Beginn",
    },
  },
  home,
  pages: {
    services: {
      eyebrow: "Leistungen",
      title: "Stahlbau, Fördertechnik und Industriemontage",
      description:
        "Eigene Teams mit Vorarbeiter – als Verstärkung Ihrer Baustelle oder als Nachunternehmer für ein komplettes Gewerk.",
      cards: home.services,
      ctaTitle: "Projekt in Planung?",
      ctaText: "Senden Sie Termin, Einsatzort und benötigte Teamgröße.",
    },
    industries: {
      eyebrow: "Branchen",
      title: "Bereit für anspruchsvolle Industriebranchen",
      description: "Wir unterstützen Werke, in denen Sicherheit, Koordination und ein verlässliches Team entscheidend sind.",
      cards: toCards([
        ["Zementindustrie", "Montagen und Revisionen in Zementwerken."],
        ["Kalkindustrie", "Arbeit in heißen und staubigen Industrieumgebungen."],
        ["Chemische Industrie", "Koordinierte Montage in regulierten Anlagen."],
        ["Energie", "Stahlkonstruktionen, Kanäle und technische Systeme."],
        ["Holzindustrie", "Fördertechnik und Industrieinstallationen."],
        ["Schwerindustrie", "Teams für komplexe europäische Projekte."],
      ]),
      ctaTitle: "Passt Ihr Projekt?",
      ctaText: "Wir prüfen schnell, welche Teamstruktur sinnvoll ist.",
    },
    certifications: {
      eyebrow: "Compliance",
      title: "Zertifikate, Sicherheitsunterlagen und Entsendung",
      description:
        "Unterlagen für Nachunternehmerprojekte in Deutschland, Österreich, Benelux und darüber hinaus.",
      cards: certificationCards(home.certifications, "Vor Projektbeginn zur Prüfung bereit."),
      ctaTitle: "Unterlagen anfordern",
      ctaText: "PDFs und Sicherheitsmappen projektbezogen verfügbar.",
    },
    projects: {
      eyebrow: "Referenzen",
      title: "Projekte aus der Schwerindustrie",
      description:
        "Auszüge aus Stahlbau-, Lüftungs- und Stillstandsprojekten ohne sensible Kundendaten.",
      cards: projectCards(home.projects),
      ctaTitle: "Ähnlicher Umfang?",
      ctaText: "Sprechen wir über Umfang, Team und Mobilisierung.",
    },
    team: {
      eyebrow: "Team",
      title: "Eigene Fachkräfte mit Führung vor Ort",
      description:
        "Die Struktur aus Oberbauleiter, Vorarbeitern, Monteuren und Schweißern entlastet die Organisation des Auftraggebers.",
      cards: home.team,
      ctaTitle: "Teamprofil anfordern",
      ctaText: "Wir stellen verfügbare Teamgrößen und Qualifikationen vor.",
    },
    about: {
      eyebrow: "Über uns",
      title: "Montagepartner aus Slowenien für Europa",
      description:
        "Monting Plus steht für klare Führung, zertifizierte Arbeit und verlässliche Einbindung in Industrieprojekte.",
      cards: home.why,
      ctaTitle: "Sprechen wir über Ihr Projekt",
      ctaText: "Teamgröße und Führung passen wir Ihrer Baustellenstruktur an.",
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Schnellanfrage für Montagekolonnen",
      description: "Telefon, WhatsApp, E-Mail oder ein kurzes Formular – was für Sie am schnellsten ist.",
      cards: contactCards({ phone: "Telefon", whatsapp: "WhatsApp", email: "E-Mail" }),
      ctaTitle: "Verfügbarkeit prüfen",
      ctaText: "Antwort innerhalb eines Werktages.",
    },
    legal: {
      eyebrow: "Impressum",
      title: "Impressum und Unternehmensdaten",
      description: `Rechtliche Angaben der ${companyName} für Geschäftspartner in Europa.`,
      cards: legalCards({
        company: "Unternehmen",
        country: "Slowenien",
        director: "Geschäftsführer",
        contact: "Kontakt",
        vat: "USt-IdNr.",
        court: "Registergericht",
        courtName: "Bezirksgericht Maribor (Okrožno sodišče Maribor)",
        registration: "Registernummer",
        registrationValue: "Amtliche Bestätigung ausstehend",
      }),
      ctaTitle: "Fragen zu Unterlagen?",
      ctaText: "Kontaktieren Sie uns für aktuelle Unternehmens- und Projektunterlagen.",
    },
  },
  footer: {
    company: companyName,
    legal: "Rechtliche Angaben",
    downloads: "Downloads",
    certifications: "Zertifikate",
    contact: "Kontakt",
    copyright,
  },
};
