import Image from "next/image";
import {
  ArrowRight,
  CalendarRange,
  Check,
  Clock3,
  Download,
  FileCheck2,
  HardHat,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  UserCog,
  Users,
  UsersRound,
  Wrench,
} from "lucide-react";

import {
  Certifications,
  Included,
  Models,
  Process,
  Proof,
  References,
  Services,
  Team,
  TrustStrip,
} from "@/components/home/home-page-v2";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { teamCopy } from "@/lib/content/team-copy";
import type { SiteContent } from "@/lib/site-content";

import {
  ContactBand,
  OutlineButton,
  PageHero,
  PrimaryButton,
  SectionHead,
  Shell,
  h2Class,
  industryPhotos,
  photo,
  projectPhotos,
  servicePhotos,
  telHref,
  whatsappHref,
  wrap,
} from "./chrome";
import { InquiryFormV2, TeamRequestFormV2 } from "./forms";

type PageProps = { content: SiteContent; locale: Locale };

/* ------------------------------------------------------------------ */
/* Small shared pieces                                                  */
/* ------------------------------------------------------------------ */

/** White card on the hero with up to three figures, like a project data sheet. */
function FigureCard({ title, figures }: { title: string; figures: { value: string; label: string }[] }) {
  return (
    <aside className="bg-paper p-6 text-ink" aria-label={title}>
      <p className="mp-tag text-bronze">{title}</p>
      <dl className="mt-4 grid grid-cols-3 border-t border-rule pt-4">
        {figures.slice(0, 3).map((figure, i) => (
          <div key={figure.label} className={i > 0 ? "border-l border-rule pl-3" : "pr-2"}>
            <dt className="mp-num text-[1.75rem] leading-none">{figure.value}</dt>
            <dd className="mt-1.5 pr-1 text-xs leading-4 text-ink-soft">{figure.label}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

function statFigures(content: SiteContent) {
  return content.home.stats.map((stat) => ({ value: stat.title, label: stat.text }));
}

/* ------------------------------------------------------------------ */
/* Services                                                             */
/* ------------------------------------------------------------------ */

export function ServicesPageV2({ content, locale }: PageProps) {
  const page = content.pages.services;

  return (
    <Shell content={content} locale={locale}>
      <PageHero
        content={content}
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        image={photo("proof")}
        imagePosition="object-[70%_40%]"
        actions={
          <>
            <PrimaryButton href="/contact">{content.home.heroCrewCta}</PrimaryButton>
            <OutlineButton href="/contact">{content.home.heroPackageCta}</OutlineButton>
          </>
        }
        aside={<FigureCard title="Monting Plus" figures={statFigures(content)} />}
      />
      <TrustStrip content={content} />

      <section className="py-20 lg:py-24" aria-labelledby="service-list-title">
        <div className={wrap}>
          <SectionHead id="service-list-title" title={content.home.servicesTitle} intro={content.home.servicesIntro} />
          <ol className="mt-14 grid gap-16 lg:gap-20">
            {page.cards.map((card, i) => {
              const flip = i % 2 === 1;
              return (
                <li key={card.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                  <div className={`mp-tile relative aspect-[4/3] overflow-hidden bg-concrete ${flip ? "lg:order-2" : ""}`}>
                    <Image src={servicePhotos[i % servicePhotos.length]} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                  </div>
                  <div>
                    <span className="mp-num text-[13px] tracking-wide text-ink-soft">
                      {String(i + 1).padStart(2, "0")}
                      <span className="text-rule"> / {String(page.cards.length).padStart(2, "0")}</span>
                    </span>
                    <h3 className="mt-3 text-[clamp(1.6rem,2.6vw,2.25rem)] font-extrabold leading-tight">{card.title}</h3>
                    <p className="mt-4 max-w-[34rem] text-lg leading-8 text-ink-soft">{card.text}</p>
                    {card.items?.length ? (
                      <ul className="mt-7 grid max-w-[34rem] border-t border-rule">
                        {card.items.map((entry) => (
                          <li key={entry} className="flex items-center gap-3 border-b border-rule py-3.5 text-base font-semibold">
                            <Check className="size-4 shrink-0 text-bronze" aria-hidden="true" />
                            {entry}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <Link href="/contact" className="mp-link mt-7 inline-flex items-center gap-2 text-base font-bold">
                      {content.nav.quote}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <Models content={content} />
      <Included content={content} />
      <Process content={content} />
      <ContactBand content={content} title={page.ctaTitle} text={page.ctaText} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Industries                                                           */
/* ------------------------------------------------------------------ */

export function IndustriesPageV2({ content, locale }: PageProps) {
  const page = content.pages.industries;

  return (
    <Shell content={content} locale={locale}>
      <PageHero
        content={content}
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        image={photo("page-industries")}
        actions={
          <>
            <PrimaryButton href="/contact">{content.nav.quote}</PrimaryButton>
            <OutlineButton href="/projects">{content.home.secondaryCta}</OutlineButton>
          </>
        }
      />
      <TrustStrip content={content} />

      <section className="py-20 lg:py-24" aria-labelledby="sectors-title">
        <div className={wrap}>
          <SectionHead id="sectors-title" title={page.eyebrow} intro={page.description} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {page.cards.map((card, i) => (
              <li key={card.title}>
                <article className="mp-case h-full bg-paper">
                  <div className="mp-tile relative aspect-[4/3] overflow-hidden bg-concrete">
                    <Image src={industryPhotos[i % industryPhotos.length]} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                  </div>
                  <div className="border-x border-b border-rule p-6">
                    <h3 className="text-xl font-bold">{card.title}</h3>
                    <p className="mt-2 text-base leading-7 text-ink-soft">{card.text}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Proof content={content} />
      <References content={content} />
      <ContactBand content={content} title={page.ctaTitle} text={page.ctaText} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Projects                                                             */
/* ------------------------------------------------------------------ */

export function ProjectsPageV2({ content, locale }: PageProps) {
  const page = content.pages.projects;
  const [lead, ...rest] = content.home.projects;

  return (
    <Shell content={content} locale={locale}>
      <PageHero
        content={content}
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        image={photo("page-projects")}
        actions={<PrimaryButton href="/contact">{content.nav.quote}</PrimaryButton>}
        aside={<FigureCard title={lead.title} figures={statFigures(content)} />}
      />

      <section className="py-20 lg:py-24" aria-labelledby="cases-title">
        <div className={wrap}>
          <h2 id="cases-title" className="sr-only">{content.home.projectsTitle}</h2>

          {/* Lead case, full width */}
          <article className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
            <div className="mp-tile relative aspect-[16/10] overflow-hidden bg-concrete">
              <Image src={projectPhotos[0]} alt="" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </div>
            <div className="self-center">
              <p className="mp-tag text-bronze">{lead.meta}</p>
              <h3 className="mt-3 text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold leading-tight">{lead.title}</h3>
              <ul className="mt-7 grid border-t border-ink">
                {lead.items.map((entry) => (
                  <li key={entry} className="flex items-center gap-3 border-b border-rule py-4 text-lg font-semibold">
                    <Check className="size-4 shrink-0 text-bronze" aria-hidden="true" />
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <ul className="mt-16 grid gap-x-5 gap-y-12 md:grid-cols-3">
            {rest.map((project, i) => (
              <li key={project.title}>
                <article className="mp-case">
                  <div className="relative aspect-[4/3] overflow-hidden bg-concrete">
                    <Image src={projectPhotos[i + 1]} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                  </div>
                  <p className="mp-tag mt-5 text-bronze">{project.meta}</p>
                  <h3 className="mt-2 text-2xl font-bold leading-tight">{project.title}</h3>
                  <ul className="mt-4 grid gap-2">
                    {project.items.map((entry) => (
                      <li key={entry} className="flex items-start gap-2.5 text-base leading-6 text-ink-soft">
                        <span className="mt-2.5 size-1.5 shrink-0 bg-bronze" aria-hidden="true" />
                        {entry}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ul>
          <p className="mt-14 max-w-[44rem] border-t border-rule pt-6 text-[15px] leading-7 text-ink-soft">
            {content.home.projectsIntro}
          </p>
        </div>
      </section>

      <Proof content={content} />
      <Services content={content} />
      <ContactBand content={content} title={page.ctaTitle} text={page.ctaText} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Certifications                                                       */
/* ------------------------------------------------------------------ */

export function CertificationsPageV2({ content, locale }: PageProps) {
  const page = content.pages.certifications;

  return (
    <Shell content={content} locale={locale}>
      <PageHero
        content={content}
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        image={photo("page-certs")}
        imagePosition="object-[75%_center]"
        actions={<PrimaryButton href="/contact">{page.ctaTitle}</PrimaryButton>}
      />

      <section className="py-20 lg:py-24" aria-labelledby="cert-list-title">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:col-span-8">
            <h2 id="cert-list-title" className={h2Class}>{content.home.certificationsTitle}</h2>
            <p className="mt-5 max-w-[36rem] text-lg leading-8 text-ink-soft">{content.home.certificationsIntro}</p>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {page.cards.map((card) => (
                <li key={card.title} className="flex items-start gap-4 bg-concrete p-5">
                  <span className="grid size-11 shrink-0 place-items-center bg-night text-bronze-light">
                    <FileCheck2 className="size-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[17px] font-bold leading-snug">{card.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-ink-soft">{card.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <aside className="self-start bg-night p-7 text-white lg:col-span-4 lg:sticky lg:top-24" aria-labelledby="downloads-title">
            <h3 id="downloads-title" className="text-xl font-bold">{content.footer.downloads}</h3>
            <p className="mt-2 text-[15px] leading-7 text-white/65">{page.ctaText}</p>
            <ul className="mt-6 grid border-t border-white/12">
              {content.home.downloads.map((file) => (
                <li key={file} className="flex items-center justify-between gap-4 border-b border-white/12 py-3.5 text-[15px] font-semibold">
                  {file}
                  <Download className="size-4 shrink-0 text-bronze-light" aria-hidden="true" />
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Link href="/contact" className="mp-btn w-full justify-center bg-bronze text-white hover:bg-bronze-deep">
                {page.ctaTitle}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <Included content={content} />
      <ContactBand content={content} title={page.ctaTitle} text={page.ctaText} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Team                                                                 */
/* ------------------------------------------------------------------ */

const roleIcons = [UserCog, Users, HardHat, Wrench];

export function TeamPageV2({ content, locale }: PageProps) {
  const page = content.pages.team;
  const copy = teamCopy[locale];

  return (
    <Shell content={content} locale={locale}>
      <PageHero
        content={content}
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        image={photo("page-crew")}
        actions={
          <>
            <PrimaryButton href="#team-request">{copy.submit}</PrimaryButton>
            <OutlineButton href="#careers">{copy.recruitCta}</OutlineButton>
          </>
        }
      />

      <section className="py-20 lg:py-24" aria-labelledby="roles-title">
        <div className={wrap}>
          <SectionHead id="roles-title" title={content.home.teamTitle} intro={content.home.teamIntro} />
          <ol className={`mt-12 grid gap-4 sm:grid-cols-2 ${page.cards.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {page.cards.map((card, i) => {
              const Icon = roleIcons[i % roleIcons.length];
              return (
                <li key={card.title} className="mp-case flex flex-col bg-concrete p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center bg-night text-bronze-light">
                      <Icon className="size-[22px]" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="mp-num text-[13px] text-ink-soft">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-8 text-xl font-bold">{card.title}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-ink-soft">{card.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id="team-request" className="scroll-mt-[4.5rem] bg-concrete py-20 lg:py-24" aria-labelledby="request-title">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
          <div>
            <h2 id="request-title" className={h2Class}>{copy.requestTitle}</h2>
            <p className="mt-5 max-w-[34rem] text-lg leading-8 text-ink-soft">{copy.requestText}</p>
            <ul className="mt-10 grid gap-3">
              {[
                { icon: UsersRound, title: copy.people, text: "4–6 · 12 · 25" },
                { icon: CalendarRange, title: copy.duration, text: copy.durations.join(" · ") },
                { icon: Clock3, title: content.contact.response, text: content.home.availability.map((slot) => slot.text).join(" · ") },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-start gap-4 bg-paper p-5">
                  <span className="grid size-11 shrink-0 place-items-center bg-night text-bronze-light">
                    <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-base font-bold">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-ink-soft">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <TeamRequestFormV2 copy={copy} placeholder={content.form.description} />
        </div>
      </section>

      <section id="careers" className="scroll-mt-[4.5rem] bg-night text-white" aria-labelledby="careers-title">
        <div className={`${wrap} grid items-stretch lg:grid-cols-2`}>
          <div className="py-20 lg:py-24 lg:pr-16">
            <h2 id="careers-title" className="text-[clamp(2rem,3.4vw,3rem)] font-extrabold leading-[1.05]">{copy.recruitTitle}</h2>
            <p className="mt-5 max-w-[34rem] text-lg leading-8 text-white/70">{copy.recruitText}</p>
            <div className="mt-9">
              <PrimaryButton href="/contact">{copy.recruitCta}</PrimaryButton>
            </div>
          </div>
          <div className="relative min-h-[18rem] max-lg:-mx-5 max-lg:sm:-mx-8">
            <Image src={photo("welding")} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* About                                                                */
/* ------------------------------------------------------------------ */

export function AboutPageV2({ content, locale }: PageProps) {
  const page = content.pages.about;

  return (
    <Shell content={content} locale={locale}>
      <PageHero
        content={content}
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        image={photo("page-about")}
        imagePosition="object-[55%_60%]"
        actions={
          <>
            <PrimaryButton href="/contact">{content.nav.quote}</PrimaryButton>
            <OutlineButton href="/team">{content.pages.team.eyebrow}</OutlineButton>
          </>
        }
        aside={<FigureCard title={content.footer.company} figures={statFigures(content)} />}
      />
      <TrustStrip content={content} />
      <Proof content={content} />
      <Models content={content} />
      <Included content={content} />
      <Team content={content} />
      <Certifications content={content} />
      <ContactBand content={content} title={page.ctaTitle} text={page.ctaText} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Contact                                                              */
/* ------------------------------------------------------------------ */

export function ContactPageV2({ content, locale }: PageProps) {
  const page = content.pages.contact;
  const [phoneCard, whatsappCard, emailCard] = page.cards;
  const lines = [
    { icon: Phone, label: phoneCard.title, value: content.contact.phone, href: telHref(content.contact.phone) },
    { icon: MessageCircle, label: whatsappCard.title, value: content.contact.whatsapp, href: whatsappHref(content.contact.whatsapp) },
    { icon: Mail, label: emailCard.title, value: content.contact.email, href: `mailto:${content.contact.email}` },
  ];

  return (
    <Shell content={content} locale={locale}>
      <PageHero
        content={content}
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        image={photo("page-contact")}
        imagePosition="object-[70%_center]"
      />

      <section className="bg-concrete py-16 lg:py-20" aria-label={page.eyebrow}>
        <div className={`${wrap} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14`}>
          <div className="grid content-start gap-3">
            {lines.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="mp-row group flex items-center gap-5 bg-paper p-5 transition-colors hover:bg-night hover:text-white"
              >
                <span className="grid size-12 shrink-0 place-items-center bg-night text-bronze-light transition-colors group-hover:bg-bronze group-hover:text-white">
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-bold text-ink-soft group-hover:text-white/60">{label}</span>
                  <span className="block truncate text-lg font-bold">{value}</span>
                </span>
                <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
              </a>
            ))}

            <div className="mt-3 grid gap-5 bg-night p-6 text-white">
              <p className="flex items-start gap-3 text-[15px] leading-7">
                <Clock3 className="mt-1 size-4 shrink-0 text-bronze-light" aria-hidden="true" />
                <span>
                  <span className="block font-bold">{page.ctaTitle}</span>
                  <span className="text-white/70">{content.contact.response}</span>
                </span>
              </p>
              <p className="flex items-start gap-3 border-t border-white/12 pt-5 text-[15px] leading-7">
                <MapPin className="mt-1 size-4 shrink-0 text-bronze-light" aria-hidden="true" />
                <span>
                  <span className="block font-bold">{content.footer.company}</span>
                  <span className="text-white/70">{content.contact.address}</span>
                </span>
              </p>
            </div>
          </div>

          <InquiryFormV2 content={content.form} />
        </div>
      </section>

      <Process content={content} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Legal                                                                */
/* ------------------------------------------------------------------ */

export function LegalPageV2({ content, locale }: PageProps) {
  const page = content.pages.legal;
  const home = content.nav.items.find((item) => item.href === "/")?.label ?? "Monting Plus";

  return (
    <Shell content={content} locale={locale}>
      <section className="border-b border-rule bg-concrete py-14 lg:py-20" aria-labelledby="page-title">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className="text-[13px] font-semibold text-ink-soft">
            <Link href="/" className="mp-link">{home}</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page" className="text-ink">{page.eyebrow}</span>
          </nav>
          <h1 id="page-title" className="mt-6 max-w-[48rem] text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.05]">
            {page.title}
          </h1>
          <p className="mt-4 max-w-[40rem] text-lg leading-8 text-ink-soft">{page.description}</p>
        </div>
      </section>

      <section className="py-16 lg:py-20" aria-label={page.eyebrow}>
        <div className={wrap}>
          <dl className="max-w-[52rem] border-t border-ink">
            {page.cards.map((card) => (
              <div key={card.title} className="grid gap-2 border-b border-rule py-5 sm:grid-cols-[15rem_1fr] sm:gap-8">
                <dt className="text-base font-bold">{card.title}</dt>
                <dd className="whitespace-pre-line text-base leading-7 text-ink-soft">{card.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-[40rem] text-[15px] leading-7 text-ink-soft">
            <span className="font-bold text-ink">{page.ctaTitle}</span> {page.ctaText}{" "}
            <a className="mp-link font-bold text-ink" href={`mailto:${content.contact.email}`}>{content.contact.email}</a>
          </p>
        </div>
      </section>
    </Shell>
  );
}
