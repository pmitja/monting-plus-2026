import { routing, type Locale } from "@/i18n/routing";
import { de } from "./content/de";
import { en } from "./content/en";
import { nl } from "./content/nl";
import { sl } from "./content/sl";
import { sr } from "./content/sr";
import type { SiteContent } from "./content/types";

export type { Card, DetailPage, DetailPageKey, NavItem, Project, SiteContent } from "./content/types";

const content: Record<Locale, SiteContent> = { sl, de, en, sr, nl };

export function getSiteContent(locale: string): SiteContent {
  return content[locale as Locale] ?? content[routing.defaultLocale];
}
