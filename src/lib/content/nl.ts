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

// Monting Plus holds SCC, not VCA. Never claim VCA in this file.
const home: SiteContent["home"] = {
  eyebrow: "Industriële montage in Europa",
  title: "Staalconstructies, transportsystemen en industriële montage voor Duitsland, Oostenrijk en de Benelux",
  subtitle:
    "Eigen monteurs en lassers met een Duitstalige ploegleider. Wij versterken uw bouwplaats of nemen een compleet werkpakket over – van staalconstructie tot gemonteerde transportlijn.",
  primaryCta: "Aanvraag versturen",
  secondaryCta: "Referenties bekijken",
  heroCrewCta: "Ploeg aanvragen",
  heroPackageCta: "Werkpakket uitbesteden",
  photoNote: "De foto's zijn met AI gemaakte illustraties, tot onze eigen bouwplaatsfoto's online staan.",
  menuLabel: "Menu",
  disciplinesLabel: "Vakgebieden",
  phases: ["Planning", "Engineering", "Fabricage", "Montage", "Oplevering"],
  trust: [
    "25 eigen monteurs en lassers",
    "Duitstalige ploegleiders",
    "EN 1090 EXC4",
    "SCC",
    "Lassers volgens ISO 9606-1",
    "DE · AT · BE · SE",
  ],
  stats: [
    { title: "25", text: "eigen monteurs en lassers" },
    { title: "650 t", text: "staalconstructie in één project" },
    { title: "EXC4", text: "uitvoeringsklasse volgens EN 1090" },
    { title: "4 landen", text: "projecten in Duitsland, Oostenrijk, België en Zweden" },
  ],
  whyTitle: "Waarom opdrachtgevers met ons werken",
  whyIntro:
    "Wij zijn geen uitzendbureau. Wij komen als georganiseerde montageploeg op de bouwplaats – met ploegleider, eigen gereedschap en verantwoordelijkheid voor ons deel.",
  why: [
    {
      title: "Vaste ploeg",
      text: "Vaste monteurs en lassers in plaats van wisselende mensen – op elkaar ingespeeld op industriële bouwplaatsen.",
    },
    {
      title: "Leiding op locatie",
      text: "Elke ploeg heeft een Duitstalige ploegleider die rechtstreeks afstemt met uw uitvoering.",
    },
    {
      title: "Snelle mobilisatie",
      text: "4–6 mensen op korte termijn, tot 12 voor langere projecten, complete ploegen voor stops.",
    },
  ],
  modelsTitle: "Twee manieren van samenwerken",
  modelsIntro:
    "Heeft u versterking nodig op uw eigen bouwplaats, of een onderaannemer die een afgerond werkpakket overneemt? Beide zijn mogelijk.",
  models: [
    {
      title: "Montageploeg op uurbasis",
      text: "Een ingespeelde ploeg met eigen ploegleider die werkt volgens uw tekeningen en planning. Wij rekenen de gewerkte uren af.",
      items: ["4 tot 12 monteurs en lassers", "eigen ploegleider", "afrekening per uur (regie)"],
    },
    {
      title: "Compleet werkpakket",
      text: "Wij nemen de montage over van een staalconstructie, een transportlijn of een ander afgerond pakket – met afgesproken omvang, termijn en prijs.",
      items: ["afgesproken omvang", "vaste prijs of eenheidsprijs", "verantwoordelijkheid voor de uitvoering"],
    },
  ],
  contractorEyebrow: "Voor hoofdaannemers en EPC",
  contractorTitle: "Wij passen in uw projectstructuur",
  contractorText:
    "Onze uitvoerder stuurt mensen, veiligheid en uitvoering zelfstandig aan en rapporteert rechtstreeks aan uw projectleider. U richt zich op het project, niet op de organisatie van de ploeg.",
  servicesTitle: "Wat wij monteren",
  servicesIntro:
    "Staalconstructies, transportsystemen en industriële installaties – in de cement-, chemie-, energie- en houtverwerkende industrie.",
  services: [
    {
      title: "Montage van staalconstructies",
      text: "Montage van zware staalconstructies, hallen, bordessen en draagconstructies volgens EN 1090.",
      items: ["EN 1090 EXC4", "bouten en lassen", "bordessen, trappen, leuningen"],
    },
    {
      title: "Transportsystemen",
      text: "Montage van transportbanden, transporttechniek en materiaalstroomsystemen – van draagconstructie tot uitgelijnde lijn.",
      items: ["transportbanden", "draagconstructies", "uitlijnen en oplevering"],
    },
    {
      title: "Industriële montage",
      text: "Montage van installaties en machines, industriële bordessen en ombouw van bestaande lijnen.",
      items: ["installatiemontage", "industriële bordessen", "ombouw"],
    },
    {
      title: "Stops en revisies",
      text: "Ploegen voor geplande stops en spoedwerk, waarbij elk uur telt.",
      items: ["onderhoudsstops", "turnarounds", "spoedinzet"],
    },
    {
      title: "Lassen",
      text: "Gecertificeerde lassers volgens DIN EN ISO 9606-1 voor constructies, stops en montage op locatie.",
      items: ["ISO 9606-1", "constructielassen", "lassen op locatie"],
    },
    {
      title: "HVAC en ventilatie",
      text: "Industriële kanalen, ventilatiesystemen en luchtbehandelingskasten.",
      items: ["industriële kanalen", "ventilatiesystemen", "luchtbehandelingskasten"],
    },
  ],
  processTitle: "Van aanvraag tot oplevering",
  processIntro: "Vijf stappen, duidelijk verdeeld tussen u en ons.",
  process: [
    { title: "Aanvraag", text: "U stuurt locatie, omvang, planning en het benodigde aantal mensen." },
    { title: "Offerte", text: "Binnen één werkdag antwoorden wij met een ploegvoorstel en afrekenwijze." },
    { title: "Mobilisatie", text: "Wij regelen detacheringsdocumenten, huisvesting, gereedschap en reis." },
    { title: "Uitvoering", text: "Onze ploegleider stuurt de ploeg en veiligheid aan en rapporteert aan uw projectleider." },
    { title: "Oplevering", text: "Wij ronden het werk af, ruimen de werkplek op en dragen de documentatie over." },
  ],
  workflowTitle: "Zo werken wij",
  workflowText:
    "Wij werken als onderaannemer binnen de projecthiërarchie van de opdrachtgever. Onze ploegleider organiseert mensen, uitvoering en veiligheid op locatie.",
  workflow: [
    "Projectleider opdrachtgever",
    "Uitvoerder Monting Plus",
    "Ploegleiders",
    "Monteurs en lassers",
  ],
  includedTitle: "Wat elke ploeg meebrengt",
  includedIntro:
    "U krijgt een werkende ploeg, geen lijst met namen. Alles hieronder is geregeld voordat de ploeg op de bouwplaats aankomt.",
  included: [
    "Duitstalige ploegleider",
    "Eigen gereedschap en werkuitrusting",
    "A1-verklaringen en melding detachering",
    "Aansprakelijkheidsverzekering",
    "Huisvesting en reis geregeld",
    "SCC en persoonlijke beschermingsmiddelen",
  ],
  certificationsTitle: "Certificaten en bewijsstukken",
  certificationsIntro:
    "Documentatie voor projecten in Duitsland, Oostenrijk, de Benelux en daarbuiten – op verzoek vóór de start van het werk. SCC is de Duitse tegenhanger van het Nederlandse VCA.",
  certifications: [
    "EN 1090 (EXC4)",
    "SCC",
    "Lascertificaten (DIN EN ISO 9606-1)",
    "Certificaat redder",
    "PBM voor werken op hoogte",
    "Verzekeringsbewijs",
    "Verklaring belastingvrijstelling",
    "A1-verklaringen",
  ],
  downloads: [
    "EN 1090 PDF",
    "SCC PDF",
    "Lascertificaten",
    "PBM",
    "Verzekeringsbewijs",
    "Verklaring belastingvrijstelling",
  ],
  teamTitle: "Eigen ploeg met duidelijke leiding",
  teamIntro:
    "Vertrouwen ontstaat door organisatie: een senior foreman, ploegleiders en ervaren monteurs en lassers.",
  team: [
    { title: "Senior foreman", text: "14 jaar internationale ervaring in industriële montage." },
    { title: "Ploegleiders", text: "Duitstalige coördinatie direct op de bouwplaats." },
    { title: "Monteurs en lassers", text: "Ervaren vakmensen voor veeleisende industriële montage." },
  ],
  projectsTitle: "Referenties",
  projectsIntro:
    "Wij tonen projecttype, omvang en de rol van de ploeg, en beschermen gevoelige gegevens van opdrachtgevers.",
  projects: [
    {
      title: "Cementindustrie — Duitsland",
      meta: "12 monteurs en lassers",
      items: ["montage staalconstructie", "650 t staalconstructie", "inbouw warmtewisselaar"],
    },
    {
      title: "Industriële ventilatie — Duitsland",
      meta: "tijdens een fabrieksstop",
      items: ["HVAC-systemen", "industriële kanalen", "coördinatie tijdens de stop"],
    },
    {
      title: "Airinotec — industriële ventilatie",
      meta: "referentieproject",
      items: ["industriële ventilatie", "montage", "uitvoering op locatie"],
    },
    {
      title: "Binderholz — houtverwerkende industrie",
      meta: "referentieproject",
      items: ["industriële montage", "uitvoering", "coördinatie op locatie"],
    },
  ],
  availabilityTitle: "Beschikbare ploegen",
  availabilityIntro: "Voor korte termijn, middellange montages en grotere stops.",
  availability: [
    { title: "Korte termijn", text: "4–6 monteurs en lassers" },
    { title: "Middellange termijn", text: "tot 12 mensen" },
    { title: "Stops", text: "complete uitvoeringsploegen" },
  ],
  finalTitle: "Montageploeg of onderaannemer nodig voor een compleet pakket?",
  finalText:
    "Stuur locatie, omvang en planning. Binnen één werkdag antwoorden wij met een ploegvoorstel.",
};

