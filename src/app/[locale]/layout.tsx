import type { Metadata } from "next";
import { Inter, Space_Mono } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { Reveal, SmoothScroll } from "@/components/site/client";
import { SiteNav } from "@/components/site/nav";
import { Contact, Footer } from "@/components/site/sections";
import { routing, type Locale } from "@/i18n/routing";
import { getCopy } from "@/lib/content";

import "../globals.css";
import "@/components/site/grid.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
});

type LayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>;

export async function generateMetadata({ params }: Omit<LayoutProps, "children">): Promise<Metadata> {
  const { locale } = await params;
  const copy = getCopy(locale);
  return {
    metadataBase: new URL("https://monting-plus.eu"),
    title: { default: `${copy.meta.title} | Monting Plus`, template: "%s | Monting Plus" },
    description: copy.meta.description,
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale: paramLocale } = await params;

  if (!hasLocale(routing.locales, paramLocale)) {
    notFound();
  }

  const locale = paramLocale as Locale;
  setRequestLocale(locale);
  const copy = getCopy(locale);

  return (
    <html lang={locale} className={`${inter.variable} ${spaceMono.variable}`}>
      <body>
        <NextIntlClientProvider>
          <div className="rf">
            <SiteNav
              links={copy.nav.links}
              cta={{ href: "#kontakt", label: copy.nav.cta }}
              menuLabel={copy.nav.menu}
              locale={locale}
            />
            <main>{children}</main>
            <Contact copy={copy} />
            <Footer copy={copy} />
            <Reveal />
            <SmoothScroll />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
