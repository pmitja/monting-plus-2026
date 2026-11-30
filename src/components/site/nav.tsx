"use client";

import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Link, usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

import "./nav.css";

/*
 * Site-wide header: transparent over a dark hero (any element marked
 * data-nav-overlay), white once the page moves past it. On small screens
 * the burger opens a full-screen menu whose rows rise in one after another.
 */

type NavLink = { href: string; label: string };

const closeLabel: Record<Locale, string> = {
  sl: "Zapri meni",
  de: "Menü schließen",
  en: "Close menu",
  sr: "Zatvori meni",
  nl: "Menu sluiten",
};

const languageLabel: Record<Locale, string> = {
  sl: "Jezik",
  de: "Sprache",
  en: "Language",
  sr: "Jezik",
  nl: "Taal",
};

const languageName: Record<Locale, string> = {
  sl: "Slovenščina",
  de: "Deutsch",
  en: "English",
  sr: "Srpski",
  nl: "Nederlands",
};

function isActive(pathname: string, href: string) {
  return !href.startsWith("#") && href !== "/" && (pathname === href || pathname.startsWith(`${href}/`));
}

/** In-page anchors stay plain links; page links go through the locale-aware Link. */
function NavAnchor({
  href,
  className,
  current,
  onClick,
  style,
  children,
}: {
  href: string;
  className?: string;
  current?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const props = { className, onClick, style, "aria-current": current ? ("page" as const) : undefined };
  if (href.startsWith("#")) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...props}>
      {children}
    </Link>
  );
}

export function SiteNav({
  links,
  cta,
  home = "/",
  menuLabel,
  locale,
  languages = true,
}: {
  links: NavLink[];
  cta: NavLink;
  /** Where the logo goes: "/" or an anchor such as "#top". */
  home?: string;
  menuLabel: string;
  locale: Locale;
  /** Show the language switcher (off on single-language pages). */
  languages?: boolean;
}) {
  const pathname = usePathname();
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  // Tone: dark while a hero marked data-nav-overlay sits under the header.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const hero = document.querySelector<HTMLElement>("[data-nav-overlay]");
      const head = 64;
      setDark(hero ? hero.getBoundingClientRect().bottom > head : false);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Menu: Escape closes, the page behind does not scroll, a wide screen closes it.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // Language list: closes on an outside click or Escape.
  useEffect(() => {
    if (!lang) return;
    const onDown = (event: PointerEvent) => {
      if (!langRef.current?.contains(event.target as Node)) setLang(false);
    };
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setLang(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [lang]);

  const close = () => setOpen(false);
  const tone = open || dark ? "dark" : "light";

  return (
    <div className="sn">
      <header className="sn-head" data-tone={tone} data-open={open || undefined}>
        <div className="sn-head__in">
          <NavAnchor href={home} className="sn-brand" onClick={close}>
            <Image src="/images/monting-plus-logo-transparent.png" alt="" width={27} height={30} priority style={{ width: "auto", height: 30 }} />
            <span>
              Monting
              <br />
              Plus
            </span>
          </NavAnchor>

          <nav className="sn-nav" aria-label="Main">
            {links.map((link, i) => (
              <NavAnchor
                key={link.href}
                href={link.href}
                className="sn-link"
                current={isActive(pathname, link.href)}
                style={{ "--i": i } as React.CSSProperties}
              >
                {link.label}
              </NavAnchor>
            ))}
          </nav>

          <div className="sn-head__end">
            {languages ? (
              <div className="sn-lang" ref={langRef} data-open={lang || undefined}>
                <button
                  type="button"
                  aria-expanded={lang}
                  aria-controls="sn-lang-list"
                  aria-label={`${languageLabel[locale]}: ${languageName[locale]}`}
                  onClick={() => setLang((v) => !v)}
                >
                  {locale}
                  <ChevronDown aria-hidden="true" />
                </button>
                <ul id="sn-lang-list" inert={!lang}>
                  {routing.locales.map((code) => (
                    <li key={code}>
                      <Link
                        href={pathname}
                        locale={code}
                        lang={code}
                        aria-current={code === locale ? "true" : undefined}
                        onClick={() => setLang(false)}
                      >
                        {languageName[code]}
                        <span>{code}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <NavAnchor href={cta.href} className="sn-btn" onClick={close}>
              {cta.label}
              <ArrowRight aria-hidden="true" />
            </NavAnchor>
            <button
              ref={burgerRef}
              type="button"
              className="sn-burger"
              aria-expanded={open}
              aria-controls="sn-menu"
              aria-label={open ? closeLabel[locale] : menuLabel}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div id="sn-menu" className="sn-menu" data-open={open || undefined} inert={!open}>
        <nav aria-label="Main">
          {links.map((link, i) => (
            <NavAnchor
              key={link.href}
              href={link.href}
              current={isActive(pathname, link.href)}
              onClick={close}
              style={{ "--i": i } as React.CSSProperties}
            >
              <span className="sn-menu__num">{String(i + 1).padStart(2, "0")}</span>
              {link.label}
              <ArrowRight aria-hidden="true" />
            </NavAnchor>
          ))}
        </nav>
        <div className="sn-menu__foot" style={{ "--i": links.length } as React.CSSProperties}>
          {languages ? (
            <div className="sn-menu__langs" aria-label={languageLabel[locale]} role="group">
              {routing.locales.map((code) => (
                <Link
                  key={code}
                  href={pathname}
                  locale={code}
                  lang={code}
                  aria-current={code === locale ? "true" : undefined}
                  aria-label={languageName[code]}
                  onClick={close}
                >
                  {code}
                </Link>
              ))}
            </div>
          ) : null}
          <NavAnchor href={cta.href} className="sn-btn sn-btn--paper" onClick={close}>
            {cta.label}
            <ArrowRight aria-hidden="true" />
          </NavAnchor>
        </div>
      </div>
    </div>
  );
}
