import Image from "next/image";
import {
  ArrowRight,
  BedDouble,
  Check,
  ClipboardCheck,
  FileCheck2,
  FileText,
  HardHat,
  Languages,
  MessagesSquare,
  Send,
  ShieldCheck,
  Timer,
  Truck,
  Users,
  Wrench,
} from "lucide-react";

import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { SiteContent } from "@/lib/site-content";

import { ContactBand, IMG, SectionHead, Shell, projectPhotos, servicePhotos, wrap } from "@/components/v2/chrome";

const whyIcons = [Users, MessagesSquare, Timer];
const includedIcons = [Languages, Wrench, FileText, ShieldCheck, BedDouble, HardHat];
const processIcons = [Send, FileText, Truck, HardHat, ClipboardCheck];

function splitHeroTitle(title: string): [string, string | null] {
  const match = title.match(/\s(für|for|za|voor)\s/i);
  if (!match || match.index === undefined) return [title, null];
  return [title.slice(0, match.index), title.slice(match.index + 1)];
}

export function HomePageV2({ content, locale }: { content: SiteContent; locale: Locale }) {
  return (
    <Shell content={content} locale={locale}>
      <Hero content={content} />
      <TrustStrip content={content} />
      <Services content={content} />
      <Models content={content} />
      <Proof content={content} />
      <Included content={content} />
      <References content={content} />
      <Process content={content} />
      <Team content={content} />
      <Certifications content={content} />
      <ContactBand content={content} />
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
/* Hero — site photograph, headline on the shaded side, a project card  */
/* ------------------------------------------------------------------ */

function Hero({ content }: { content: SiteContent }) {
  const [main, suffix] = splitHeroTitle(content.home.title);
  const lead = content.home.projects[0];
  const tonnage = lead.items.find((item) => /\d+\s?t\b/.test(item))?.match(/\d+\s?t/)?.[0];
  const people = lead.meta.match(/\d+/)?.[0];

  return (
    <section className="relative isolate overflow-hidden bg-night text-white" aria-labelledby="hero-title">
      <div className="absolute inset-0 -z-10">
        <Image
          src={`${IMG}/hero.jpg`}
          alt={content.home.services[0].title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_center]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(22_26_31/0.92)_0%,rgb(22_26_31/0.78)_38%,rgb(22_26_31/0.15)_75%)] max-md:bg-[linear-gradient(180deg,rgb(22_26_31/0.55)_0%,rgb(22_26_31/0.92)_60%)]" />

      <div className={`${wrap} grid gap-10 pb-12 pt-12 lg:min-h-[min(42rem,calc(100svh-7rem))] lg:grid-cols-[1fr_auto] lg:items-end lg:pb-14 lg:pt-16`}>
        <div data-enter="" className="max-w-[50rem]">
          <h1 id="hero-title" className="text-[clamp(2.2rem,4.1vw,3.75rem)] font-extrabold leading-[1.03]">
            {main}
            {suffix ? <span className="mt-1 block text-bronze-light">{suffix}</span> : null}
          </h1>
          <p className="mt-6 max-w-[38rem] text-lg leading-8 text-white/80">{content.home.subtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="mp-btn bg-bronze text-white hover:bg-bronze-deep">
              {content.home.heroCrewCta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="mp-btn border border-white/70 text-white hover:border-white hover:bg-white/10">
              {content.home.heroPackageCta}
            </Link>
          </div>
        </div>

        <aside className="w-full bg-paper p-6 text-ink sm:w-[23rem]" aria-label={content.home.projectsTitle}>
          <p className="mp-tag text-bronze">{content.home.projectsTitle}</p>
          <p className="mt-2 text-lg font-bold leading-snug">{lead.title}</p>
          <dl className="mt-5 grid grid-cols-3 border-t border-rule pt-4">
            {tonnage ? (
              <div>
                <dt className="mp-num text-[1.9rem] leading-none">{tonnage}</dt>
                <dd className="mt-1.5 pr-2 text-xs leading-4 text-ink-soft">{content.home.stats[1]?.text}</dd>
              </div>
            ) : null}
            {people ? (
              <div className="border-l border-rule pl-3">
                <dt className="mp-num text-[1.9rem] leading-none">{people}</dt>
                <dd className="mt-1.5 pr-2 text-xs leading-4 text-ink-soft">{lead.meta.replace(/^\d+\s*/, "")}</dd>
              </div>
            ) : null}
            <div className="border-l border-rule pl-3">
              <dt className="mp-num text-[1.9rem] leading-none">{content.home.stats[2]?.title}</dt>
              <dd className="mt-1.5 text-xs leading-4 text-ink-soft">{content.home.stats[2]?.text}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}

export function TrustStrip({ content }: { content: SiteContent }) {
  return (
    <div className="border-b border-rule bg-concrete">
      <ul className={`${wrap} flex flex-wrap items-center gap-x-8 gap-y-3 py-5 text-[15px] font-semibold`}>
        {content.home.trust.map((item) => (
          <li key={item} className="flex items-center gap-2.5">
            <Check className="size-4 text-bronze" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Services — photo tiles, the way plant builders show their sectors    */
/* ------------------------------------------------------------------ */

export function Services({ content }: { content: SiteContent }) {
  return (
    <section id="storitve" className="scroll-mt-[4.5rem] py-20 lg:py-24" aria-labelledby="services-title">
      <div className={wrap}>
        <SectionHead id="services-title" title={content.home.servicesTitle} intro={content.home.servicesIntro} />
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {content.home.services.map((service, i) => (
            <li key={service.title}>
              <Link href="/services" className="mp-tile group relative block aspect-[4/3] overflow-hidden bg-night sm:aspect-[4/4.4]">
                <Image
                  src={servicePhotos[i]}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgb(22_26_31/0.9)_100%)]" aria-hidden="true" />
                <span className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="flex items-center justify-between gap-4">
                    <span className="text-2xl font-bold leading-tight">{service.title}</span>
                    <ArrowRight className="size-5 shrink-0 text-bronze-light transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                  <span className="mt-2 block text-[15px] leading-6 text-white/75">{service.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Models — the two ways in, as solid blocks                            */
/* ------------------------------------------------------------------ */

export function Models({ content }: { content: SiteContent }) {
  const ctas = [content.home.heroCrewCta, content.home.heroPackageCta];

  return (
    <section id="modeli" className="scroll-mt-[4.5rem] bg-night py-20 text-white lg:py-24" aria-labelledby="models-title">
      <div className={wrap}>
        <SectionHead id="models-title" title={content.home.modelsTitle} intro={content.home.modelsIntro} dark />
        <div className="mt-12 grid gap-3 lg:grid-cols-2">
          {content.home.models.map((model, i) => {
            const solid = i === 0;
            return (
              <article
                key={model.title}
                className={`flex flex-col p-8 sm:p-10 ${solid ? "bg-bronze" : "bg-night-2"}`}
              >
                <h3 className="text-[clamp(1.6rem,2.4vw,2.1rem)] font-extrabold leading-tight">{model.title}</h3>
                <p className={`mt-4 max-w-xl text-lg leading-8 ${solid ? "text-white/90" : "text-white/70"}`}>{model.text}</p>
                <ul className={`mt-7 grid gap-3 border-t pt-6 ${solid ? "border-white/30" : "border-white/15"}`}>
                  {model.items?.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-base font-semibold">
                      <Check className={`size-5 shrink-0 ${solid ? "text-white" : "text-bronze-light"}`} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-9">
                  <Link
                    href="/contact"
                    className={`mp-btn ${solid ? "bg-white text-ink hover:bg-concrete" : "bg-bronze text-white hover:bg-bronze-deep"}`}
                  >
                    {ctas[i]}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Proof — why contractors hire us and the figures behind it            */
/* ------------------------------------------------------------------ */

export function Proof({ content }: { content: SiteContent }) {
  return (
    <section className="py-20 lg:py-24" aria-labelledby="proof-title">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-20`}>
        <div>
          <h2 id="proof-title" className="text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.05]">
            {content.home.whyTitle}
          </h2>
          <p className="mt-5 max-w-[36rem] text-lg leading-8 text-ink-soft">{content.home.whyIntro}</p>
          <ul className="mt-10 grid gap-7">
            {content.home.why.map((item, i) => {
              const Icon = whyIcons[i % whyIcons.length];
              return (
                <li key={item.title} className="grid grid-cols-[3rem_1fr] gap-5">
                  <span className="grid size-12 place-items-center bg-concrete text-bronze">
                    <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="mt-1 text-base leading-7 text-ink-soft">{item.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden bg-concrete">
            <Image src={`${IMG}/proof.jpg`} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <dl className="relative grid grid-cols-2 bg-night text-white sm:-mt-24 sm:ml-10 lg:-ml-16">
            {content.home.stats.map((stat, i) => (
              <div
                key={stat.title}
                className={`p-6 lg:p-7 ${i % 2 === 1 ? "border-l border-white/12" : ""} ${i > 1 ? "border-t border-white/12" : ""}`}
              >
                <dt className={`mp-num text-[clamp(2rem,3.4vw,3rem)] leading-none ${i === 0 ? "text-bronze-light" : ""}`}>
                  {stat.title}
                </dt>
                <dd className="mt-2.5 text-sm leading-6 text-white/65">{stat.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Included — what every crew brings, where it sits in your site org    */
/* ------------------------------------------------------------------ */

export function Included({ content }: { content: SiteContent }) {
  const chain = content.home.workflow;
  const oursAt = Math.max(0, chain.findIndex((role) => role.includes("Monting Plus")));
  const upper = chain.slice(0, oursAt + 1);
  const crew = chain.slice(oursAt + 1);

  return (
    <section className="bg-concrete py-20 lg:py-24" aria-labelledby="included-title">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
        <div className="lg:col-span-7">
          <h2 id="included-title" className="text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.05]">
            {content.home.includedTitle}
          </h2>
          <p className="mt-5 max-w-[36rem] text-lg leading-8 text-ink-soft">{content.home.includedIntro}</p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {content.home.included.map((item, i) => {
              const Icon = includedIcons[i % includedIcons.length];
              return (
                <li key={item} className="mp-case flex items-center gap-4 bg-paper p-5 sm:min-h-[8.5rem] sm:flex-col sm:items-start sm:justify-between sm:gap-6 sm:p-6">
                  <span className="grid size-12 shrink-0 place-items-center bg-night text-bronze-light">
                    <Icon className="size-[22px]" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="text-[17px] font-semibold leading-snug">{item}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden bg-night sm:aspect-[16/11]">
            <Image src={`${IMG}/kit.jpg`} alt="" fill sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover object-[50%_40%]" />
          </div>
          <aside className="relative bg-paper p-6 sm:mx-6 sm:-mt-16 sm:p-7" aria-labelledby="chain-title">
            <h3 id="chain-title" className="text-xl font-bold leading-snug">{content.home.contractorTitle}</h3>
            <p className="mt-3 text-[15px] leading-7 text-ink-soft">{content.home.contractorText}</p>

            <ol className="mt-6 text-[15px] font-semibold">
              {upper.map((role, i) => {
                const ours = i === oursAt;
                return (
                  <li key={role}>
                    {i > 0 ? <span className="ml-6 block h-4 w-px bg-ink/30" aria-hidden="true" /> : null}
                    <span
                      className={`flex items-center gap-3 px-4 py-3 ${ours ? "bg-bronze text-white" : "bg-night text-white"}`}
                    >
                      <span className={`size-2 shrink-0 ${ours ? "bg-white" : "bg-bronze-light"}`} aria-hidden="true" />
                      {role}
                    </span>
                    {ours && crew.length ? (
                      <ol className="ml-6 grid gap-3 pt-3">
                        {crew.map((member, j) => (
                          <li key={member} className="relative pl-6">
                            <span
                              className={`absolute -top-3 left-0 w-px bg-ink/30 ${j === crew.length - 1 ? "h-[calc(50%+0.75rem)]" : "h-[calc(100%+0.75rem)]"}`}
                              aria-hidden="true"
                            />
                            <span className="absolute left-0 top-1/2 h-px w-6 bg-ink/30" aria-hidden="true" />
                            <span className="block border border-rule px-4 py-2.5">{member}</span>
                          </li>
                        ))}
                      </ol>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* References — case cards with sector and scope                        */
/* ------------------------------------------------------------------ */

export function References({ content }: { content: SiteContent }) {
  return (
    <section id="reference" className="scroll-mt-[4.5rem] py-20 lg:py-24" aria-labelledby="refs-title">
      <div className={wrap}>
        <SectionHead id="refs-title" title={content.home.projectsTitle} intro={content.home.projectsIntro} />
        <ul className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2">
          {content.home.projects.map((project, i) => (
            <li key={project.title}>
              <article className="mp-case">
                <div className="relative aspect-[16/10] overflow-hidden bg-concrete">
                  <Image src={projectPhotos[i]} alt="" fill sizes="(min-width: 640px) 45vw, 100vw" className="object-cover" />
                </div>
                <p className="mp-tag mt-5 text-bronze">{project.meta}</p>
                <h3 className="mt-2 text-2xl font-bold leading-tight">{project.title}</h3>
                <p className="mt-2 text-base leading-7 text-ink-soft">{project.items.join(" · ")}</p>
              </article>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <Link href="/projects" className="mp-btn border border-ink hover:bg-ink hover:text-white">
            {content.home.secondaryCta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Process — five steps in a row                                        */
/* ------------------------------------------------------------------ */

export function Process({ content }: { content: SiteContent }) {
  return (
    <section className="bg-concrete py-20 lg:py-24" aria-labelledby="process-title">
      <div className={wrap}>
        <SectionHead id="process-title" title={content.home.processTitle} intro={content.home.processIntro} />
        <ol className="relative mt-14 grid gap-4 lg:grid-cols-5">
          <span
            className="absolute bottom-6 left-6 top-6 w-px bg-ink/20 lg:bottom-auto lg:left-6 lg:right-0 lg:h-px lg:w-auto"
            aria-hidden="true"
          />
          {content.home.process.map((step, i) => {
            const Icon = processIcons[i % processIcons.length];
            const last = i === content.home.process.length - 1;
            return (
              <li key={step.title} className="relative grid grid-cols-[3rem_1fr] gap-4 lg:block">
                <span
                  className={`relative grid size-12 place-items-center ${last ? "bg-bronze text-white" : "bg-night text-bronze-light"}`}
                >
                  <Icon className="size-[22px]" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="mp-case flex h-full flex-col bg-paper p-6 lg:mt-6 lg:h-auto lg:min-h-[15rem]">
                  <span className="mp-num text-[13px] tracking-wide text-ink-soft">
                    {String(i + 1).padStart(2, "0")}
                    <span className="text-rule"> / {String(content.home.process.length).padStart(2, "0")}</span>
                  </span>
                  <h3 className="mt-3 text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-ink-soft">{step.text}</p>
                  <span className="mt-auto block pt-6" aria-hidden="true">
                    <span className="block h-1 bg-concrete">
                      <span
                        className="block h-full bg-bronze"
                        style={{ width: `${((i + 1) / content.home.process.length) * 100}%` }}
                      />
                    </span>
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Team and availability                                                */
/* ------------------------------------------------------------------ */

export function Team({ content }: { content: SiteContent }) {
  return (
    <section className="py-20 lg:py-24" aria-labelledby="team-title">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-concrete max-lg:max-h-[70svh]">
          <Image src={`${IMG}/crew.jpg`} alt="" fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
        </div>
        <div>
          <h2 id="team-title" className="text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.05]">
            {content.home.teamTitle}
          </h2>
          <p className="mt-5 max-w-[36rem] text-lg leading-8 text-ink-soft">{content.home.teamIntro}</p>
          <dl className="mt-9 border-t border-ink">
            {content.home.team.map((role) => (
              <div key={role.title} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="text-lg font-bold">{role.title}</dt>
                <dd className="text-base leading-7 text-ink-soft">{role.text}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-10 text-xl font-bold">{content.home.availabilityTitle}</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {content.home.availability.map((slot) => (
              <li key={slot.title} className="bg-concrete p-5">
                <p className="mp-tag text-bronze">{slot.title}</p>
                <p className="mt-2 text-lg font-bold leading-snug">{slot.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Certifications                                                       */
/* ------------------------------------------------------------------ */

export function Certifications({ content }: { content: SiteContent }) {
  return (
    <section id="certifikati" className="scroll-mt-[4.5rem] border-t border-rule py-20 lg:py-24" aria-labelledby="certs-title">
      <div className={wrap}>
        <SectionHead id="certs-title" title={content.home.certificationsTitle} intro={content.home.certificationsIntro} />
        <ul className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {content.home.certifications.map((cert) => (
            <li key={cert} className="flex items-start gap-3 border-t border-rule py-5 text-[17px] font-semibold leading-snug">
              <FileCheck2 className="mt-0.5 size-5 shrink-0 text-bronze" aria-hidden="true" />
              {cert}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Link href="/certifications" className="mp-link inline-flex items-center gap-2 text-base font-bold">
            {content.pages.certifications.ctaTitle}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

