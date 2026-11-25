import Image from "next/image";
import { ArrowRight, ChevronRight, Mail, Menu, MessageCircle, Phone } from "lucide-react";

import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { SiteContent } from "@/lib/site-content";

import { LocaleLinks, NavLinks } from "./nav-client";

/*
 * Shared frame for every v2 page: top bar, header, footer, mobile bar,
 * the page hero and the closing contact band.
 *
 * Every photograph under /images/site is an AI-generated stand-in
 * (fal.ai flux-pro ultra, raw mode; prompts in the .json sidecars).
 * Replace them with own site photographs as soon as they exist.
 */

export const IMG = "/images/site";
export const photo = (name: string) => `${IMG}/${name}.jpg`;

/** Photos for content.home.services, in content order. */
export const servicePhotos = ["steel", "conveyor", "installation", "shutdown", "welding", "hvac"].map(photo);

/** Photos for content.home.projects, in content order. */
export const projectPhotos = ["ref-cement", "ref-shutdown", "ref-ventilation", "ref-wood"].map(photo);

/** Photos for content.pages.industries.cards, in content order. */
export const industryPhotos = ["ind-cement", "ind-lime", "ind-chemical", "ind-energy", "ind-wood", "ind-heavy"].map(photo);

export const wrap = "mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-10";
export const h2Class = "text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.05]";

export const telHref = (phone: string) => `tel:${phone.replaceAll(" ", "")}`;
export const whatsappHref = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;

/* ------------------------------------------------------------------ */
/* Shell                                                                */
/* ------------------------------------------------------------------ */

export function Shell({
  content,
  locale,
  children,
}: {
  content: SiteContent;
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <div className="mp min-h-screen">
      <TopBar content={content} locale={locale} />
      <Header content={content} />
      <main>{children}</main>
      <Footer content={content} />
      <MobileBar content={content} />
    </div>
  );
}

function TopBar({ content, locale }: { content: SiteContent; locale: Locale }) {
  return (
    <div className="bg-night text-[13px] text-white/75">
      <div className={`${wrap} flex h-10 items-center justify-between gap-6`}>
        <div className="flex items-center gap-6">
          <a href={telHref(content.contact.phone)} className="mp-link inline-flex items-center gap-2 font-semibold text-white">
            <Phone className="size-3.5" aria-hidden="true" />
            {content.contact.phone}
          </a>
          <a href={`mailto:${content.contact.email}`} className="mp-link hidden items-center gap-2 sm:inline-flex">
            <Mail className="size-3.5" aria-hidden="true" />
            {content.contact.email}
          </a>
          <span className="hidden lg:inline">{content.contact.response}</span>
        </div>
        <LocaleLinks current={locale} />
      </div>
    </div>
  );
}

function Header({ content }: { content: SiteContent }) {
  const links = content.nav.items.filter((item) => item.href !== "/" && item.href !== "/legal");

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper">
      <div className={`${wrap} flex h-[4.5rem] items-center justify-between gap-8`}>
        <Link href="/" className="flex items-center gap-3">
          <Image src="/images/monting-plus-logo-transparent.png" alt="" width={36} height={40} className="h-10 w-auto" priority />
          <span className="text-[19px] font-extrabold tracking-tight">Monting Plus</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] font-semibold lg:flex">
          <NavLinks items={links} variant="bar" />
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="mp-btn hidden bg-bronze text-white hover:bg-bronze-deep sm:inline-flex">
            {content.nav.quote}
          </Link>
          <details className="group relative lg:hidden">
            <summary
              className="flex size-11 cursor-pointer list-none items-center justify-center border border-rule [&::-webkit-details-marker]:hidden"
              aria-label={content.home.menuLabel}
            >
              <Menu className="size-5" aria-hidden="true" />
            </summary>
            <div className="absolute right-0 top-[calc(100%+0.5rem)] w-64 border border-rule bg-paper p-2 shadow-[0_18px_40px_-20px_rgb(22_25_29/0.5)]">
              <NavLinks items={links} variant="menu" />
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

