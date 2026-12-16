import type { SpecIconName } from "@/lib/content/types";

function Helmet() {
  return (
    <>
      <path d="M-17 0a17 17 0 0 1 34 0" />
      <path d="M-3-7l-1-12h8L3-7" />
      <path d="M-20 0h40v4h-40z" fill="currentColor" />
    </>
  );
}

function Worker() {
  return (
    <>
      <path d="M-25 43v-7q0-6 7-9l11-4h14l11 4q7 3 7 9v7z" />
      <path d="M-7 17v6l7 7 7-7v-6M-14 26v17m28-17v17" />
      <path d="M-12 2v7a12 12 0 0 0 24 0V2z" />
      <Helmet />
    </>
  );
}

function Crew() {
  return (
    <>
      <g className="spec-left">
        <g transform="translate(30 41) scale(.8)"><Worker /></g>
      </g>
      <g className="spec-right">
        <g transform="translate(90 41) scale(.8)"><Worker /></g>
      </g>
      <g transform="translate(60 53)"><Worker /></g>
    </>
  );
}

function Lead() {
  return (
    <>
      <g className="spec-helmet">
        <g transform="translate(60 43) scale(1.25)"><Helmet /></g>
      </g>
      <g fill="none">
        <path className="spec-trace" pathLength="1" d="M60 54v27" />
        <path className="spec-trace" pathLength="1" d="M60 65H26v16" />
        <path className="spec-trace" pathLength="1" d="M60 65h34v16" />
      </g>
      <path d="M18 81h16v16H18zM86 81h16v16H86z" />
      <path d="M52 81h16v16H52z" fill="currentColor" />
    </>
  );
}

function Papers() {
  return (
    <>
      <path d="M24 28h55v74H24z" fill="var(--fill)" />
      <g className="spec-form">
        <path d="M33 18h40l15 15v60H33z" />
        <path d="M73 18v15h15M44 60h32M44 69h22M44 78h14" fill="none" />
        <path d="M44 49l6-17 6 17m-10-5h8m6-9 5-3v17m-5 0h10" fill="none" strokeWidth="2.5" />
      </g>
      <circle cx="85" cy="84" r="17" fill="currentColor" />
      <path className="spec-trace" pathLength="1" d="M77 84l5 5 11-11" stroke="white" fill="none" strokeWidth="2.5" />
    </>
  );
}

function Tools() {
  return (
    <>
      <path d="M32 7a76 76 0 0 1 76 76" fill="none" strokeDasharray="2 5" />
      <g className="spec-wrench">
        <path d="M40 60 79 21a10 10 0 0 1 14 14L54 74a20 20 0 0 1-24 25l14-13-3-12-12-3-13 14a20 20 0 0 1 24-25Z" />
        <path d="M53 61l21-21" />
        <circle cx="85" cy="29" r="4" fill="currentColor" />
        <path d="M38 77l2 8-6 6-8-2-2-8 6-6z" fill="currentColor" />
      </g>
    </>
  );
}

function Travel() {
  return (
    <>
      <path d="M9 92h102" />
      <g className="spec-van">
        <path d="M15 83V51h59l14 18 12 4v10z" />
        <path d="M62 51v32m1-14h25M22 58h33v11H22z" fill="var(--fill)" />
        <path d="M33 58v11m11-11v11m24 5h4" />
        {[34, 82].map((x) => (
          <g key={x}>
            <circle cx={x} cy="84" r="8" fill="currentColor" />
            <circle cx={x} cy="84" r="3" stroke="none" />
          </g>
        ))}
      </g>
      <g className="spec-pin">
        <path d="M92 54s-13-14-13-22a13 13 0 0 1 26 0c0 8-13 22-13 22Z" fill="currentColor" />
        <circle cx="92" cy="32" r="5" stroke="none" />
      </g>
    </>
  );
}

const icons = { crew: Crew, lead: Lead, papers: Papers, tools: Tools, travel: Travel };

export function SpecIcon({ name }: { name: SpecIconName }) {
  const Icon = icons[name];
  return (
    <svg className="rf-spec__drawing" viewBox="0 0 120 120" aria-hidden="true">
      <Icon />
    </svg>
  );
}
