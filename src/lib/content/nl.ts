import { companyName, sharedContact, street, town, vatNumber } from "./shared";
import type { SiteCopy } from "./types";

export const nl: SiteCopy = {
  meta: {
    title: "Montageploegen voor staalbouw en industriële montage",
    description:
      "Eigen ploegen monteurs en lassers met een Duitstalige voorman voor staalconstructies, transportsystemen en stops in Duitsland, Oostenrijk, Zwitserland, België en Nederland.",
  },
  nav: {
    links: [
      { href: "/services", label: "Diensten" },
      { href: "/projects", label: "Referenties" },
      { href: "/about", label: "Bedrijf" },
    ],
    cta: "Aanvraag versturen",
    menu: "Menu openen",
    home: "Home",
  },
  hero: {
    tag: "Montageploegen uit Slovenië",
    title: "Eigen ploegen voor staalconstructies, transportsystemen en industriële montage.",
    crew: "Ploeg aanvragen",
    pack: "Volledig werkpakket uitbesteden",
    facts: [
      { label: "Certificaten", lines: ["SCC", "DIN EN ISO 9606-1", "Werken op hoogte"] },
      { label: "Wij werken in", lines: ["DE · AT · CH", "BE · NL"] },
      { label: "Ploeg", lines: ["25 monteurs en lassers", "4–6 mensen direct"] },
    ],
  },
  field: {
    label: "Onze ploeg",
    lines: [
      "25 monteurs en lassers in vaste dienst, die al jaren samen op bouwplaatsen werken.",
      "Elke ploeg komt met een Duitstalige voorman.",
    ],
  },
  areas: [
    {
      tag: "Staalconstructies en transportsystemen",
      title: "Van draagconstructie tot uitgelijnde band.",
      text: "Wij monteren staalconstructies, transportsystemen, industriële ventilatiesystemen en evenementententen, en werken mee aan stops.",
      cta: { href: "/services", label: "Bekijk onze diensten" },
      items: ["Montage van staalconstructies", "Transportsystemen", "Industriële en installatiemontage", "Industriële ventilatiesystemen", "Montage van evenementententen"],
    },
    {
      tag: "Stops en lassen",
      title: "Complete ploegen voor stops.",
      text: "Daarnaast leveren wij lassers gekwalificeerd volgens DIN EN ISO 9606-1 en monteurs voor ventilatie.",
      cta: { href: "/projects", label: "Bekijk referenties" },
      items: ["Stops en revisies", "Lassen volgens ISO 9606-1"],
    },
  ],
  refs: {
    tag: "Referenties",
    title: "Bouwplaatsen waar onze ploegen hebben gewerkt",
    listLabel: "Projecten",
    all: "Alle referenties",
    prev: "Vorige foto",
    next: "Volgende foto",
    items: [
      {
        key: "Staal",
        place: "Eisenhüttenstadt, Duitsland",
        title: "Vervanging van een kraanbaanligger in een staalfabriek",
        text: "Vervanging van een kraanbaanligger (Kranbahnträger) van 78 t in een staalfabriek, in tandemhijs met twee mobiele kranen.",
        facts: ["Kraanbaanligger van 78 t", "Vervanging in een staalfabriek", "Tandemhijs met twee mobiele kranen"],
      },
      {
        key: "Cement",
        place: "Dotternhausen, Duitsland",
        title: "Prototype-energiecentrale in een cementfabriek",
        text: "Bouw van een prototype-energiecentrale in een cementfabriek: montage van 850 t staalconstructie en een warmtewisselaar van 450 t, met 12 eigen monteurs en lassers.",
        facts: ["850 t staalconstructie", "Warmtewisselaar van 450 t", "12 monteurs en lassers"],
      },
      {
        key: "Schwermetall",
        place: "Stolberg, Duitsland",
        title: "Vervanging van kraanbaanliggers bij Schwermetall",
        text: "Vervanging van kraanbaanliggers (Kranbahnträger) met een totale lengte van 220 m in de productiehal van Schwermetall.",
        facts: ["220 m kraanbaanliggers", "Demontage en montage", "Werk vanaf hoogwerkers en steigers"],
      },
      {
        key: "Aurubis",
        place: "Hamburg, Duitsland",
        title: "Inbouw van een nieuwe converter bij Aurubis",
        text: "Inbouw van een nieuwe converter in de kopersmelterij van Aurubis: staalconstructie en de complete mechanische uitrusting.",
        facts: ["Nieuwe converter", "Staalconstructie", "Complete mechanische uitrusting"],
      },
      {
        key: "Schwenk",
        place: "Allmendingen, Duitsland",
        title: "Kleinere energiecentrale in cementfabriek Schwenk",
        text: "Bouw van een kleinere energiecentrale in cementfabriek Schwenk: montage van 300 t staalconstructie en een warmtewisselaar van 200 t met alle bijbehorende mechanische uitrusting.",
        facts: ["300 t staalconstructie", "Warmtewisselaar van 200 t", "Alle bijbehorende mechanische uitrusting"],
      },
    ],
  },
  models: [
    {
      label: "Binnen uw bouwplaatsorganisatie",
      title: "Ploeg per project",
      text: "De ploeg werkt volgens uw tekeningen en planning, uw bouwleiding bepaalt de taken. We werken per project of met een langlopend, meerjarig contract.",
      cta: "Ploeg aanvragen",
      items: ["4–6 mensen direct", "Tot 12 op middellange termijn", "Eigen voorman", "Per project of meerjarig contract", "Complete ploegen voor stops"],
    },
    {
      label: "Afgesproken omvang, termijn en prijs",
      title: "Volledig werkpakket",
      text: "Wij nemen de montage van een staalconstructie, een transportsysteem of een ander afgerond werkpakket over en zijn aansprakelijk voor de uitvoering.",
      cta: "Volledig werkpakket uitbesteden",
      items: ["Vaste prijs of eenheidsprijs", "Aansprakelijk voor de uitvoering", "Aanneming van werk, geen uitzendarbeid"],
    },
  ],
  specs: {
    tag: "Voor aankomst",
    title: "Wat wij regelen voordat de ploeg op uw bouwplaats komt",
    rows: [
      { title: "Ploeggrootte", text: "4–6 mensen direct, tot 12 op middellange termijn, complete ploegen voor stops.", icon: "crew" },
      { title: "Leiding", text: "Elke ploeg heeft een Duitstalige voorman. Onze uitvoerder heeft 14 jaar ervaring in het buitenland.", icon: "lead" },
      { title: "Detachering", text: "A1-verklaringen en de detacheringsmelding in het land van uitvoering, geregeld voor vertrek.", icon: "papers" },
      { title: "Gereedschap en uitrusting", text: "Gereedschap en uitrusting kunnen wij in overleg regelen.", icon: "tools" },
      { title: "Huisvesting en reis", text: "Huisvesting en reis van de ploeg regelen wij.", icon: "travel" },
    ],
  },
  faq: {
    tag: "Vragen",
    title: "Vragen over detachering en werk op locatie",
    items: [
      {
        q: "Is dit uitzendarbeid?",
        a: "Nee. Wij werken op basis van aanneming van werk of als onderaannemer. Onze voorman leidt de ploeg, uw bouwleiding bepaalt omvang en termijnen.",
      },
      {
        q: "Hoeveel mensen kunt u leveren?",
        a: "4 tot 6 mensen direct, tot 12 op middellange termijn. Complete ploegen voor stops plannen wij vooraf met u.",
      },
      {
        q: "Wie regelt A1 en de detacheringsmelding?",
        a: "Wij. A1-verklaringen en de melding in het land van uitvoering zijn geregeld voordat de ploeg vertrekt.",
      },
      {
        q: "Hoe factureert u?",
        a: "Per project of op basis van een langlopend, meerjarig contract. Voor een volledig werkpakket spreken we een vaste prijs of eenheidsprijs af.",
      },
      {
        q: "Neemt de ploeg gereedschap mee en heeft zij huisvesting?",
        a: "De ploeg heeft geen eigen gereedschap en uitrusting, maar wij kunnen die in overleg regelen. Huisvesting en reis regelen wij.",
      },
      {
        q: "Heeft u VCA?",
        a: "Nee. Wij hebben SCC, lassers gekwalificeerd volgens DIN EN ISO 9606-1 door TÜV Rheinland, training voor werken op hoogte en bedieningsbewijzen voor heftrucks, verreikers en hoogwerkers.",
      },
      {
        q: "In welke landen werkt u?",
        a: "In Duitsland, Oostenrijk, Zwitserland, België en Nederland. We hebben ook al in Zweden gewerkt. Ons hoofdkantoor is in Lenart, Slovenië.",
      },
      {
        q: "Hoe snel krijgen wij een offerte?",
        a: "Wij antwoorden binnen één werkdag, met een voorstel voor de ploeg en de wijze van facturatie.",
      },
    ],
  },
  contact: {
    tag: "Contact",
    title: "Een aanvraag voor uw bouwplaats",
    personLabel: "Uw contactpersoon",
    personRole: "Directeur",
    emailLabel: "E-mail",
    phoneLabel: "Telefoon",
    whatsapp: "WhatsApp",
    formTitle: "Aanvraagformulier",
    formText: "Met locatie, omvang, startdatum en aantal mensen stellen wij een offerte op. Wij antwoorden binnen één werkdag.",
    fields: {
      name: "Voor- en achternaam",
      company: "Bedrijf",
      email: "E-mail",
      phone: "Telefoon",
      site: "Locatie bouwplaats",
      start: "Startdatum",
      people: "Aantal mensen",
      model: "Model",
      scope: "Omvang van het werk",
    },
    models: ["Ploeg per project", "Volledig werkpakket"],
    consent: "Ik ga ermee akkoord dat Monting Plus mijn gegevens bewaart om deze aanvraag te behandelen.",
    submit: "Aanvraag versturen",
  },
  footer: {
    contact: "Contact",
    pages: "Pagina's",
    company: "Bedrijf",
    legal: "Juridische informatie",
    country: "Slovenië",
    photoNote: "De foto's in de projectgalerijen zijn van ons, de overige zijn tijdelijk, tot wij meer eigen foto's publiceren.",
  },
  pages: {
    services: {
      tag: "Diensten",
      meta: "Diensten",
      title: "Montage van staalconstructies, transportsystemen en industriële installaties",
      text: "Eigen ploegen met een voorman op locatie, als versterking van uw bouwplaats of als uitvoerder van een volledig werkpakket.",
      items: [
        {
          title: "Montage van staalconstructies",
          text: "Zware staalconstructies, hallen, bordessen en draagconstructies.",
          points: ["Hallen en draagconstructies", "Bouten en lassen", "Bordessen, trappen, leuningen"],
        },
        {
          title: "Transportsystemen",
          text: "Bandtransporteurs en materiaalstroomsystemen, van de draagconstructie tot de uitgelijnde en opgeleverde band.",
          points: ["Bandtransporteurs", "Draagconstructies", "Uitlijnen en oplevering"],
        },
        {
          title: "Industriële montage",
          text: "Montage van installaties en machines, industriële bordessen en ombouw van bestaande lijnen.",
          points: ["Installatiemontage", "Industriële bordessen", "Ombouw van lijnen"],
        },
        {
          title: "Stops en revisies",
          text: "Complete ploegen voor geplande fabrieksstops en spoedwerk waarbij elk uur telt.",
          points: ["Geplande revisies", "Fabrieksstops", "Spoedwerk"],
        },
        {
          title: "Lassen",
          text: "Lassers gekwalificeerd volgens DIN EN ISO 9606-1 voor constructies, stops en montage op locatie.",
          points: ["DIN EN ISO 9606-1", "Constructielassen", "Lassen op de bouwplaats"],
        },
        {
          title: "Ventilatie en klimaattechniek",
          text: "Industriële kanalen, ventilatiesystemen en luchtbehandelingskasten.",
          points: ["Industriële kanalen", "Ventilatiesystemen", "Luchtbehandelingskasten"],
        },
      ],
    },
    projects: {
      tag: "Referenties",
      meta: "Referenties",
      title: "Projecten waar onze ploegen hebben gewerkt",
      text: "Soort project, omvang en rol van de ploeg. Opdrachtgevers noemen wij alleen als zij dat toestaan.",
    },
    about: {
      tag: "Bedrijf",
      meta: "Bedrijf",
      title: "Een montagebedrijf uit Slovenië met eigen ploegen voor bouwplaatsen in heel Europa",
      text: "Ons hoofdkantoor is in Lenart, Slovenië. Naar bouwplaatsen in het buitenland sturen wij eigen monteurs en lassers, geleid door onze eigen voorman.",
      statement:
        "Wij zijn geen uitzendbureau. Wij komen als georganiseerde ploeg op de bouwplaats, met voorman en verantwoordelijkheid voor ons deel van het werk.",
      facts: [
        { value: "25", label: "Monteurs en lassers in vaste dienst" },
        { value: "14 jaar", label: "Buitenlandervaring van onze uitvoerder" },
        { value: "650 t", label: "Staalconstructie in één project" },
        { value: "5 landen", label: "Duitsland, Oostenrijk, Zwitserland, België, Nederland" },
      ],
      teamTag: "Ploeg",
      teamTitle: "De mensen die naar uw bouwplaats komen",
      team: [
        { title: "Uitvoerder", text: "14 jaar industriële montage in het buitenland. Stemt direct af met uw projectleider." },
        { title: "Voormannen", text: "Spreken Duits en leiden het werk, de veiligheid en de rapportage op de bouwplaats." },
        { title: "Monteurs en lassers", text: "Een vaste ploeg, ingespeeld op industriële bouwplaatsen. Lassers gekwalificeerd volgens ISO 9606-1." },
      ],
      chainTag: "Leiding",
      chainTitle: "Wie aan wie rapporteert op de bouwplaats",
      chain: ["Projectleider van de opdrachtgever", "Uitvoerder Monting Plus", "Voormannen", "Monteurs en lassers"],
      industriesTag: "Sectoren",
      industriesTitle: "Fabrieken waarin wij werken",
      industries: [
        { title: "Cementindustrie", text: "Montages en revisies in cementfabrieken." },
        { title: "Kalkindustrie", text: "Werk in hete en stoffige omgevingen." },
        { title: "Chemische industrie", text: "Afgestemde montage in gereguleerde fabrieken." },
        { title: "Energie", text: "Staalconstructies, kanalen en technische installaties." },
        { title: "Houtverwerking", text: "Transportsystemen en industriële installaties." },
        { title: "Zware industrie", text: "Ploegen voor veeleisende projecten in Europa." },
      ],
    },
    legal: {
      tag: "Juridische informatie",
      meta: "Juridische informatie",
      title: "Juridische informatie en bedrijfsgegevens",
      text: `Gegevens van ${companyName} voor zakenpartners.`,
      rows: [
        { label: "Bedrijf", value: companyName },
        { label: "Adres", value: `${street}\n${town}\nSlovenië` },
        { label: "Directeur", value: sharedContact.managingDirector },
        { label: "Telefoon", value: sharedContact.phone },
        { label: "E-mail", value: sharedContact.email },
        { label: "Btw-nummer", value: vatNumber },
        { label: "Registerrechtbank", value: "Arrondissementsrechtbank Maribor (Okrožno sodišče Maribor)" },
        { label: "Registratienummer", value: "In afwachting van officiële bevestiging" },
      ],
    },
  },
};
