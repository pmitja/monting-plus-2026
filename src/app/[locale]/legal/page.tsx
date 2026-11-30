import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { LegalPage } from "@/components/site/pages";
import { getCopy } from "@/lib/content";
import { pageMeta } from "@/lib/meta";

type PageProps = Readonly<{ params: Promise<{ locale: string }> }>;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const page = getCopy(locale).pages.legal;
  return pageMeta(locale, "/legal", page.meta, page.text);
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <LegalPage copy={getCopy(locale)} />;
}
