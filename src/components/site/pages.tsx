import Image from "next/image";
import { ArrowRight, Construction, Factory, Fan, Flame, MoveHorizontal, Tent, Timer } from "lucide-react";

import { Link } from "@/i18n/navigation";
import type { SiteCopy } from "@/lib/content";

import { PhotoField, RefSlider, RefsChapters, type Slide } from "./client";
import { BandRow, Cards, Faq, Head, Models, PageHero, Specs, site } from "./sections";

const fieldPhotos = [
  "steel", "welding", "conveyor", "crew", "shutdown", "installation", "hvac", "kit", "ind-cement",
  "ind-energy", "ref-eisenhuettenstadt-1", "ref-dotternhausen-cover", "ref-stolberg-1", "ref-hamburg-1", "ref-allmendingen-1", "ind-heavy", "proof", "ind-wood", "ind-chemical", "page-crew", "ind-lime",
].map(site);

const areaPhotos = [site("steel"), site("welding")];
const areaIcons = [
  [Construction, MoveHorizontal, Factory, Fan, Tent],
  [Timer, Flame],
];
const refPhotos = ["ref-eisenhuettenstadt-1", "ref-dotternhausen-cover", "ref-stolberg-1", "ref-hamburg-1", "ref-allmendingen-1"].map(site);
/** Own site photographs per reference (width / height), shown as a slider on the projects page. */
const refSlides: Record<number, Slide[]> = {
  0: [
    { src: site("ref-eisenhuettenstadt-1"), ar: 4 / 3 },
    { src: site("ref-eisenhuettenstadt-2"), ar: 4 / 3 },
    { src: site("ref-eisenhuettenstadt-3"), ar: 3 / 4 },
    { src: site("ref-eisenhuettenstadt-4"), ar: 3 / 4 },
    { src: site("ref-eisenhuettenstadt-5"), ar: 3 / 4 },
  ],
  1: [
    { src: site("ref-dotternhausen-1"), ar: 3 / 4 },
    { src: site("ref-dotternhausen-2"), ar: 3 / 4 },
    { src: site("ref-dotternhausen-3"), ar: 3 / 4 },
    { src: site("ref-dotternhausen-4"), ar: 3 / 4 },
    { src: site("ref-dotternhausen-5"), ar: 4 / 3 },
  ],
  2: [1, 2, 3, 4].map((n) => ({ src: site(`ref-stolberg-${n}`), ar: 4 / 3 })),
  3: [
    { src: site("ref-hamburg-1"), ar: 4 / 3 },
    { src: site("ref-hamburg-2"), ar: 4 / 3 },
    { src: site("ref-hamburg-3"), ar: 4 / 3 },
    { src: site("ref-hamburg-4"), ar: 3 / 4 },
    { src: site("ref-hamburg-5"), ar: 4 / 3 },
  ],
  4: [1, 2, 3, 4, 5].map((n) => ({ src: site(`ref-allmendingen-${n}`), ar: 4 / 3 })),
};
const servicePhotos = ["steel", "conveyor", "installation", "shutdown", "welding", "hvac"].map(site);

const num = (i: number, of: number) => `${String(i + 1).padStart(2, "0")} / ${String(of).padStart(2, "0")}`;

/* ------------------------------------------------------------------ */
/* Home                                                                 */
/* ------------------------------------------------------------------ */

