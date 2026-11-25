import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { HomePageV2 } from "@/components/home/home-page-v2";
import type { Locale } from "@/i18n/routing";
import { getSiteContent } from "@/lib/site-content";

type PageProps = Readonly<{
  params: Promise<{ locale: string }>;
}>;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const content = getSiteContent(locale);

  return {
    title: content.meta.title,
    description: content.meta.description,
    keywords: content.meta.keywords,
    other: { "page-type": "service", "site-kind": "other" },
  };
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <HomePageV2 content={getSiteContent(locale)} locale={locale as Locale} />;
}