function Footer({ content }: { content: SiteContent }) {
  const links = content.nav.items.filter((item) => item.href !== "/");

  return (
    <footer className="border-t border-white/10 bg-night pb-20 text-white/70 sm:pb-0">
      <div className={`${wrap} grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]`}>
        <div>
          <div className="flex items-center gap-3">
            <Image src="/images/monting-plus-logo-transparent.png" alt="" width={32} height={36} className="h-9 w-auto" />
            <p className="text-lg font-extrabold text-white">{content.footer.company}</p>
          </div>
          <p className="mt-4 max-w-xs text-[15px] leading-7">{content.contact.address}</p>
          <p className="mt-2 text-sm">
            {content.contact.vat} · {content.contact.managingDirector}
          </p>
        </div>
        <div>
          <p className="mp-tag text-white">{content.footer.contact}</p>
          <ul className="mt-4 grid gap-2 text-[15px]">
            <li><a className="mp-link" href={telHref(content.contact.phone)}>{content.contact.phone}</a></li>
            <li><a className="mp-link" href={`mailto:${content.contact.email}`}>{content.contact.email}</a></li>
            <li>{content.contact.response}</li>
          </ul>
        </div>
        <nav aria-label={content.footer.company}>
          <ul className="grid gap-2 text-[15px]">
            {links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="mp-link">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className={`${wrap} flex flex-col gap-2 border-t border-white/10 py-6 text-[13px] sm:flex-row sm:justify-between`}>
        <p>{content.footer.copyright}</p>
        <p className="max-w-2xl sm:text-right">{content.home.photoNote}</p>
      </div>
    </footer>
  );
}

function MobileBar({ content }: { content: SiteContent }) {
  const [phoneLabel, whatsappLabel] = content.pages.contact.cards.map((card) => card.title);
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-rule bg-paper sm:hidden">
      <a href={telHref(content.contact.phone)} className="flex h-14 items-center justify-center gap-2 text-sm font-bold">
        <Phone className="size-4" aria-hidden="true" />
        {phoneLabel}
      </a>
      <a href={whatsappHref(content.contact.whatsapp)} className="flex h-14 items-center justify-center gap-2 border-l border-rule text-sm font-bold">
        <MessageCircle className="size-4" aria-hidden="true" />
        {whatsappLabel}
      </a>
      <Link href="/contact" className="flex h-14 items-center justify-center bg-bronze text-sm font-bold text-white">
        {content.nav.quote}
      </Link>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Building blocks                                                      */
/* ------------------------------------------------------------------ */

export function SectionHead({ id, title, intro, dark = false }: { id: string; title: string; intro?: string; dark?: boolean }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-16">
      <h2 id={id} className={h2Class}>
        {title}
      </h2>
      {intro ? (
        <p className={`max-w-[36rem] text-lg leading-8 ${dark ? "text-white/70" : "text-ink-soft"}`}>{intro}</p>
      ) : null}
    </div>
  );
}

/**
 * Subpage hero: a site photograph, a breadcrumb, the page title and an
 * optional card on the right (`aside`), the way plant builders open a page.
 */
export function PageHero({
  content,
  eyebrow,
  title,
  description,
  image,
  imagePosition = "object-[65%_center]",
  actions,
  aside,
}: {
  content: SiteContent;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imagePosition?: string;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  const home = content.nav.items.find((item) => item.href === "/")?.label ?? "Monting Plus";

  return (
    <section className="relative isolate overflow-hidden bg-night text-white" aria-labelledby="page-title">
      <div className="absolute inset-0 -z-10">
        <Image src={image} alt="" fill priority sizes="100vw" className={`object-cover ${imagePosition}`} />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(22_26_31/0.94)_0%,rgb(22_26_31/0.8)_42%,rgb(22_26_31/0.2)_80%)] max-md:bg-[linear-gradient(180deg,rgb(22_26_31/0.6)_0%,rgb(22_26_31/0.94)_55%)]" />

      <div className={`${wrap} grid gap-10 pb-12 pt-8 lg:min-h-[30rem] lg:grid-cols-[1fr_auto] lg:items-end lg:pb-14`}>
        <div data-enter="" className="max-w-[46rem] self-end">
          <nav aria-label="Breadcrumb" className="mb-10 lg:mb-16">
            <ol className="flex items-center gap-2 text-[13px] font-semibold text-white/60">
              <li>
                <Link href="/" className="mp-link hover:text-white">{home}</Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="text-white">{eyebrow}</li>
            </ol>
          </nav>
          <h1 id="page-title" className="hyphens-auto text-[clamp(2.1rem,3.9vw,3.5rem)] font-extrabold leading-[1.04]">
            {title}
          </h1>
          <p className="mt-5 max-w-[38rem] text-lg leading-8 text-white/80">{description}</p>
          {actions ? <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div> : null}
        </div>
        {aside ? <div className="w-full sm:w-[23rem]">{aside}</div> : null}
      </div>
    </section>
  );
}

