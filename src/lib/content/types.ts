/*
 * One copy object per locale drives every page. Facts only from PRODUCT.md:
 * no testimonials, no durations, no figures beyond the brief.
 */

export type Link = { href: string; label: string };

export type SpecIconName = "crew" | "lead" | "papers" | "tools" | "travel";

/** Opening of every subpage: breadcrumb, title, one paragraph. */
export type PageHead = {
  tag: string;
  title: string;
  text: string;
  /** Short title for <title> and the breadcrumb. */
  meta: string;
};

export type SiteCopy = {
  meta: { title: string; description: string };
  nav: {
    links: Link[];
    cta: string;
    menu: string;
    home: string;
  };
  hero: {
    tag: string;
    title: string;
    crew: string;
    pack: string;
    facts: { label: string; lines: string[] }[];
  };
  field: { label: string; lines: [string, string] };
  areas: {
    tag: string;
    title: string;
    text: string;
    cta: Link;
    items: string[];
  }[];
  refs: {
    tag: string;
    title: string;
    listLabel: string;
    all: string;
    /** Labels for the photo slider buttons. */
    prev: string;
    next: string;
    items: { key: string; place: string; title: string; text: string; facts: string[] }[];
  };
  /** The two ways to hire us, shown as a white and a grey column. */
  models: {
    label: string;
    title: string;
    text: string;
    cta: string;
    items: string[];
  }[];
  /** What is settled before the crew arrives: one row each, with a drawn icon. */
  specs: {
    tag: string;
    title: string;
    rows: { title: string; text: string; icon: SpecIconName }[];
  };
  faq: { tag: string; title: string; items: { q: string; a: string }[] };
  contact: {
    tag: string;
    title: string;
    personLabel: string;
    personRole: string;
    emailLabel: string;
    phoneLabel: string;
    whatsapp: string;
    formTitle: string;
    formText: string;
    fields: {
      name: string;
      company: string;
      email: string;
      phone: string;
      site: string;
      start: string;
      people: string;
      model: string;
      scope: string;
    };
    models: [string, string];
    consent: string;
    submit: string;
  };
  footer: {
    contact: string;
    pages: string;
    company: string;
    legal: string;
    country: string;
    photoNote: string;
  };
  pages: {
    services: PageHead & {
      items: { title: string; text: string; points: string[] }[];
    };
    projects: PageHead;
    about: PageHead & {
      statement: string;
      facts: { value: string; label: string }[];
      teamTag: string;
      teamTitle: string;
      team: { title: string; text: string }[];
      chainTag: string;
      chainTitle: string;
      chain: string[];
      industriesTag: string;
      industriesTitle: string;
      industries: { title: string; text: string }[];
    };
    legal: PageHead & {
      rows: { label: string; value: string }[];
    };
  };
};
