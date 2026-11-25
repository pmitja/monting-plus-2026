"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import type { NavItem } from "@/lib/site-content";

/** Language links that keep the visitor on the page they are reading. */
export function LocaleLinks({ current }: { current: string }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Language" className="flex items-center">
      {routing.locales.map((code) => (
        <Link
          key={code}
          href={pathname}
          locale={code}
          aria-current={code === current ? "true" : undefined}
          className="px-2 py-2 font-bold uppercase text-white/60 hover:text-white aria-[current=true]:text-bronze-light"
        >
          {code}
        </Link>
      ))}
    </nav>
  );
}

function isActive(pathname: string, href: string) {
  return href !== "/" && (pathname === href || pathname.startsWith(`${href}/`));
}

/** Main navigation with the current page marked. */
export function NavLinks({ items, variant }: { items: NavItem[]; variant: "bar" | "menu" }) {
  const pathname = usePathname();

  if (variant === "menu") {
    return items.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        aria-current={isActive(pathname, item.href) ? "page" : undefined}
        className="block px-3 py-3 text-base font-semibold hover:bg-concrete aria-[current=page]:text-bronze"
      >
        {item.label}
      </Link>
    ));
  }

  return items.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      aria-current={isActive(pathname, item.href) ? "page" : undefined}
      className="mp-link py-1 aria-[current=page]:text-bronze"
    >
      {item.label}
    </Link>
  ));
}