export const nl: SiteContent = {
  meta: {
    title: "Monting Plus | Montage van staalconstructies en transportbanden",
    description:
      "Eigen montageploegen met ploegleider voor staalconstructies, transportsystemen en industriële montage in Duitsland, Oostenrijk en de Benelux.",
    keywords: [
      "montage staalconstructies",
      "industriële montage",
      "transportbanden montage",
      "montageploeg",
      "onderaannemer staalbouw",
      "EN 1090",
    ],
  },
  nav: {
    quote: "Aanvraag",
    items: [
      { href: "/", label: "Home" },
      { href: "/about", label: "Over ons" },
      { href: "/services", label: "Diensten" },
      { href: "/certifications", label: "Certificaten" },
      { href: "/projects", label: "Referenties" },
      { href: "/contact", label: "Contact" },
      { href: "/legal", label: "Bedrijfsgegevens" },
    ],
  },
  contact: {
    ...sharedContact,
    address: "Krajgerjeva ulica 19D, 2230 Lenart v Slov. Goricah, Slovenië",
    vat: `Btw-nummer: ${vatNumber}`,
    registerCourt: "Okrožno sodišče Maribor (arrondissementsrechtbank Maribor)",
    registrationNumber: "Officiële bevestiging volgt",
    response: "Antwoord binnen één werkdag.",
  },
  form: {
    title: "Snelle aanvraag",
    description: "Stuur de belangrijkste gegevens over uw project en de benodigde ploeg.",
    submit: "Aanvraag versturen",
    projectTypes: [
      "Montage staalconstructies",
      "Transportsystemen",
      "Industriële montage",
      "Stop / revisie",
      "Lassen",
      "HVAC / ventilatie",
    ],
    fields: {
      name: "Naam",
      company: "Bedrijf",
      country: "Land",
      email: "E-mail",
      phone: "Telefoon",
      projectType: "Soort project",
      workforce: "Ploeggrootte",
      startDate: "Geplande start",
    },
  },
  home,
  pages: {
    services: {
      eyebrow: "Diensten",
      title: "Staalconstructies, transportsystemen en industriële montage",
      description:
        "Eigen ploegen met ploegleider – als versterking van uw bouwplaats of als onderaannemer voor een compleet werkpakket.",
      cards: home.services,
      ctaTitle: "Project in voorbereiding?",
      ctaText: "Stuur planning, locatie en de benodigde ploeggrootte.",
    },
    industries: {
      eyebrow: "Sectoren",
      title: "Klaar voor veeleisende industriële sectoren",
      description: "Wij ondersteunen fabrieken waar veiligheid, coördinatie en een betrouwbare ploeg doorslaggevend zijn.",
      cards: toCards([
        ["Cementindustrie", "Montage en revisies in cementfabrieken."],
        ["Kalkindustrie", "Werk in hete en stoffige industriële omgevingen."],
        ["Chemische industrie", "Gecoördineerde montage in gereguleerde installaties."],
        ["Energie", "Staalconstructies, kanalen en technische systemen."],
        ["Houtverwerking", "Transportsystemen en industriële installaties."],
        ["Zware industrie", "Ploegen voor complexe Europese projecten."],
      ]),
      ctaTitle: "Past uw project?",
      ctaText: "Wij beoordelen snel welke ploegstructuur zinvol is.",
    },
    certifications: {
      eyebrow: "Compliance",
      title: "Certificaten, veiligheidsdocumentatie en detachering",
      description:
        "Documentatie voor onderaannemingsprojecten in Duitsland, Oostenrijk, de Benelux en daarbuiten.",
      cards: certificationCards(home.certifications, "Klaar voor controle vóór de start van het project."),
      ctaTitle: "Documenten opvragen",
      ctaText: "PDF's en veiligheidsdossiers per project beschikbaar.",
    },
    projects: {
      eyebrow: "Referenties",
      title: "Projecten uit de zware industrie",
      description:
        "Uittreksels uit staalbouw-, HVAC- en stopprojecten, zonder gevoelige klantgegevens.",
      cards: projectCards(home.projects),
      ctaTitle: "Vergelijkbare omvang?",
      ctaText: "Laten we het hebben over omvang, ploeg en mobilisatie.",
    },
    team: {
      eyebrow: "Team",
      title: "Eigen vakmensen met leiding op locatie",
      description:
        "Een structuur van senior foreman, ploegleiders, monteurs en lassers ontlast de organisatie van de opdrachtgever.",
      cards: home.team,
      ctaTitle: "Ploegprofiel opvragen",
      ctaText: "Wij presenteren beschikbare ploeggroottes en kwalificaties.",
    },
    about: {
      eyebrow: "Over ons",
      title: "Montagepartner uit Slovenië voor Europa",
      description:
        "Monting Plus staat voor duidelijke leiding, gecertificeerd werk en betrouwbare inpassing in industriële projecten.",
      cards: home.why,
      ctaTitle: "Laten we uw project bespreken",
      ctaText: "Wij stemmen ploeggrootte en leiding af op uw bouwplaatsstructuur.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Snelle aanvraag voor montageploegen",
      description: "Telefoon, WhatsApp, e-mail of een kort formulier – wat voor u het snelst is.",
      cards: contactCards({ phone: "Telefoon", whatsapp: "WhatsApp", email: "E-mail" }),
      ctaTitle: "Beschikbaarheid nagaan",
      ctaText: "Antwoord binnen één werkdag.",
    },
    legal: {
      eyebrow: "Bedrijfsgegevens",
      title: "Juridische informatie en bedrijfsgegevens",
      description: `Juridische gegevens van ${companyName} voor zakenpartners in Europa.`,
      cards: legalCards({
        company: "Bedrijf",
        country: "Slovenië",
        director: "Directeur",
        contact: "Contact",
        vat: "Btw-nummer",
        court: "Registerrechtbank",
        courtName: "Okrožno sodišče Maribor (arrondissementsrechtbank Maribor)",
        registration: "Registratienummer",
        registrationValue: "Officiële bevestiging volgt",
      }),
      ctaTitle: "Vragen over documenten?",
      ctaText: "Neem contact op voor actuele bedrijfs- en projectdocumentatie.",
    },
  },
  footer: {
    company: companyName,
    legal: "Juridische gegevens",
    downloads: "Downloads",
    certifications: "Certificaten",
    contact: "Contact",
    copyright,
  },
};
