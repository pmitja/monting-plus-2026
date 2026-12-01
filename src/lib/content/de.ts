import { companyName, sharedContact, street, town, vatNumber } from "./shared";
import type { SiteCopy } from "./types";

export const de: SiteCopy = {
  meta: {
    title: "Montagekolonnen für Stahlbau und Industriemontage",
    description:
      "Eigene Kolonnen aus Monteuren und Schweißern mit deutschsprachigem Vorarbeiter für Stahlbau, Fördertechnik und Revisionen in Deutschland, Österreich, der Schweiz, Belgien und den Niederlanden.",
  },
  nav: {
    links: [
      { href: "/services", label: "Leistungen" },
      { href: "/projects", label: "Referenzen" },
      { href: "/about", label: "Unternehmen" },
    ],
    cta: "Anfrage senden",
    menu: "Menü öffnen",
    home: "Start",
  },
  hero: {
    tag: "Montagekolonnen aus Slowenien",
    title: "Eigene Kolonnen für Stahlbau, Fördertechnik und Industriemontage.",
    crew: "Kolonne anfragen",
    pack: "Gewerk vergeben",
    facts: [
      { label: "Zertifikate", lines: ["SCC", "DIN EN ISO 9606-1", "Arbeiten in der Höhe"] },
      { label: "Einsatz in", lines: ["DE · AT · CH", "BE · NL"] },
      { label: "Team", lines: ["25 Monteure und Schweißer", "4–6 Personen sofort"] },
    ],
  },
  field: {
    label: "Unser Team",
    lines: [
      "25 fest angestellte Monteure und Schweißer, die seit Jahren gemeinsam auf Baustellen arbeiten.",
      "Jede Kolonne kommt mit deutschsprachigem Vorarbeiter.",
    ],
  },
  areas: [
    {
      tag: "Stahlbau und Fördertechnik",
      title: "Von der Tragkonstruktion bis zum ausgerichteten Band.",
      text: "Wir montieren Stahlkonstruktionen, Förderanlagen, industrielle Lüftungsanlagen und Veranstaltungszelte und arbeiten bei Revisionen mit.",
      cta: { href: "/services", label: "Leistungen ansehen" },
      items: ["Stahlbaumontage", "Fördertechnik", "Industrie- und Anlagenmontage", "Industrielle Lüftungsanlagen", "Montage von Veranstaltungszelten"],
    },
    {
      tag: "Revisionen und Schweißen",
      title: "Komplette Kolonnen für Revisionen.",
      text: "Dazu stellen wir geprüfte Schweißer nach DIN EN ISO 9606-1 und Monteure für Lüftungstechnik.",
      cta: { href: "/projects", label: "Referenzen ansehen" },
      items: ["Revisionen und Stillstände", "Schweißen nach ISO 9606-1"],
    },
  ],
  refs: {
    tag: "Referenzen",
    title: "Baustellen, auf denen unsere Kolonnen gearbeitet haben",
    listLabel: "Projekte",
    all: "Alle Referenzen",
    prev: "Vorheriges Foto",
    next: "Nächstes Foto",
    items: [
      {
        key: "Stahlwerk",
        place: "Eisenhüttenstadt, Deutschland",
        title: "Austausch eines Kranbahnträgers im Stahlwerk",
        text: "Austausch eines 78 t schweren Kranbahnträgers im Stahlwerk, im Tandemhub mit zwei Mobilkranen.",
        facts: ["Kranbahnträger, 78 t", "Austausch im Stahlwerk", "Tandemhub mit zwei Mobilkranen"],
      },
      {
        key: "Zement",
        place: "Dotternhausen, Deutschland",
        title: "Prototyp-Kraftwerk im Zementwerk",
        text: "Bau eines Prototyp-Kraftwerks im Zementwerk: Montage von 850 t Stahlkonstruktion und eines 450 t schweren Wärmetauschers, mit 12 eigenen Monteuren und Schweißern.",
        facts: ["850 t Stahlkonstruktion", "450 t Wärmetauscher", "12 Monteure und Schweißer"],
      },
      {
        key: "Schwermetall",
        place: "Stolberg, Deutschland",
        title: "Austausch von Kranbahnträgern bei Schwermetall",
        text: "Austausch von Kranbahnträgern mit insgesamt 220 m Länge in der Produktionshalle von Schwermetall.",
        facts: ["220 m Kranbahnträger", "Demontage und Montage", "Arbeit von Hubarbeitsbühnen und Gerüsten"],
      },
      {
        key: "Aurubis",
        place: "Hamburg, Deutschland",
        title: "Einbau eines neuen Konverters bei Aurubis",
        text: "Einbau eines neuen Konverters in der Kupferhütte von Aurubis: Stahlkonstruktion und komplette Mechanik.",
        facts: ["Neuer Konverter", "Stahlkonstruktion", "Komplette Mechanik"],
      },
      {
        key: "Schwenk",
        place: "Allmendingen, Deutschland",
        title: "Kleineres Kraftwerk im Zementwerk Schwenk",
        text: "Bau eines kleineren Kraftwerks im Zementwerk Schwenk: Montage von 300 t Stahlkonstruktion und eines 200 t schweren Wärmetauschers mit der gesamten zugehörigen Mechanik.",
        facts: ["300 t Stahlkonstruktion", "200 t Wärmetauscher", "Gesamte zugehörige Mechanik"],
      },
    ],
  },
  models: [
    {
      label: "Innerhalb Ihrer Baustellenorganisation",
      title: "Kolonne pro Projekt",
      text: "Die Kolonne arbeitet nach Ihren Plänen und Ihrem Terminplan, Ihre Bauleitung gibt die Aufgaben vor. Wir arbeiten für ein einzelnes Projekt oder mit einem langfristigen, mehrjährigen Rahmenvertrag.",
      cta: "Kolonne anfragen",
      items: ["4–6 Personen sofort", "Bis 12 Personen mittelfristig", "Eigener Vorarbeiter", "Pro Projekt oder mehrjähriger Vertrag", "Komplette Teams für Revisionen"],
    },
    {
      label: "Vereinbarter Umfang, Termin und Preis",
      title: "Komplettes Gewerk",
      text: "Wir übernehmen die Montage einer Stahlkonstruktion, einer Förderanlage oder eines anderen abgeschlossenen Gewerks und haften für die Ausführung.",
      cta: "Gewerk vergeben",
      items: ["Pauschal- oder Einheitspreis", "Haftung für die Ausführung", "Werkvertrag, keine Arbeitnehmerüberlassung"],
    },
  ],
  specs: {
    tag: "Vor dem Einsatz",
    title: "Was wir regeln, bevor die Kolonne auf Ihre Baustelle kommt",
    rows: [
      { title: "Teamgröße", text: "4–6 Personen sofort, bis 12 mittelfristig, komplette Teams für Revisionen.", icon: "crew" },
      { title: "Führung", text: "Jede Kolonne hat einen deutschsprachigen Vorarbeiter. Unser Bauleiter hat 14 Jahre Auslandserfahrung.", icon: "lead" },
      { title: "Entsendung", text: "A1-Bescheinigungen und Entsendemeldung im Einsatzland, erledigt vor der Abreise.", icon: "papers" },
      { title: "Werkzeug und Ausrüstung", text: "Werkzeug und Ausrüstung können wir nach Absprache bereitstellen.", icon: "tools" },
      { title: "Unterkunft und Anreise", text: "Unterkunft und Anreise der Kolonne organisieren wir.", icon: "travel" },
    ],
  },
  faq: {
    tag: "Fragen",
    title: "Fragen zu Entsendung und Einsatz vor Ort",
    items: [
      {
        q: "Ist das Arbeitnehmerüberlassung?",
        a: "Nein. Wir arbeiten auf Werkvertrag oder als Nachunternehmer. Die Kolonne führt unser Vorarbeiter, Ihre Bauleitung legt Umfang und Termine fest.",
      },
      {
        q: "Wie viele Personen können Sie stellen?",
        a: "4 bis 6 Personen sofort, bis 12 mittelfristig. Komplette Teams für Revisionen planen wir mit Ihnen im Voraus.",
      },
      {
        q: "Wer kümmert sich um A1 und Entsendemeldung?",
        a: "Wir. A1-Bescheinigungen und die Meldung im Einsatzland sind erledigt, bevor die Kolonne abreist.",
      },
      {
        q: "Wie rechnen Sie ab?",
        a: "Pro Projekt oder über einen langfristigen, mehrjährigen Rahmenvertrag. Für ein komplettes Gewerk vereinbaren wir einen Pauschal- oder Einheitspreis.",
      },
      {
        q: "Bringt die Kolonne Werkzeug mit und hat sie eine Unterkunft?",
        a: "Die Kolonne hat kein eigenes Werkzeug und keine eigene Ausrüstung, beides können wir aber nach Absprache bereitstellen. Unterkunft und Anreise organisieren wir.",
      },
      {
        q: "Haben Sie VCA?",
        a: "Nein. Wir haben SCC, Schweißerprüfungen nach DIN EN ISO 9606-1 bei TÜV Rheinland, Schulungen für Arbeiten in der Höhe sowie Stapler-, Teleskopstapler- und Hebebühnenscheine.",
      },
      {
        q: "In welchen Ländern arbeiten Sie?",
        a: "In Deutschland, Österreich, der Schweiz, Belgien und den Niederlanden. Auch in Schweden haben wir bereits gearbeitet. Unser Sitz ist in Lenart, Slowenien.",
      },
      {
        q: "Wie schnell bekommen wir ein Angebot?",
        a: "Wir antworten innerhalb eines Werktages, mit Teamvorschlag und Abrechnungsart.",
      },
    ],
  },
  contact: {
    tag: "Kontakt",
    title: "Anfrage für Ihre Baustelle",
    personLabel: "Ihr Ansprechpartner",
    personRole: "Geschäftsführer",
    emailLabel: "E-Mail",
    phoneLabel: "Telefon",
    whatsapp: "WhatsApp",
    formTitle: "Anfrageformular",
    formText: "Mit Einsatzort, Umfang, Arbeitsbeginn und Personenzahl erstellen wir ein Angebot. Wir antworten innerhalb eines Werktages.",
    fields: {
      name: "Vor- und Nachname",
      company: "Firma",
      email: "E-Mail",
      phone: "Telefon",
      site: "Einsatzort",
      start: "Arbeitsbeginn",
      people: "Anzahl Personen",
      model: "Modell",
      scope: "Leistungsumfang",
    },
    models: ["Kolonne pro Projekt", "Komplettes Gewerk"],
    consent: "Ich bin einverstanden, dass Monting Plus meine Daten zur Bearbeitung der Anfrage speichert.",
    submit: "Anfrage senden",
  },
  footer: {
    contact: "Kontakt",
    pages: "Seiten",
    company: "Unternehmen",
    legal: "Impressum",
    country: "Slowenien",
    photoNote: "Die Fotos in den Referenz-Galerien sind eigene, die übrigen sind Platzhalter, bis weitere eigene Baustellenfotos veröffentlicht sind.",
  },
  pages: {
    services: {
      tag: "Leistungen",
      meta: "Leistungen",
      title: "Montage von Stahlkonstruktionen, Fördertechnik und Industrieanlagen",
      text: "Eigene Kolonnen mit Vorarbeiter vor Ort, als Verstärkung Ihrer Baustelle oder als Nachunternehmer für ein komplettes Gewerk.",
      items: [
        {
          title: "Stahlbaumontage",
          text: "Schwere Stahlkonstruktionen, Hallen, Bühnen und Tragkonstruktionen.",
          points: ["Hallen und Tragkonstruktionen", "Schrauben und Schweißen", "Bühnen, Treppen, Geländer"],
        },
        {
          title: "Fördertechnik",
          text: "Förderbänder und Materialflusssysteme, von der Tragkonstruktion bis zum ausgerichteten und übergebenen Band.",
          points: ["Bandförderer", "Tragkonstruktionen", "Ausrichten und Übergabe"],
        },
        {
          title: "Industriemontage",
          text: "Anlagen- und Maschinenmontage, Industriebühnen und Umbauten bestehender Linien.",
          points: ["Anlagenmontage", "Industriebühnen", "Umbauten von Linien"],
        },
        {
          title: "Revisionen und Stillstände",
          text: "Komplette Kolonnen für geplante Anlagenstillstände und dringende Einsätze, bei denen jede Stunde zählt.",
          points: ["Geplante Revisionen", "Anlagenstillstände", "Dringende Einsätze"],
        },
        {
          title: "Schweißen",
          text: "Geprüfte Schweißer nach DIN EN ISO 9606-1 für Stahlbau, Revisionen und Montage vor Ort.",
          points: ["DIN EN ISO 9606-1", "Konstruktionsschweißen", "Schweißen auf der Baustelle"],
        },
        {
          title: "Lüftungs- und Klimatechnik",
          text: "Industriekanäle, Lüftungsanlagen und raumlufttechnische Geräte.",
          points: ["Industriekanäle", "Lüftungsanlagen", "RLT-Geräte"],
        },
      ],
    },
    projects: {
      tag: "Referenzen",
      meta: "Referenzen",
      title: "Projekte, auf denen unsere Kolonnen gearbeitet haben",
      text: "Art des Projekts, Umfang und Rolle der Kolonne. Kundendaten nennen wir nur, wenn der Kunde zustimmt.",
    },
    about: {
      tag: "Unternehmen",
      meta: "Unternehmen",
      title: "Montageunternehmen aus Slowenien mit eigenen Kolonnen für Baustellen in Europa",
      text: "Unser Sitz ist in Lenart, Slowenien. Auf Baustellen im Ausland schicken wir eigene Monteure und Schweißer, geführt von unserem Vorarbeiter.",
      statement:
        "Wir sind keine Personalvermittlung. Wir kommen als organisierte Kolonne auf die Baustelle, mit Vorarbeiter und Verantwortung für unser Gewerk.",
      facts: [
        { value: "25", label: "Fest angestellte Monteure und Schweißer" },
        { value: "14 Jahre", label: "Auslandserfahrung unseres Bauleiters" },
        { value: "650 t", label: "Stahlkonstruktion in einem Projekt" },
        { value: "5 Länder", label: "Deutschland, Österreich, Schweiz, Belgien, Niederlande" },
      ],
      teamTag: "Team",
      teamTitle: "Die Leute, die auf Ihre Baustelle kommen",
      team: [
        { title: "Bauleiter", text: "14 Jahre Industriemontage im Ausland. Stimmt sich direkt mit Ihrem Projektleiter ab." },
        { title: "Vorarbeiter", text: "Sprechen Deutsch und führen Arbeit, Arbeitssicherheit und Berichte auf der Baustelle." },
        { title: "Monteure und Schweißer", text: "Feste Mannschaft, eingespielt auf Industriebaustellen. Schweißer mit Prüfung nach ISO 9606-1." },
      ],
      chainTag: "Führung",
      chainTitle: "Wer wem auf der Baustelle berichtet",
      chain: ["Projektleiter des Auftraggebers", "Bauleiter Monting Plus", "Vorarbeiter", "Monteure und Schweißer"],
      industriesTag: "Branchen",
      industriesTitle: "Werke, in denen wir arbeiten",
      industries: [
        { title: "Zementindustrie", text: "Montagen und Revisionen in Zementwerken." },
        { title: "Kalkindustrie", text: "Arbeit in heißen und staubigen Umgebungen." },
        { title: "Chemische Industrie", text: "Abgestimmte Montage in regulierten Werken." },
        { title: "Energie", text: "Stahlkonstruktionen, Kanäle und technische Anlagen." },
        { title: "Holzverarbeitung", text: "Fördertechnik und Industrieanlagen." },
        { title: "Schwerindustrie", text: "Kolonnen für anspruchsvolle Projekte in Europa." },
      ],
    },
    legal: {
      tag: "Impressum",
      meta: "Impressum",
      title: "Impressum und Unternehmensdaten",
      text: `Angaben zu ${companyName} für Geschäftspartner.`,
      rows: [
        { label: "Unternehmen", value: companyName },
        { label: "Anschrift", value: `${street}\n${town}\nSlowenien` },
        { label: "Geschäftsführer", value: sharedContact.managingDirector },
        { label: "Telefon", value: sharedContact.phone },
        { label: "E-Mail", value: sharedContact.email },
        { label: "USt-IdNr.", value: vatNumber },
        { label: "Registergericht", value: "Bezirksgericht Maribor (Okrožno sodišče Maribor)" },
        { label: "Registernummer", value: "Amtliche Bestätigung ausstehend" },
      ],
    },
  },
};
