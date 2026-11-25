import type { Card, Project } from "./types";

export const sharedContact = {
  phone: "+386 31 711 346",
  whatsapp: "+386 31 711 346",
  email: "info@monting-plus.eu",
  managingDirector: "Miroslav Milincic",
};

export const companyName = "Monting Plus d.o.o.";
export const vatNumber = "SI56273703";
export const copyright = "© Monting Plus d.o.o. 2026";

export function toCards(pairs: ReadonlyArray<readonly [string, string]>): Card[] {
  return pairs.map(([title, text]) => ({ title, text }));
}

export function certificationCards(certifications: string[], text: string): Card[] {
  return certifications.map((title) => ({ title, text }));
}

export function projectCards(projects: Project[]): Card[] {
  return projects.map((project) => ({
    title: project.title,
    text: project.meta,
    items: project.items,
  }));
}

export function contactCards(labels: { phone: string; whatsapp: string; email: string }): Card[] {
  return [
    { title: labels.phone, text: sharedContact.phone },
    { title: labels.whatsapp, text: sharedContact.whatsapp },
    { title: labels.email, text: sharedContact.email },
  ];
}

export function legalCards(labels: {
  company: string;
  country: string;
  director: string;
  contact: string;
  vat: string;
  court: string;
  courtName: string;
  registration: string;
  registrationValue: string;
}): Card[] {
  return toCards([
    [
      labels.company,
      `${companyName}\nKrajgerjeva ulica 19D\n2230 Lenart v Slov. Goricah\n${labels.country}`,
    ],
    [labels.director, sharedContact.managingDirector],
    [labels.contact, `${sharedContact.phone}\n${sharedContact.email}`],
    [labels.vat, vatNumber],
    [labels.court, labels.courtName],
    [labels.registration, labels.registrationValue],
  ]);
}
