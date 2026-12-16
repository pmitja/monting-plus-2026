import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";
import type { SiteCopy } from "@/lib/content";
import type { PageHead } from "@/lib/content/types";
import { companyName, copyright, sharedContact, tel, town, whatsapp } from "@/lib/content/shared";

import { FaqAccordion, PlayOnView } from "./client";
import { SpecIcon } from "./spec-icons";

/*
 * Photographs under /images/site: ref-* are own site photographs, the rest
 * are AI-generated stand-ins (see the .json sidecars). Replace those with own ones.
 */
export const site = (name: string) => `/images/site/${name}.jpg`;

/* ------------------------------------------------------------------ */
/* Opening of a subpage: photograph, breadcrumb, title, one line, CTA  */
/* ------------------------------------------------------------------ */

export function PageHero({ copy, head, image }: { copy: SiteCopy; head: PageHead; image: string }) {
  return (
    <section className="rf-hero rf-hero--page rf-dark" aria-labelledby="page-title" data-nav-overlay="">
      <div className="rf-hero__img">
        <Image src={image} alt="" fill priority sizes="100vw" />
      </div>
      <div className="rf-hero__body">
        <div className="rf-enter">
          <nav aria-label="Breadcrumb" className="rf-crumbs">
            <Link href="/" className="rf-link">
              {copy.nav.home}
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{head.meta}</span>
          </nav>
          <h1 id="page-title">{head.title}</h1>
          <p className="rf-hero__text">{head.text}</p>
          <div className="rf-hero__actions">
            <a href="#kontakt" className="rf-btn rf-btn--paper">
              {copy.nav.cta}
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Section heading block: black tag, then a large line. */
export function Head({ id, tag, title, wide }: { id: string; tag: string; title: string; wide?: boolean }) {
  return (
    <>
      <h2 id={id} className="rf-tag">
        {tag}
      </h2>
      <p className={`rf-lede${wide ? " rf-lede--wide" : ""}`}>{title}</p>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* A wide photograph over a two-column row: text left, short list right */
/* ------------------------------------------------------------------ */

export function BandRow({
  id,
  image,
  label,
  title,
  text,
  items,
  icons,
  cta,
  titleAsTag,
  heading,
  media,
}: {
  id: string;
  image: string;
  label?: string;
  title: string;
  text: string;
  items: string[];
  icons?: React.ComponentType<{ "aria-hidden"?: boolean }>[];
  cta?: { href: string; label: string };
  /** Home page style: the title sits in the black tag, `heading` is the large line and the text sits under it. */
  titleAsTag?: boolean;
  heading?: string;
  /** Replaces the single photograph, e.g. with a slider. */
  media?: React.ReactNode;
}) {
  return (
    <section id={id} className="rf-sec" aria-labelledby={`${id}-title`}>
      <div className="rf-wrap rf-cross">
        {media ?? (
          <div className="rf-band">
            <Image src={image} alt="" fill sizes="(min-width: 1440px) 1360px, 100vw" />
          </div>
        )}
        <div className="rf-grid rf-grid--area border-t border-[var(--line)]">
          <div className="rf-pad rf-area">
            {titleAsTag ? (
              <>
                <p className="rf-tag">{title}</p>
                <h2 id={`${id}-title`} className="rf-lede">
                  {heading}
                </h2>
                <p className="rf-body mt-5 max-w-[46ch] text-[17px]">{text}</p>
              </>
            ) : (
              <>
                {label ? <p className="rf-label">{label}</p> : null}
                <h2 id={`${id}-title`} className="rf-title">
                  {title}
                </h2>
                <p className="rf-body mt-5 max-w-[46ch] text-[17px]">{text}</p>
              </>
            )}
            {cta ? (
              <Link href={cta.href} className="rf-btn rf-btn--ink">
                {cta.label}
                <ArrowRight aria-hidden="true" />
              </Link>
            ) : null}
          </div>
          <div className="rf-rows-col">
            <ul className="rf-rows">
              {items.map((item, j) => {
                const Icon = icons?.[j];
                return (
                  <li key={item}>
                    {Icon ? <Icon aria-hidden /> : <span className="rf-mono text-[var(--muted)]">{String(j + 1).padStart(2, "0")}</span>}
                    <span>{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Models: a white and a grey column                                    */
/* ------------------------------------------------------------------ */

export function Models({ copy }: { copy: SiteCopy }) {
  return (
    <section id="sodelovanje" className="rf-sec" aria-label={copy.models.map((m) => m.title).join(" / ")}>
      <div className="rf-wrap rf-cross">
        <div className="rf-models">
          {copy.models.map((model, i) => (
            <div key={model.title} className={`rf-model${i === 1 ? " rf-model--grey" : ""}`}>
              <header className="rf-model__head">
                <p className="rf-kicker">{model.label}</p>
                <h2>{model.title}</h2>
              </header>
              <div className="rf-model__body">
                <p>{model.text}</p>
                <a href="#kontakt" className="rf-btn rf-btn--ink">
                  {model.cta}
                  <ArrowRight aria-hidden="true" />
                </a>
              </div>
              <ol className={`rf-model__rows${i === 0 ? " rf-model__rows--two" : ""}`}>
                {model.items.map((item, j) => (
                  <li key={item}>
                    {item}
                    <span className="rf-mono text-[var(--muted)]">{String(j + 1).padStart(2, "0")}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Spec rows with drawn isometric icons                                 */
/* ------------------------------------------------------------------ */

export function Specs({ copy }: { copy: SiteCopy }) {
  return (
    <section className="rf-sec" aria-labelledby="specs-title">
      <div className="rf-wrap rf-cross">
        <div className="rf-pad">
          <Head id="specs-title" tag={copy.specs.tag} title={copy.specs.title} wide />
        </div>
        <PlayOnView className="rf-specs">
          {copy.specs.rows.map((row) => (
            <div key={row.title} className="rf-spec">
              <h3>{row.title}</h3>
              <p>{row.text}</p>
              <div className="rf-spec__icon">
                <SpecIcon name={row.icon} />
              </div>
            </div>
          ))}
        </PlayOnView>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                  */
/* ------------------------------------------------------------------ */

export function Faq({ copy }: { copy: SiteCopy }) {
  return (
    <section id="vprasanja" className="rf-sec" aria-labelledby="faq-title">
      <div className="rf-wrap rf-cross">
        <div className="rf-grid rf-grid--faq">
          <div className="rf-pad">
            <Head id="faq-title" tag={copy.faq.tag} title={copy.faq.title} />
          </div>
          <FaqAccordion items={copy.faq.items} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Card grid: a numbered circle, a title, a line                        */
/* ------------------------------------------------------------------ */

export function Cards({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="rf-cards">
      {items.map((item, i) => (
        <li key={item.title} className="rf-card">
          <span className="rf-card__badge" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Contact: closes every page                                           */
/* ------------------------------------------------------------------ */

export function Contact({ copy }: { copy: SiteCopy }) {
  const c = copy.contact;
  const f = c.fields;
  const initials = sharedContact.managingDirector
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <section id="kontakt" className="rf-sec" aria-labelledby="contact-title">
      <div className="rf-wrap rf-cross">
        <div className="rf-grid rf-grid--faq">
          <div className="rf-pad rf-contact__left">
            <Head id="contact-title" tag={c.tag} title={c.title} />
            <div className="rf-lines">
              <div>
                <span className="rf-label">{c.emailLabel}</span>
                <a className="rf-link justify-self-start" href={`mailto:${sharedContact.email}`}>
                  {sharedContact.email}
                </a>
              </div>
              <div>
                <span className="rf-label">{c.phoneLabel}</span>
                <a className="rf-link justify-self-start" href={tel(sharedContact.phone)}>
                  {sharedContact.phone}
                </a>
              </div>
              <div>
                <span className="rf-label">{c.whatsapp}</span>
                <a className="rf-link justify-self-start" href={whatsapp(sharedContact.whatsapp)}>
                  {sharedContact.whatsapp}
                </a>
              </div>
            </div>
            <div className="rf-person">
              <span className="rf-person__mark" aria-hidden="true">
                {initials}
              </span>
              <div className="rf-mono">
                <p className="rf-label">{c.personLabel}</p>
                <p className="mt-1 text-[14px] font-bold uppercase">{sharedContact.managingDirector}</p>
                <p className="uppercase text-[var(--muted)]">{c.personRole}</p>
              </div>
            </div>
          </div>

          <div className="rf-pad">
            <h3 className="text-[1.6rem] font-[450] leading-tight tracking-[-0.03em]">{c.formTitle}</h3>
            <p className="rf-body mt-3 max-w-[52ch]">{c.formText}</p>
            <form className="rf-form mt-8" action={`mailto:${sharedContact.email}`} method="post" encType="text/plain">
              <Field id="name" label={f.name} autoComplete="name" required />
              <Field id="company" label={f.company} autoComplete="organization" />
              <Field id="email" label={f.email} type="email" autoComplete="email" required />
              <Field id="phone" label={f.phone} type="tel" autoComplete="tel" />
              <Field id="site" label={f.site} required />
              <Field id="start" label={f.start} type="date" />
              <Field id="people" label={f.people} inputMode="numeric" />
              <div className="rf-field-f">
                <label htmlFor="f-model">{f.model}</label>
                <select id="f-model" name="model" defaultValue={c.models[0]}>
                  {c.models.map((model) => (
                    <option key={model}>{model}</option>
                  ))}
                </select>
              </div>
              <div className="rf-field-f rf-span">
                <label htmlFor="f-scope">{f.scope}</label>
                <textarea id="f-scope" name="scope" />
              </div>
              <label className="rf-consent rf-span">
                <input type="checkbox" name="consent" required />
                {c.consent}
              </label>
              <div className="rf-span">
                <button type="submit" className="rf-btn rf-btn--ink w-full sm:w-auto">
                  {c.submit}
                  <ArrowRight aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  type = "text",
  ...rest
}: { id: string; label: string; type?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="rf-field-f">
      <label htmlFor={`f-${id}`}>{label}</label>
      <input id={`f-${id}`} name={id} type={type} {...rest} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                               */
/* ------------------------------------------------------------------ */

export function Footer({ copy }: { copy: SiteCopy }) {
  return (
    <footer className="rf-foot rf-dark">
      <div className="rf-wrap rf-cross">
        <div className="rf-foot__grid">
          <div className="rf-foot__big grid content-start gap-5">
            <p className="rf-label">{copy.footer.contact}</p>
            <a className="rf-link justify-self-start" href={`mailto:${sharedContact.email}`}>
              {sharedContact.email}
            </a>
            <a className="rf-link justify-self-start" href={tel(sharedContact.phone)}>
              {sharedContact.phone}
            </a>
          </div>
          <nav aria-labelledby="foot-pages">
            <p id="foot-pages" className="rf-label">
              {copy.footer.pages}
            </p>
            <ul>
              <li>
                <Link className="rf-link" href="/">
                  {copy.nav.home}
                </Link>
              </li>
              {copy.nav.links.map((link) => (
                <li key={link.href}>
                  <Link className="rf-link" href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a className="rf-link" href="#kontakt">
                  {copy.contact.tag}
                </a>
              </li>
            </ul>
          </nav>
          <div>
            <p className="rf-label">{copy.footer.company}</p>
            <ul>
              <li className="py-1.5">{companyName}</li>
              <li className="py-1.5">
                {town.replace(/^\d+\s/, "")}, {copy.footer.country}
              </li>
            </ul>
          </div>
          <div>
            <p className="rf-label">{copy.footer.legal}</p>
            <ul>
              <li>
                <Link className="rf-link" href="/legal">
                  {copy.footer.legal}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="rf-foot__base">
          <span className="rf-brand text-white">
            Monting
            <br />
            Plus
          </span>
          <span>{copyright}</span>
          <span>{copy.footer.photoNote}</span>
        </div>
      </div>
    </footer>
  );
}
