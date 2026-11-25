import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { IndustriesPageV2 } from "@/components/v2/pages";
import type { Locale } from "@/i18n/routing";
import { getSiteContent } from "@/lib/site-content";

type PageProps = Readonly<{ params: Promise<{ locale: string }> }>;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const content = getSiteContent(locale);
  const page = content.pages.industries;
  return { title: page.title, description: page.description, keywords: content.meta.keywords };
}

export default async function IndustriesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <IndustriesPageV2 content={getSiteContent(locale)} locale={locale as Locale} />;
}
