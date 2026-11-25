export type NavItem = {
  href: string;
  label: string;
};

export type Card = {
  title: string;
  text: string;
  items?: string[];
};

export type Project = {
  title: string;
  meta: string;
  items: string[];
};

export type DetailPageKey =
  | "services"
  | "industries"
  | "certifications"
  | "projects"
  | "team"
  | "about"
  | "contact"
  | "legal";

export type DetailPage = {
  eyebrow: string;
  title: string;
  description: string;
  cards: Card[];
  ctaTitle: string;
  ctaText: string;
};

export type SiteContent = {
  meta: {
    title: string;
    description: string;
    keywords: string[];
  };
  nav: {
    items: NavItem[];
    quote: string;
  };
  contact: {
    phone: string;
    whatsapp: string;
    email: string;
    address: string;
    vat: string;
    managingDirector: string;
    registerCourt: string;
    registrationNumber: string;
    response: string;
  };
  form: {
    title: string;
    description: string;
    submit: string;
    projectTypes: string[];
    fields: Record<
      | "name"
      | "company"
      | "country"
      | "email"
      | "phone"
      | "projectType"
      | "workforce"
      | "startDate",
      string
    >;
  };
  home: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    /** Hero entry for model A (crew on hourly basis). */
    heroCrewCta: string;
    /** Hero entry for model B (complete work package). */
    heroPackageCta: string;
    /** Footer note that the photographs are illustrations, until own site photos exist. */
    photoNote: string;
    menuLabel: string;
    /** Accessible label for the discipline list in the hero. */
    disciplinesLabel: string;
    phases: string[];
    trust: string[];
    /** Exactly four: the about page reads stats[3] as the geography stat. */
    stats: Card[];
    whyTitle: string;
    whyIntro: string;
    why: Card[];
    /** The two ways to work with us: crew on hourly basis, or a full work package. */
    modelsTitle: string;
    modelsIntro: string;
    models: Card[];
    contractorEyebrow: string;
    contractorTitle: string;
    contractorText: string;
    servicesTitle: string;
    servicesIntro: string;
    services: Card[];
    processTitle: string;
    processIntro: string;
    process: Card[];
    workflowTitle: string;
    workflowText: string;
    workflow: string[];
    /** What every deployed crew brings, settled before arrival on site. */
    includedTitle: string;
    includedIntro: string;
    included: string[];
    certificationsTitle: string;
    certificationsIntro: string;
    certifications: string[];
    downloads: string[];
    teamTitle: string;
    teamIntro: string;
    team: Card[];
    projectsTitle: string;
    projectsIntro: string;
    projects: Project[];
    availabilityTitle: string;
    availabilityIntro: string;
    availability: Card[];
    finalTitle: string;
    finalText: string;
  };
  pages: Record<DetailPageKey, DetailPage>;
  footer: {
    company: string;
    legal: string;
    downloads: string;
    certifications: string;
    contact: string;
    copyright: string;
  };
};
