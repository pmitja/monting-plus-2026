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
  eyebrow: "Industrial installation across Europe",
  title: "Steel structures, conveyor systems and industrial installation for Germany, Austria and Benelux",
  subtitle:
    "Our own fitters and welders, led by a German-speaking foreman. We reinforce your site or take over a complete work package – from steel structure to installed conveyor line.",
  primaryCta: "Send an inquiry",
  secondaryCta: "View references",
  heroCrewCta: "Request a crew",
  heroPackageCta: "Award a work package",
  photoNote: "Photos are AI-generated illustrations until our own site photographs are published.",
  menuLabel: "Menu",
  disciplinesLabel: "Disciplines",
  phases: ["Planning", "Engineering", "Fabrication", "Installation", "Handover"],
  trust: [
    "25 own fitters and welders",
    "German-speaking foremen",
    "EN 1090 EXC4",
    "SCC",
    "Welders to ISO 9606-1",
    "DE · AT · BE · SE",
  ],
  stats: [
    { title: "25", text: "own fitters and welders" },
    { title: "650 t", text: "of steel structure on one project" },
    { title: "EXC4", text: "execution class under EN 1090" },
    { title: "4 countries", text: "projects in Germany, Austria, Belgium and Sweden" },
  ],
  whyTitle: "Why contractors hire us",
  whyIntro:
    "We are not a staffing agency. We arrive on site as an organised crew – with a foreman, our own tools and responsibility for our scope.",
  why: [
    {
      title: "Permanent crew",
      text: "Permanent fitters and welders instead of changing faces – used to working together on industrial sites.",
    },
    {
      title: "Leadership on site",
      text: "Every crew has a German-speaking foreman who coordinates directly with your site management.",
    },
    {
      title: "Fast mobilisation",
      text: "4–6 people at short notice, up to 12 for longer projects, complete crews for shutdowns.",
    },
  ],
  modelsTitle: "Two ways to work with us",
  modelsIntro:
    "Do you need reinforcement on your own site, or a subcontractor to take over a defined work package? Both are possible.",
  models: [
    {
      title: "Installation crew, hourly basis",
      text: "A practised crew with its own foreman, working to your drawings and schedule. We bill the hours worked.",
      items: ["4 to 12 fitters and welders", "own foreman", "billed by the hour"],
    },
    {
      title: "Complete work package",
      text: "We take over the installation of a steel structure, a conveyor line or another defined package – with agreed scope, deadline and price.",
      items: ["agreed scope of work", "lump-sum or unit price", "responsibility for execution"],
    },
  ],
  contractorEyebrow: "For main contractors and EPC",
  contractorTitle: "We fit into your project structure",
  contractorText:
    "Our site manager runs people, safety and execution independently and reports directly to your project manager. You manage the project, not the crew.",
  servicesTitle: "What we install",
  servicesIntro:
    "Steel structures, conveyor systems and industrial plant – in cement, chemical, energy and wood-processing industries.",
  services: [
    {
      title: "Steel structure installation",
      text: "Erection of heavy steel structures, halls, platforms and load-bearing frames to EN 1090.",
      items: ["EN 1090 EXC4", "bolting and welding", "platforms, stairs, railings"],
    },
    {
      title: "Conveyor systems",
      text: "Installation of conveyors, materials-handling equipment and material-flow systems – from support structure to aligned line.",
      items: ["belt conveyors", "support structures", "alignment and handover"],
    },
    {
      title: "Industrial installation",
      text: "Plant and machinery installation, industrial platforms and modifications to existing lines.",
      items: ["plant installation", "industrial platforms", "modifications"],
    },
    {
      title: "Shutdowns and turnarounds",
      text: "Crews for planned shutdowns and urgent work where every hour counts.",
      items: ["maintenance shutdowns", "turnarounds", "emergency call-outs"],
    },
    {
      title: "Welding",
      text: "Certified welders to DIN EN ISO 9606-1 for structures, shutdowns and field installation.",
      items: ["ISO 9606-1", "structural welding", "field welding"],
    },
    {
      title: "HVAC and ventilation",
      text: "Industrial ductwork, ventilation systems and air-handling units.",
      items: ["industrial ductwork", "ventilation systems", "AHUs"],
    },
  ],
  processTitle: "From inquiry to handover",
  processIntro: "Five steps, clearly split between you and us.",
  process: [
    { title: "Inquiry", text: "You send the location, scope, dates and number of people needed." },
    { title: "Offer", text: "Within one business day we reply with a crew proposal and billing model." },
    { title: "Mobilisation", text: "We arrange posting documents, accommodation, tools and travel." },
    { title: "Execution", text: "Our foreman leads the crew and safety and reports to your project manager." },
    { title: "Handover", text: "We complete the work, clear the work area and hand over the documentation." },
  ],
  workflowTitle: "How we work",
  workflowText:
    "We work as a subcontractor within the client's project hierarchy. Our foreman organises people, execution and safety on site.",
  workflow: [
    "Client project manager",
    "Monting Plus site manager",
    "Foremen",
    "Fitters and welders",
  ],
  includedTitle: "What every crew brings",
  includedIntro:
    "You get a working crew, not a list of names. Everything below is settled before the crew arrives on site.",
  included: [
    "German-speaking foreman",
    "Own tools and work equipment",
    "A1 certificates and posting registration",
    "Liability insurance",
    "Accommodation and travel arranged",
    "SCC and personal protective equipment",
  ],
  certificationsTitle: "Certificates and documents",
  certificationsIntro:
    "Documentation for projects in Germany, Austria, Benelux and beyond – sent on request before work starts.",
  certifications: [
    "EN 1090 (EXC4)",
    "SCC",
    "Welder certificates (DIN EN ISO 9606-1)",
    "Rescuer certificate",
    "Fall-protection PPE",
    "Proof of insurance",
    "Tax exemption certificate",
    "A1 certificates",
  ],
  downloads: [
    "EN 1090 PDF",
    "SCC PDF",
    "Welder certificates",
    "PPE",
    "Proof of insurance",
    "Tax exemption certificate",
  ],
  teamTitle: "Our own crew, clearly led",
  teamIntro:
    "Trust comes from organisation: a senior foreman, crew foremen and experienced fitters and welders.",
  team: [
    { title: "Senior foreman", text: "14 years of international experience in industrial installation." },
    { title: "Foremen", text: "German-speaking coordination directly on site." },
    { title: "Fitters and welders", text: "Experienced specialists for demanding industrial installation." },
  ],
  projectsTitle: "References",
  projectsIntro:
    "We show the project type, scope and the crew's role, and protect our clients' sensitive data.",
  projects: [
    {
      title: "Cement industry — Germany",
      meta: "12 fitters and welders",
      items: ["steel structure installation", "650 t of steel structure", "heat exchanger installation"],
    },
    {
      title: "Industrial ventilation — Germany",
      meta: "during a plant shutdown",
      items: ["HVAC systems", "industrial ductwork", "shutdown coordination"],
    },
    {
      title: "Airinotec — industrial ventilation",
      meta: "reference project",
      items: ["industrial ventilation", "installation", "field execution"],
    },
    {
      title: "Binderholz — wood-processing industry",
      meta: "reference project",
      items: ["industrial installation", "execution", "site coordination"],
    },
  ],
  availabilityTitle: "Available crews",
  availabilityIntro: "For short-notice needs, mid-term installations and larger shutdowns.",
  availability: [
    { title: "Short notice", text: "4–6 fitters and welders" },
    { title: "Mid-term", text: "up to 12 people" },
    { title: "Shutdowns", text: "complete execution crews" },
  ],
  finalTitle: "Need an installation crew or a subcontractor for a full package?",
  finalText:
    "Send the location, scope and dates. Within one business day we reply with a crew proposal.",
};

