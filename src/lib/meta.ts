import type { Metadata } from "next";

import { routing } from "@/i18n/routing";

/** Path of a page in one locale; the default locale has no prefix. */
export function localePath(locale: string, path: string) {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  return `${prefix}${path === "/" ? "" : path}` || "/";
}

/** Title, description and hreflang links for one page. */
export function pageMeta(locale: string, path: string, title: string | undefined, description: string): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: localePath(locale, path),
      languages: Object.fromEntries(routing.locales.map((code) => [code, localePath(code, path)])),
    },
    openGraph: { title, description, locale, type: "website", siteName: "Monting Plus" },
  };
}