export function HomePage({ copy }: { copy: SiteCopy }) {
  return (
    <>
      <section id="top" className="rf-hero rf-dark" aria-labelledby="hero-title" data-nav-overlay="">
        <div className="rf-hero__img">
          <Image src={site("hero")} alt="" fill priority sizes="100vw" />
        </div>
        <div className="rf-hero__body">
          <div className="rf-enter">
            <p className="rf-tag rf-tag--light">{copy.hero.tag}</p>
            <h1 id="hero-title">{copy.hero.title}</h1>
            <div className="rf-hero__actions">
              <a href="#kontakt" className="rf-btn rf-btn--paper">
                {copy.hero.crew}
                <ArrowRight aria-hidden="true" />
              </a>
              <a href="#sodelovanje" className="rf-btn rf-btn--ghost">
                {copy.hero.pack}
              </a>
            </div>
          </div>
        </div>
        <div className="rf-facts-band">
          <div className="rf-facts-wrap">
            <dl className="rf-facts">
              {copy.hero.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="rf-label">{fact.label}</dt>
                  <dd className="rf-mono">
                    {fact.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="rf-sec" aria-labelledby="field-title">
        <PhotoField copy={copy} photos={fieldPhotos} />
      </section>

      <div id="storitve">
        {copy.areas.map((area, i) => (
          <BandRow
            key={area.tag}
            id={`area-${i}`}
            image={areaPhotos[i]}
            title={area.tag}
            heading={area.title}
            text={area.text}
            items={area.items}
            icons={areaIcons[i]}
            cta={area.cta}
            titleAsTag
          />
        ))}
      </div>

      <section id="reference" className="rf-sec">
        <div className="rf-wrap rf-cross">
          <RefsChapters copy={copy} photos={refPhotos} />
          <Link href="/projects" className="rf-more">
            <span>{copy.refs.all}</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <Models copy={copy} />
      <Specs copy={copy} />
      <Faq copy={copy} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Services                                                             */
/* ------------------------------------------------------------------ */

export function ServicesPage({ copy }: { copy: SiteCopy }) {
  const page = copy.pages.services;
  return (
    <>
      <PageHero copy={copy} head={page} image={site("installation")} />
      <Index title={page.tag} items={page.items.map((item, i) => ({ href: `#storitev-${i + 1}`, label: item.title }))} />
      {page.items.map((item, i) => (
        <BandRow
          key={item.title}
          id={`storitev-${i + 1}`}
          image={servicePhotos[i]}
          label={num(i, page.items.length)}
          title={item.title}
          text={item.text}
          items={item.points}
        />
      ))}
      <Models copy={copy} />
      <Specs copy={copy} />
    </>
  );
}

/** A numbered table of contents: each entry scrolls to its section. */
function Index({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <section className="rf-sec" aria-label={title}>
      <div className="rf-wrap rf-cross">
        <ol className="rf-index">
          {items.map((item, i) => (
            <li key={item.href}>
              <a href={item.href}>
                <span className="rf-mono">{String(i + 1).padStart(2, "0")}</span>
                <span>{item.label}</span>
                <ArrowRight aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Projects                                                             */
/* ------------------------------------------------------------------ */

export function ProjectsPage({ copy }: { copy: SiteCopy }) {
  const page = copy.pages.projects;
  const items = copy.refs.items;
  return (
    <>
      <PageHero copy={copy} head={page} image={site("page-projects")} />
      <Index title={page.tag} items={items.map((item, i) => ({ href: `#projekt-${i + 1}`, label: item.title }))} />
      {items.map((item, i) => (
        <BandRow
          key={item.title}
          id={`projekt-${i + 1}`}
          image={refPhotos[i]}
          media={
            refSlides[i] ? (
              <RefSlider slides={refSlides[i]} label={item.title} prev={copy.refs.prev} next={copy.refs.next} />
            ) : undefined
          }
          label={`${num(i, items.length)} · ${item.place}`}
          title={item.title}
          text={item.text}
          items={item.facts}
        />
      ))}
      <Models copy={copy} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* About                                                                */
/* ------------------------------------------------------------------ */

export function AboutPage({ copy }: { copy: SiteCopy }) {
  const page = copy.pages.about;
  return (
    <>
      <PageHero copy={copy} head={page} image={site("page-about")} />

      <section className="rf-sec" aria-labelledby="about-statement">
        <div className="rf-wrap rf-cross">
          <div className="rf-pad">
            <h2 id="about-statement" className="rf-tag">
              {page.tag}
            </h2>
            <p className="rf-lede rf-lede--wide">{page.statement}</p>
          </div>
          <dl className="rf-stats">
            {page.facts.map((fact) => (
              <div key={fact.value}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="rf-sec" aria-labelledby="about-team">
        <div className="rf-wrap rf-cross">
          <div className="rf-band">
            <Image src={site("page-crew")} alt="" fill sizes="(min-width: 1440px) 1360px, 100vw" />
          </div>
          <div className="rf-pad">
            <Head id="about-team" tag={page.teamTag} title={page.teamTitle} />
          </div>
          <Cards items={page.team} />
        </div>
      </section>

      <section className="rf-sec" aria-labelledby="about-chain">
        <div className="rf-wrap rf-cross">
          <div className="rf-grid rf-grid--faq">
            <div className="rf-pad">
              <Head id="about-chain" tag={page.chainTag} title={page.chainTitle} />
            </div>
            <ol className="rf-chain">
              {page.chain.map((step, i) => (
                <li key={step}>
                  <span className="rf-mono">{String(i + 1).padStart(2, "0")}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="rf-sec" aria-labelledby="about-industries">
        <div className="rf-wrap rf-cross">
          <div className="rf-pad">
            <Head id="about-industries" tag={page.industriesTag} title={page.industriesTitle} />
          </div>
          <Cards items={page.industries} />
        </div>
      </section>

      <Specs copy={copy} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Legal notice                                                         */
/* ------------------------------------------------------------------ */

export function LegalPage({ copy }: { copy: SiteCopy }) {
  const page = copy.pages.legal;
  return (
    <>
      <PageHero copy={copy} head={page} image={site("proof")} />
      <section className="rf-sec" aria-label={page.meta}>
        <div className="rf-wrap rf-cross">
          <dl className="rf-legal">
            {page.rows.map((row) => (
              <div key={row.label}>
                <dt className="rf-label">{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