export const en: SiteContent = {
  meta: {
    title: "Monting Plus | Steel structure and conveyor installation",
    description:
      "Own installation crews with an on-site foreman for steel structures, conveyor systems and industrial installation in Germany, Austria and Benelux.",
    keywords: [
      "steel structure installation",
      "industrial installation",
      "conveyor installation",
      "installation crews",
      "shutdowns",
      "EN 1090",
    ],
  },
  nav: {
    quote: "Inquiry",
    items: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About us" },
      { href: "/services", label: "Services" },
      { href: "/certifications", label: "Certifications" },
      { href: "/projects", label: "References" },
      { href: "/contact", label: "Contact" },
      { href: "/legal", label: "Legal notice" },
    ],
  },
  contact: {
    ...sharedContact,
    address: "Krajgerjeva ulica 19D, 2230 Lenart v Slov. Goricah, Slovenia",
    vat: `VAT ID: ${vatNumber}`,
    registerCourt: "Okrožno sodišče Maribor (District Court Maribor)",
    registrationNumber: "Pending official confirmation",
    response: "We respond within one business day.",
  },
  form: {
    title: "Quick inquiry",
    description: "Send the key details of your project and the crew you need.",
    submit: "Send inquiry",
    projectTypes: [
      "Steel structure installation",
      "Conveyor systems",
      "Industrial installation",
      "Shutdown / turnaround",
      "Welding",
      "HVAC / ventilation",
    ],
    fields: {
      name: "Name",
      company: "Company",
      country: "Country",
      email: "Email",
      phone: "Phone",
      projectType: "Project type",
      workforce: "Crew size",
      startDate: "Planned start",
    },
  },
  home,
  pages: {
    services: {
      eyebrow: "Services",
      title: "Steel structures, conveyor systems and industrial installation",
      description:
        "Own crews with an on-site foreman – as reinforcement for your site or as the subcontractor for a complete package.",
      cards: home.services,
      ctaTitle: "Planning a project?",
      ctaText: "Send the dates, location and crew size you need.",
    },
    industries: {
      eyebrow: "Industries",
      title: "Ready for demanding industrial sectors",
      description: "We support plants where safety, coordination and a reliable crew are essential.",
      cards: toCards([
        ["Cement industry", "Installation and shutdowns in cement plants."],
        ["Lime industry", "Work in hot and dusty industrial environments."],
        ["Chemical industry", "Coordinated installation in regulated plants."],
        ["Energy", "Steel structures, ductwork and technical systems."],
        ["Wood processing", "Conveyor systems and industrial installations."],
        ["Heavy industry", "Crews for complex European projects."],
      ]),
      ctaTitle: "Is your project a fit?",
      ctaText: "We quickly assess which crew structure makes sense.",
    },
    certifications: {
      eyebrow: "Compliance",
      title: "Certificates, safety documentation and posting",
      description:
        "Documentation for subcontracting projects in Germany, Austria, Benelux and beyond.",
      cards: certificationCards(home.certifications, "Ready for review before the project starts."),
      ctaTitle: "Request documents",
      ctaText: "PDFs and safety files available per project.",
    },
    projects: {
      eyebrow: "References",
      title: "Projects from heavy industry",
      description:
        "Extracts from steel structure, HVAC and shutdown projects, without sensitive client data.",
      cards: projectCards(home.projects),
      ctaTitle: "Similar scope?",
      ctaText: "Let's talk about scope, crew and mobilisation.",
    },
    team: {
      eyebrow: "Team",
      title: "Our own specialists with leadership on site",
      description:
        "A structure of senior foreman, foremen, fitters and welders takes the load off the client's organisation.",
      cards: home.team,
      ctaTitle: "Request a crew profile",
      ctaText: "We present available crew sizes and qualifications.",
    },
    about: {
      eyebrow: "About us",
      title: "An installation partner from Slovenia for Europe",
      description:
        "Monting Plus stands for clear leadership, certified work and reliable integration into industrial projects.",
      cards: home.why,
      ctaTitle: "Let's talk about your project",
      ctaText: "We match crew size and leadership to your site structure.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Quick inquiry for installation crews",
      description: "Phone, WhatsApp, email or a short form – whatever is fastest for you.",
      cards: contactCards({ phone: "Phone", whatsapp: "WhatsApp", email: "Email" }),
      ctaTitle: "Check availability",
      ctaText: "Reply within one business day.",
    },
    legal: {
      eyebrow: "Legal notice",
      title: "Legal notice and company details",
      description: `Legal information on ${companyName} for business partners across Europe.`,
      cards: legalCards({
        company: "Company",
        country: "Slovenia",
        director: "Managing director",
        contact: "Contact",
        vat: "VAT ID",
        court: "Register court",
        courtName: "Okrožno sodišče Maribor (District Court Maribor)",
        registration: "Registration number",
        registrationValue: "Pending official confirmation",
      }),
      ctaTitle: "Questions about documents?",
      ctaText: "Contact us for current company and project documentation.",
    },
  },
  footer: {
    company: companyName,
    legal: "Legal company information",
    downloads: "Downloads",
    certifications: "Certifications",
    contact: "Contact",
    copyright,
  },
};
