import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { HomePage } from "@/components/site/pages";
import { getCopy } from "@/lib/content";
import { pageMeta } from "@/lib/meta";

type PageProps = Readonly<{ params: Promise<{ locale: string }> }>;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const copy = getCopy(locale);
  return pageMeta(locale, "/", undefined, copy.meta.description);
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HomePage copy={getCopy(locale)} />;
}
