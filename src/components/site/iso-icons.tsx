/*
 * Isometric line icons for the spec rows. Each is built from real boxes
 * projected at 30 degrees, so every edge lines up. Parts with class "a-*"
 * are animated from grid.css when the row comes into view.
 */

type Box = { x: number; y: number; z: number; w: number; d: number; h: number };

const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;
const CX = 60;
const CY = 58;

function pt(x: number, y: number, z: number) {
  return `${(CX + (x - y) * COS).toFixed(2)},${(CY + (x + y) * SIN - z).toFixed(2)}`;
}

function faces({ x, y, z, w, d, h }: Box) {
  return [
    // top
    [pt(x, y, z + h), pt(x + w, y, z + h), pt(x + w, y + d, z + h), pt(x, y + d, z + h)],
    // left front (y + d)
    [pt(x, y + d, z), pt(x + w, y + d, z), pt(x + w, y + d, z + h), pt(x, y + d, z + h)],
    // right front (x + w)
    [pt(x + w, y, z), pt(x + w, y + d, z), pt(x + w, y + d, z + h), pt(x + w, y, z + h)],
  ];
}

function Solid({ box, className, ghost }: { box: Box; className?: string; ghost?: boolean }) {
  return (
    <g className={className} opacity={ghost ? 0.28 : undefined}>
      {faces(box).map((points, i) => (
        <polygon key={i} points={points.join(" ")} />
      ))}
    </g>
  );
}

/** All twelve edges, for a dashed outline box. */
function Wire({ box, className }: { box: Box; className?: string }) {
  const { x, y, z, w, d, h } = box;
  const c = [
    [x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z],
    [x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h],
  ].map(([a, b, e]) => pt(a, b, e));
  const edges = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
  return (
    <path
      className={className}
      fill="none"
      strokeDasharray="3 3"
      d={edges.map(([a, b]) => `M${c[a]}L${c[b]}`).join("")}
    />
  );
}

export type IsoIconName = "crew" | "lead" | "papers" | "tools" | "travel";

function Crew() {
  const s = 15;
  return (
    <>
      <Solid box={{ x: 2, y: 20, z: -14, w: s, d: s, h: s }} ghost className="a-blink" />
      <Solid box={{ x: -16, y: -16, z: 0, w: s, d: s, h: s }} />
      <Solid box={{ x: 2, y: -16, z: 0, w: s, d: s, h: s }} />
      <Solid box={{ x: -16, y: 2, z: 0, w: s, d: s, h: s }} />
      <Solid box={{ x: 2, y: 2, z: 0, w: s, d: s, h: s }} />
      <Solid box={{ x: -16, y: -16, z: s + 2, w: s, d: s, h: s }} className="a-drop" />
    </>
  );
}

function Lead() {
  return (
    <>
      <Solid box={{ x: -22, y: -22, z: -22, w: 44, d: 44, h: 5 }} />
      <path className="a-flow" fill="none" strokeDasharray="2 4" d={`M${pt(0, 0, 30)}L${pt(0, 0, -17)}`} />
      <g className="a-bob">
        <Solid box={{ x: -7, y: -7, z: 30, w: 14, d: 14, h: 14 }} />
      </g>
    </>
  );
}

function Papers() {
  const slab = (z: number, className?: string) => (
    <Solid box={{ x: -24, y: -24, z, w: 48, d: 48, h: 4 }} className={className} />
  );
  return (
    <>
      {slab(-20)}
      {slab(-6)}
      <g className="a-lift">
        {slab(8)}
        <path fill="none" d={`M${pt(-14, -8, 12)}L${pt(10, -8, 12)}M${pt(-14, 0, 12)}L${pt(4, 0, 12)}M${pt(-14, 8, 12)}L${pt(12, 8, 12)}`} />
      </g>
    </>
  );
}

function Tools() {
  return (
    <>
      <Wire box={{ x: -26, y: -26, z: -22, w: 52, d: 52, h: 52 }} className="a-march" />
      <g className="a-pulse">
        <Solid box={{ x: -10, y: -10, z: -6, w: 20, d: 20, h: 20 }} />
      </g>
    </>
  );
}

function Travel() {
  return (
    <>
      <Solid box={{ x: -40, y: -12, z: -14, w: 80, d: 24, h: 5 }} />
      <g className="a-slide">
        <Solid box={{ x: -36, y: -8, z: -9, w: 16, d: 16, h: 16 }} />
      </g>
    </>
  );
}

const icons: Record<IsoIconName, () => React.JSX.Element> = { crew: Crew, lead: Lead, papers: Papers, tools: Tools, travel: Travel };

export function IsoIcon({ name }: { name: IsoIconName }) {
  const Icon = icons[name];
  return (
    <svg className="rf-iso" viewBox="0 0 120 120" aria-hidden="true">
      <Icon />
    </svg>
  );
}
