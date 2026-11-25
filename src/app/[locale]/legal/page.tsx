import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { LegalPageV2 } from "@/components/v2/pages";
import type { Locale } from "@/i18n/routing";
import { getSiteContent } from "@/lib/site-content";

type PageProps = Readonly<{ params: Promise<{ locale: string }> }>;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const content = getSiteContent(locale);
  const page = content.pages.legal;
  return { title: page.title, description: page.description, keywords: content.meta.keywords };
}

export default async function LegalPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <LegalPageV2 content={getSiteContent(locale)} locale={locale as Locale} />;
}