/** In-page anchors stay plain links; everything else goes through the locale-aware Link. */
function SmartLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  if (href.startsWith("#")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <SmartLink href={href} className="mp-btn bg-bronze text-white hover:bg-bronze-deep">
      {children}
      <ArrowRight className="size-4" aria-hidden="true" />
    </SmartLink>
  );
}

export function OutlineButton({ href, children, dark = true }: { href: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <SmartLink
      href={href}
      className={`mp-btn border ${dark ? "border-white/70 text-white hover:border-white hover:bg-white/10" : "border-ink hover:bg-ink hover:text-white"}`}
    >
      {children}
    </SmartLink>
  );
}

/** Closing band: a title, the direct lines, and three ways in. */
export function ContactBand({ content, title, text }: { content: SiteContent; title?: string; text?: string }) {
  const intents = [content.home.heroCrewCta, content.home.heroPackageCta, content.pages.contact.ctaTitle];
  const [phoneLabel, whatsappLabel, emailLabel] = content.pages.contact.cards.map((card) => card.title);

  return (
    <section className="bg-night py-20 text-white lg:py-28" aria-labelledby="contact-title">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16`}>
        <div>
          <h2 id="contact-title" className="text-[clamp(2.2rem,4.2vw,3.75rem)] font-extrabold leading-[1.03]">
            {title ?? content.home.finalTitle}
          </h2>
          <p className="mt-5 max-w-[34rem] text-lg leading-8 text-white/70">{text ?? content.home.finalText}</p>
          <ul className="mt-9 grid gap-3 text-lg font-semibold">
            <li>
              <a href={telHref(content.contact.phone)} className="mp-link inline-flex items-center gap-3">
                <Phone className="size-5 text-bronze-light" aria-hidden="true" />
                <span className="sr-only">{phoneLabel}: </span>
                {content.contact.phone}
              </a>
            </li>
            <li>
              <a href={whatsappHref(content.contact.whatsapp)} className="mp-link inline-flex items-center gap-3">
                <MessageCircle className="size-5 text-bronze-light" aria-hidden="true" />
                {whatsappLabel}
              </a>
            </li>
            <li>
              <a href={`mailto:${content.contact.email}`} className="mp-link inline-flex items-center gap-3">
                <Mail className="size-5 text-bronze-light" aria-hidden="true" />
                <span className="sr-only">{emailLabel}: </span>
                {content.contact.email}
              </a>
            </li>
          </ul>
        </div>
        <ul className="grid content-start gap-3 lg:pt-3">
          {intents.map((label) => (
            <li key={label}>
              <Link
                href="/contact"
                className="mp-row flex min-h-[4.5rem] items-center justify-between gap-6 bg-white px-6 text-lg font-bold text-ink transition-colors hover:bg-bronze-light"
              >
                {label}
                <ArrowRight className="size-5 shrink-0 transition-transform" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
