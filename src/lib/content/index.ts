import { routing, type Locale } from "@/i18n/routing";

import { de } from "./de";
import { en } from "./en";
import { nl } from "./nl";
import { sl } from "./sl";
import { sr } from "./sr";
import type { SiteCopy } from "./types";

export type { SiteCopy } from "./types";

const copy: Record<Locale, SiteCopy> = { sl, de, en, sr, nl };

export function getCopy(locale: string): SiteCopy {
  return copy[locale as Locale] ?? copy[routing.defaultLocale];
}
