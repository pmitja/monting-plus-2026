import { companyName, sharedContact, street, town, vatNumber } from "./shared";
import type { SiteCopy } from "./types";

export const en: SiteCopy = {
  meta: {
    title: "Assembly crews for steel structures and industrial installation",
    description:
      "Own crews of fitters and welders with a German-speaking foreman for steel structures, conveyor systems and shutdowns in Germany, Austria, Switzerland, Belgium and the Netherlands.",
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
      { label: "Certified", lines: ["SCC", "DIN EN ISO 9606-1", "Work at height"] },
      { label: "We work in", lines: ["DE · AT · CH", "BE · NL"] },
      { label: "Crew", lines: ["25 fitters and welders", "4–6 people now"] },
    ],
  },
  field: {
    label: "Our crew",
    lines: [
      "25 permanently employed fitters and welders who have worked together on sites for years.",
      "Every crew arrives with a German-speaking foreman.",
    ],
  },
  areas: [
    {
      tag: "Steel structures and conveyor systems",
      title: "From the supporting structure to the aligned belt.",
      text: "We erect steel structures, conveyor systems, industrial ventilation systems and event tents, and work on plant shutdowns.",
      cta: { href: "/services", label: "See our services" },
      items: ["Steel structure erection", "Conveyor systems", "Industrial and plant installation", "Industrial ventilation systems", "Event tent assembly"],
    },
    {
      tag: "Shutdowns and welding",
      title: "Complete crews for shutdowns.",
      text: "We also provide welders qualified to DIN EN ISO 9606-1 and ventilation fitters.",
      cta: { href: "/projects", label: "See our projects" },
      items: ["Shutdowns and turnarounds", "Welding to ISO 9606-1"],
    },
  ],
  refs: {
    tag: "Projects",
    title: "Sites our crews have worked on",
    listLabel: "Projects",
    all: "All projects",
    prev: "Previous photo",
    next: "Next photo",
    items: [
      {
        key: "Steel",
        place: "Eisenhüttenstadt, Germany",
        title: "Crane runway girder replacement at a steelworks",
        text: "Replacement of a 78 t crane runway girder (Kranbahnträger) at a steelworks, in a tandem lift with two mobile cranes.",
        facts: ["78 t crane runway girder", "Replacement at a steelworks", "Tandem lift with two mobile cranes"],
      },
      {
        key: "Cement",
        place: "Dotternhausen, Germany",
        title: "Prototype power plant at a cement works",
        text: "Construction of a prototype power plant at a cement works: erection of 850 t of steel structure and a 450 t heat exchanger, with 12 of our own fitters and welders.",
        facts: ["850 t of steel structure", "450 t heat exchanger", "12 fitters and welders"],
      },
      {
        key: "Schwermetall",
        place: "Stolberg, Germany",
        title: "Crane runway girder replacement at Schwermetall",
        text: "Replacement of crane runway girders (Kranbahnträger) with a total length of 220 m in the Schwermetall production hall.",
        facts: ["220 m of crane runway girders", "Removal and installation", "Work from aerial platforms and scaffolding"],
      },
      {
        key: "Aurubis",
        place: "Hamburg, Germany",
        title: "New converter installation at Aurubis",
        text: "Installation of a new converter at the Aurubis copper smelter: steel structure and all mechanical equipment.",
        facts: ["New converter", "Steel structure", "All mechanical equipment"],
      },
      {
        key: "Schwenk",
        place: "Allmendingen, Germany",
        title: "Smaller power plant at the Schwenk cement works",
        text: "Construction of a smaller power plant at the Schwenk cement works: erection of 300 t of steel structure and a 200 t heat exchanger with all associated mechanical equipment.",
        facts: ["300 t of steel structure", "200 t heat exchanger", "All associated mechanical equipment"],
      },
    ],
  },
  models: [
    {
      label: "Within your site organisation",
      title: "Crew per project",
      text: "The crew works to your drawings and schedule, and your site management sets the tasks. We work on a single project or under a long-term, multi-year contract.",
      cta: "Request a crew",
      items: ["4–6 people now", "Up to 12 in the medium term", "Own foreman", "Per project or multi-year contract", "Complete crews for shutdowns"],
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
      { title: "Tools and equipment", text: "We can arrange tools and equipment by agreement.", icon: "tools" },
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
        a: "Per project, or under a long-term, multi-year contract. For a complete work package we agree a lump sum or unit price.",
      },
      {
        q: "Does the crew bring tools and have lodging?",
        a: "The crew does not bring its own tools or equipment, but we can arrange them by agreement. We arrange lodging and travel.",
      },
      {
        q: "Do you have VCA?",
        a: "No. We hold SCC, welder qualifications to DIN EN ISO 9606-1 from TÜV Rheinland, work-at-height training, and operator licences for forklifts, telehandlers and aerial work platforms.",
      },
      {
        q: "Which countries do you work in?",
        a: "Germany, Austria, Switzerland, Belgium and the Netherlands. We have also worked in Sweden. We are based in Lenart, Slovenia.",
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
    models: ["Crew per project", "Complete work package"],
    consent: "I agree that Monting Plus stores my data to process this enquiry.",
    submit: "Send enquiry",
  },
  footer: {
    contact: "Contact",
    pages: "Pages",
    company: "Company",
    legal: "Legal notice",
    country: "Slovenia",
    photoNote: "Photographs in the project galleries are our own, the rest are stand-ins until we publish more site photographs.",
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
          text: "Heavy steel structures, halls, platforms and supporting structures.",
          points: ["Halls and supporting structures", "Bolting and welding", "Platforms, stairs, railings"],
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
        "We are not a staffing agency. We arrive on site as an organised crew, with a foreman and responsibility for our part of the work.",
      facts: [
        { value: "25", label: "Permanently employed fitters and welders" },
        { value: "14 years", label: "Of work abroad for our site manager" },
        { value: "650 t", label: "Of steel structure on one project" },
        { value: "5 countries", label: "Germany, Austria, Switzerland, Belgium, the Netherlands" },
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
