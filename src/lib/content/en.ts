import { companyName, sharedContact, street, town, vatNumber } from "./shared";
import type { SiteCopy } from "./types";

export const en: SiteCopy = {
  meta: {
    title: "Assembly crews for steel structures and industrial installation",
    description:
      "Own crews of fitters and welders with a German-speaking foreman for steel structures, conveyor systems and shutdowns in Germany, Austria and Benelux.",
  },
  nav: {
    links: [
      { href: "/services", label: "Services" },
      { href: "/projects", label: "Projects" },
      { href: "/about", label: "Company" },
    ],
    cta: "Send an enquiry",
    menu: "Open menu",
    home: "Home",
  },
  hero: {
    tag: "Assembly crews from Slovenia",
    title: "Our own crews for steel structures, conveyor systems and industrial installation.",
    crew: "Request a crew",
    pack: "Award a work package",
    facts: [
      { label: "Certified", lines: ["EN 1090 EXC4", "SCC", "DIN EN ISO 9606-1"] },
      { label: "We work in", lines: ["Germany, Austria", "Benelux"] },
      { label: "Crew", lines: ["25 fitters and welders", "4–6 people now"] },
    ],
  },
  field: {
    label: "Our crew",
    lines: [
      "25 permanently employed fitters and welders who have worked together on sites for years.",
      "Every crew arrives with a German-speaking foreman and its own tools.",
    ],
  },
  areas: [
    {
      tag: "Steel structures and conveyor systems",
      text: "We erect steel structures up to EXC4 under EN 1090 and conveyor systems from the supporting structure to the aligned belt.",
      cta: { href: "/services", label: "See our services" },
      items: ["Steel structure erection", "Conveyor systems", "Industrial and plant installation"],
    },
    {
      tag: "Shutdowns and welding",
      text: "For shutdowns we bring complete crews, plus welders qualified to DIN EN ISO 9606-1 and fitters for ventilation.",
      cta: { href: "/projects", label: "See our projects" },
      items: ["Shutdowns and turnarounds", "Welding to ISO 9606-1", "Ventilation and air conditioning"],
    },
  ],
  refs: {
    tag: "Projects",
    title: "Sites our crews have worked on",
    listLabel: "Projects",
    all: "All projects",
    items: [
      {
        key: "Cement",
        place: "Germany",
        title: "Cement plant",
        text: "Erection of 650 t of steel structure and installation of a heat exchanger, with 12 of our own fitters and welders.",
        facts: ["12 fitters and welders", "650 t of steel structure", "Heat exchanger"],
      },
      {
        key: "Shutdown",
        place: "Germany",
        title: "Industrial ventilation",
        text: "Installation of ventilation and industrial ducts during a plant shutdown, coordinated with the shutdown management.",
        facts: ["During the shutdown", "Industrial ducts", "Ventilation systems"],
      },
      {
        key: "Air",
        place: "Airinotec",
        title: "Industrial ventilation for Airinotec",
        text: "On-site installation of industrial ventilation units, with our crew and our own foreman.",
        facts: ["Ventilation units", "On-site installation", "Own foreman"],
      },
      {
        key: "Wood",
        place: "Binderholz",
        title: "Wood industry at Binderholz",
        text: "Industrial installation in a wood processing plant, coordinated directly on site.",
        facts: ["Wood processing", "Industrial installation", "On-site coordination"],
      },
    ],
  },
  models: [
    {
      label: "Within your site organisation",
      title: "Crew on hourly rates",
      text: "The crew works to your drawings and schedule, and your site management sets the tasks. We bill the hours worked.",
      cta: "Request a crew",
      items: ["4–6 people now", "Up to 12 in the medium term", "Own foreman", "Billed by the hour", "Complete crews for shutdowns"],
    },
    {
      label: "Agreed scope, deadline and price",
      title: "Complete work package",
      text: "We take on the erection of a steel structure, a conveyor system or another self-contained package and are liable for the work.",
      cta: "Award a work package",
      items: ["Lump sum or unit price", "Liability for the work", "Contract for work, not labour leasing"],
    },
  ],
  specs: {
    tag: "Before arrival",
    title: "What we settle before the crew reaches your site",
    rows: [
      { title: "Crew size", text: "4–6 people now, up to 12 in the medium term, complete crews for shutdowns.", icon: "crew" },
      { title: "Leadership", text: "Every crew has a German-speaking foreman. Our site manager has 14 years of work abroad.", icon: "lead" },
      { title: "Posting", text: "A1 certificates and the posting notification in the country of work, done before departure.", icon: "papers" },
      { title: "Tools", text: "The crew arrives with its own tools and equipment.", icon: "tools" },
      { title: "Lodging and travel", text: "We arrange the crew's lodging and travel.", icon: "travel" },
    ],
  },
  faq: {
    tag: "Questions",
    title: "Questions about posting and work on site",
    items: [
      {
        q: "Is this labour leasing?",
        a: "No. We work under a contract for work or as a subcontractor. Our foreman leads the crew, your site management sets scope and deadlines.",
      },
      {
        q: "How many people can you provide?",
        a: "4 to 6 people now, up to 12 in the medium term. Complete crews for shutdowns are planned with you in advance.",
      },
      {
        q: "Who handles A1 and the posting notification?",
        a: "We do. A1 certificates and the notification in the country of work are done before the crew leaves.",
      },
      {
        q: "How do you bill?",
        a: "By the hours worked, or as a lump sum or unit price for an agreed work package.",
      },
      {
        q: "Does the crew bring tools and have lodging?",
        a: "The crew arrives with its own tools and equipment. We arrange lodging and travel.",
      },
      {
        q: "Do you have VCA?",
        a: "No. We hold SCC, EN 1090 EXC4 and welder qualifications to DIN EN ISO 9606-1.",
      },
      {
        q: "Which countries do you work in?",
        a: "So far Germany, Austria, Belgium and Sweden. We are based in Lenart, Slovenia.",
      },
      {
        q: "How fast do we get a quote?",
        a: "We reply within one working day, with a proposed crew and billing method.",
      },
    ],
  },
  contact: {
    tag: "Contact",
    title: "An enquiry for your site",
    personLabel: "Your contact",
    personRole: "Managing director",
    emailLabel: "Email",
    phoneLabel: "Phone",
    whatsapp: "WhatsApp",
    formTitle: "Enquiry form",
    formText: "With the location, scope, start date and headcount we can prepare a quote. We reply within one working day.",
    fields: {
      name: "Full name",
      company: "Company",
      email: "Email",
      phone: "Phone",
      site: "Site location",
      start: "Start date",
      people: "Number of people",
      model: "Model",
      scope: "Scope of work",
    },
    models: ["Crew on hourly rates", "Complete work package"],
    consent: "I agree that Monting Plus stores my data to process this enquiry.",
    submit: "Send enquiry",
  },
  footer: {
    contact: "Contact",
    pages: "Pages",
    company: "Company",
    legal: "Legal notice",
    country: "Slovenia",
    photoNote: "The photographs are stand-ins until we publish our own site photographs.",
  },
  pages: {
    services: {
      tag: "Services",
      meta: "Services",
      title: "Erection of steel structures, conveyor systems and industrial plant",
      text: "Our own crews with a foreman on site, to reinforce your site or to take on a complete work package.",
      items: [
        {
          title: "Steel structure erection",
          text: "Heavy steel structures, halls, platforms and supporting structures to EN 1090, up to execution class EXC4.",
          points: ["EN 1090 EXC4", "Bolting and welding", "Platforms, stairs, railings"],
        },
        {
          title: "Conveyor systems",
          text: "Belt conveyors and material handling systems, from the supporting structure to the aligned, handed-over belt.",
          points: ["Belt conveyors", "Supporting structures", "Alignment and handover"],
        },
        {
          title: "Industrial installation",
          text: "Plant and machine installation, industrial platforms and rebuilds of existing lines.",
          points: ["Plant installation", "Industrial platforms", "Line rebuilds"],
        },
        {
          title: "Shutdowns and turnarounds",
          text: "Complete crews for planned plant shutdowns and urgent work where every hour counts.",
          points: ["Planned shutdowns", "Turnarounds", "Urgent work"],
        },
        {
          title: "Welding",
          text: "Welders qualified to DIN EN ISO 9606-1 for structures, shutdowns and installation on site.",
          points: ["DIN EN ISO 9606-1", "Structural welding", "Welding on site"],
        },
        {
          title: "Ventilation and air conditioning",
          text: "Industrial ducts, ventilation systems and air handling units.",
          points: ["Industrial ducts", "Ventilation systems", "Air handling units"],
        },
      ],
    },
    projects: {
      tag: "Projects",
      meta: "Projects",
      title: "Projects our crews have worked on",
      text: "Type of project, scope and the crew's role. We name clients only where they allow it.",
    },
    about: {
      tag: "Company",
      meta: "Company",
      title: "An assembly company from Slovenia with its own crews for sites across Europe",
      text: "We are based in Lenart, Slovenia. We send our own fitters and welders to sites abroad, led by our own foreman.",
      statement:
        "We are not a staffing agency. We arrive on site as an organised crew, with a foreman, tools and responsibility for our part of the work.",
      facts: [
        { value: "25", label: "Permanently employed fitters and welders" },
        { value: "14 years", label: "Of work abroad for our site manager" },
        { value: "650 t", label: "Of steel structure on one project" },
        { value: "4 countries", label: "Germany, Austria, Belgium, Sweden" },
      ],
      teamTag: "Team",
      teamTitle: "The people who come to your site",
      team: [
        { title: "Site manager", text: "14 years of industrial installation abroad. Coordinates directly with your project manager." },
        { title: "Foremen", text: "Speak German and lead the work, safety and reporting on site." },
        { title: "Fitters and welders", text: "A permanent crew, used to industrial sites. Welders qualified to ISO 9606-1." },
      ],
      chainTag: "Leadership",
      chainTitle: "Who reports to whom on site",
      chain: ["Client's project manager", "Monting Plus site manager", "Foremen", "Fitters and welders"],
      industriesTag: "Industries",
      industriesTitle: "Plants we work in",
      industries: [
        { title: "Cement", text: "Installation and shutdowns in cement plants." },
        { title: "Lime", text: "Work in hot and dusty environments." },
        { title: "Chemicals", text: "Coordinated installation in regulated plants." },
        { title: "Energy", text: "Steel structures, ducts and technical systems." },
        { title: "Wood processing", text: "Conveyor systems and industrial plant." },
        { title: "Heavy industry", text: "Crews for demanding projects across Europe." },
      ],
    },
    legal: {
      tag: "Legal notice",
      meta: "Legal notice",
      title: "Legal notice and company details",
      text: `Details of ${companyName} for business partners.`,
      rows: [
        { label: "Company", value: companyName },
        { label: "Address", value: `${street}\n${town}\nSlovenia` },
        { label: "Managing director", value: sharedContact.managingDirector },
        { label: "Phone", value: sharedContact.phone },
        { label: "Email", value: sharedContact.email },
        { label: "VAT ID", value: vatNumber },
        { label: "Register court", value: "District Court of Maribor (Okrožno sodišče Maribor)" },
        { label: "Registration number", value: "Awaiting official confirmation" },
      ],
    },
  },
};
