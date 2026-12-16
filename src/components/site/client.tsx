"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { usePathname } from "@/i18n/navigation";
import type { SiteCopy } from "@/lib/content";

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* Photo field: site photographs drift toward the viewer while the      */
/* section scrolls; the statement in the middle changes halfway.        */
/* ------------------------------------------------------------------ */

type Tile = { src: string; x: number; y: number; z: number; w: number; ar: number };

/** Deterministic spread (vw / vh / px / vw / aspect), kept clear of the centre text. */
function spread(count: number): Array<[number, number, number, number, number]> {
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const out: Array<[number, number, number, number, number]> = [];
  while (out.length < count) {
    const x = Math.round((rand() * 2 - 1) * 46);
    const y = Math.round((rand() * 2 - 1) * 42);
    if (Math.abs(x) < 17 && Math.abs(y) < 18) continue;
    const i = out.length;
    const z = -150 - Math.round((i / count) * 4300);
    const w = 6 + Math.round(rand() * 4);
    const ar = [0.8, 1, 1.25][Math.floor(rand() * 3)];
    out.push([x, y, z, w, ar]);
  }
  return out;
}

const SPREAD = spread(40);

const TRAVEL = 4700;

export function PhotoField({ copy, photos }: { copy: SiteCopy; photos: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  const tiles = useRef<Array<HTMLDivElement | null>>([]);
  const [second, setSecond] = useState(false);

  const list: Tile[] = SPREAD.map(([x, y, z, w, ar], i) => ({ src: photos[i % photos.length], x, y, z, w, ar }));

  const paint = useCallback(
    (p: number) => {
      tiles.current.forEach((el, i) => {
        if (!el) return;
        const t = list[i];
        const z = t.z + p * TRAVEL;
        const near = z > 380 ? Math.max(0, 1 - (z - 380) / 260) : 1;
        const far = Math.min(1, Math.max(0, (z + 3600) / 900));
        el.style.transform = `translate3d(${t.x}vw, ${t.y}vh, ${z}px)`;
        el.style.opacity = String(Math.min(near, far));
        el.style.visibility = near <= 0 ? "hidden" : "visible";
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useEffect(() => {
    if (reduced()) {
      paint(0.42);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = root.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const span = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, span)));
      paint(p);
      setSecond(p > 0.5);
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
  }, [paint]);

  return (
    <div className="rf-field" ref={root}>
      <div className="rf-field__stage">
        <div className="rf-field__tiles" aria-hidden="true">
          {list.map((tile, i) => (
            <div
              key={i}
              ref={(el) => {
                tiles.current[i] = el;
              }}
              className="rf-tile"
              style={
                {
                  "--w": `clamp(84px, ${tile.w}vw, 170px)`,
                  "--ar": tile.ar,
                  transform: `translate3d(${tile.x}vw, ${tile.y}vh, ${tile.z}px)`,
                } as React.CSSProperties
              }
            >
              <Image src={tile.src} alt="" fill sizes="170px" />
            </div>
          ))}
        </div>
        <div className="rf-field__copy">
          <div>
            <h2 id="field-title" className="rf-tag">{copy.field.label}</h2>
            <div className="rf-field__lines">
              {copy.field.lines.map((line, i) => (
                <p key={line} data-on={String((i === 1) === second)}>
                  <span>{line}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* References: pinned while the projects pass, one per stretch           */
/* ------------------------------------------------------------------ */

export function RefsChapters({ copy, photos }: { copy: SiteCopy; photos: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const items = copy.refs.items;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = root.current;
      if (!el) return;
      const span = el.offsetHeight - window.innerHeight;
      if (span <= 0) return;
      const p = Math.min(0.999, Math.max(0, -el.getBoundingClientRect().top / span));
      setActive(Math.floor(p * items.length));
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
  }, [items.length]);

  const jump = (i: number) => {
    const el = root.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + span * ((i + 0.5) / items.length), behavior: reduced() ? "auto" : "smooth" });
  };

  return (
    <div className="rf-refs" ref={root} style={{ "--n": items.length } as React.CSSProperties}>
      <div className="rf-refs__stage">
        <div className="rf-grid">
          <div className="rf-pad rf-refs__media">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <h2 className="rf-tag">{copy.refs.tag}</h2>
              <p className="rf-body text-[15px]">{copy.refs.title}</p>
            </div>
            <div className="rf-refs__photo">
              {items.map((item, i) => (
                <Image
                  key={item.title}
                  src={photos[i]}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  data-on={String(i === active)}
                />
              ))}
            </div>
            <div className="rf-thumbs">
              {items.map((item, i) => (
                <button
                  key={item.title}
                  type="button"
                  aria-current={i === active ? "true" : undefined}
                  aria-label={item.title}
                  onClick={() => jump(i)}
                >
                  <Image src={photos[i]} alt="" fill sizes="84px" />
                </button>
              ))}
            </div>
          </div>

          <div className="rf-pad rf-refs__text">
            <div className="rf-refs__copy" aria-live="polite">
              {items.map((item, i) => (
                <article key={item.title} data-on={String(i === active)} aria-hidden={i !== active}>
                  <p className="rf-label">{item.place}</p>
                  <h3>{item.title}</h3>
                  <p className="rf-body">{item.text}</p>
                </article>
              ))}
            </div>
            <div className="rf-refs__index">
              <p className="rf-label mb-3">{copy.refs.listLabel}</p>
              <ol className="rf-mono">
                {items.map((item, i) => (
                  <li key={item.title} aria-current={i === active ? "true" : undefined}>
                    <span>{item.key}</span>
                    <span>{item.place}</span>
                  </li>
                ))}
              </ol>
              <p className="rf-refs__big" aria-hidden="true">
                {items[active].key}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="rf-refs__list">
        <div className="rf-pad pb-0">
          <h2 className="rf-tag">{copy.refs.tag}</h2>
          <p className="rf-body mt-4">{copy.refs.title}</p>
        </div>
        {items.map((item, i) => (
          <article key={item.title}>
            <div className="rf-refs__photo">
              <Image src={photos[i]} alt={item.title} fill sizes="100vw" />
            </div>
            <p className="rf-label">{item.place}</p>
            <h3>{item.title}</h3>
            <p className="rf-body">{item.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Starts each row's icon animation when the row scrolls into view      */
/* ------------------------------------------------------------------ */

export function PlayOnView({ className, children }: { className?: string; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const rows = Array.from(el.children) as HTMLElement[];
    function replay(event: PointerEvent) {
      if (event.pointerType !== "mouse" || reduced()) return;
      const row = event.currentTarget as HTMLElement;
      row.setAttribute("data-play", "");
    }

    function reset(event: AnimationEvent) {
      if (event.animationName.startsWith("spec-")) {
        (event.currentTarget as HTMLElement).removeAttribute("data-play");
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio >= 0.6 && !reduced()) entry.target.setAttribute("data-play", "");
          else if (!entry.isIntersecting) entry.target.removeAttribute("data-play");
        }
      },
      { threshold: [0, 0.6] },
    );
    rows.forEach((row) => {
      io.observe(row);
      row.addEventListener("pointerenter", replay);
      row.addEventListener("animationend", reset);
    });
    return () => {
      io.disconnect();
      rows.forEach((row) => {
        row.removeEventListener("pointerenter", replay);
        row.removeEventListener("animationend", reset);
      });
    };
  }, []);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ: one answer open at a time; the row greys, the plus turns to an  */
/* x, the answer opens to its own height.                               */
/* ------------------------------------------------------------------ */

export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="rf-acc">
      <div className="rf-acc__spacer" aria-hidden="true" />
      {items.map((item, i) => {
        const on = open === i;
        return (
          <div key={item.q} className="rf-acc__item" data-open={on}>
            <h3>
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={on}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(on ? null : i)}
              >
                <span>{item.q}</span>
                <span className="rf-acc__icon" aria-hidden="true" />
              </button>
            </h3>
            <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="rf-acc__panel" inert={!on}>
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Reveal: blocks below the fold rise out of a blur as they arrive,     */
/* siblings one after another. Nothing is hidden without JS or under    */
/* reduced motion; the attributes go once the block has settled.        */
/* ------------------------------------------------------------------ */

const REVEAL = [
  ".rf-band",
  ".rf-area > *",
  ".rf-rows li",
  ".rf-refs__list article",
  ".rf-model__head",
  ".rf-model__body",
  ".rf-model__rows li",
  ".rf-sec .rf-wrap > .rf-pad > *",
  ".rf-grid--faq > .rf-pad:first-child > *",
  ".rf-spec",
  ".rf-card",
  ".rf-index li",
  ".rf-stats > div",
  ".rf-chain li",
  ".rf-legal > div",
  ".rf-more",
  ".rf-acc__item",
  ".rf-contact__left > *",
  ".rf-form > *",
  ".rf-foot__grid > *",
].join(",");

export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (reduced()) return;
    const root = document.querySelector(".rf");
    if (!root) return;
    const fold = window.innerHeight * 0.92;
    const count = new Map<Element, number>();
    const timers: number[] = [];

    const targets = Array.from(root.querySelectorAll<HTMLElement>(REVEAL)).filter(
      (el) => !el.closest(".rf-refs__stage") && el.getBoundingClientRect().top > fold,
    );

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          el.dataset.shown = "";
          const delay = parseInt(el.style.getPropertyValue("--d") || "0", 10);
          timers.push(
            window.setTimeout(() => {
              delete el.dataset.reveal;
              delete el.dataset.shown;
              el.style.removeProperty("--d");
            }, 1700 + delay),
          );
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    for (const el of targets) {
      const parent = el.parentElement ?? root;
      const i = count.get(parent) ?? 0;
      count.set(parent, i + 1);
      el.style.setProperty("--d", `${Math.min(i, 6) * 80}ms`);
      el.dataset.reveal = "";
      io.observe(el);
    }

    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [pathname]);

  return null;
}

/* ------------------------------------------------------------------ */
/* Smooth scrolling for links to a place on the same page (#kontakt,    */
/* the logo on the page you are on). Other links navigate as usual.     */
/* ------------------------------------------------------------------ */

export function SmoothScroll() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname) return;

      const target = url.hash ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : document.body;
      if (!target) return;
      event.preventDefault();

      const behavior: ScrollBehavior = reduced() ? "auto" : "smooth";
      // Two frames: a menu that closed on this click releases the page first.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (url.hash) target.scrollIntoView({ behavior, block: "start" });
          else window.scrollTo({ top: 0, behavior });
          if (url.hash !== location.hash) history.pushState(history.state, "", url.hash || url.pathname);
        }),
      );
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}

/* ------------------------------------------------------------------ */
/* Reference slider: own site photographs at their own aspect ratio,   */
/* swiped or stepped with the buttons, each with the company mark.     */
/* ------------------------------------------------------------------ */

export type Slide = { src: string; ar: number };

export function RefSlider({
  slides,
  label,
  prev,
  next,
}: {
  slides: Slide[];
  label: string;
  prev: string;
  next: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    const items = Array.from(el.children) as HTMLElement[];
    let nearest = 0;
    items.forEach((item, i) => {
      if (Math.abs(item.offsetLeft - el.scrollLeft) < Math.abs(items[nearest].offsetLeft - el.scrollLeft)) nearest = i;
    });
    setAtEnd(end);
    setIndex(end ? items.length - 1 : nearest);
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const from = dir < 0 && atEnd ? items.findIndex((item) => item.offsetLeft + item.offsetWidth > el.scrollLeft + 2) + 1 : index;
    const target = items[Math.min(items.length - 1, Math.max(0, from + dir))];
    el.scrollTo({ left: target.offsetLeft, behavior: reduced() ? "auto" : "smooth" });
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="rf-slider">
      <div
        ref={track}
        className="rf-slider__track"
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onScroll={sync}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className="rf-slider__slide"
            style={{ aspectRatio: String(slide.ar) }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${slides.length}`}
          >
            <Image src={slide.src} alt="" fill sizes="(min-width: 1024px) 50vw, 90vw" priority={i === 0} />
            <span className="rf-slider__mark" aria-hidden="true">
              <Image src="/images/monting-plus-logo-transparent.png" alt="" width={19} height={21} />
              <span>Monting Plus</span>
            </span>
          </div>
        ))}
      </div>
      <div className="rf-slider__bar">
        <span className="rf-mono" aria-live="polite">
          {pad(index + 1)} / {pad(slides.length)}
        </span>
        <div className="rf-slider__btns">
          <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label={prev}>
            <ArrowLeft aria-hidden="true" />
          </button>
          <button type="button" onClick={() => go(1)} disabled={atEnd} aria-label={next}>
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
