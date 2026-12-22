"use client";

import type { SceneId } from "@/lib/curriculum";

type Props = {
  scene: SceneId;
  spin?: number;
  litSides?: number;
};

export function TriangleScene({ scene, spin = 0, litSides = 0 }: Props) {
  return (
    <div className="scene" aria-hidden="true">
      {scene === "pizza" && <Pizza />}
      {scene === "count" && <Count litSides={litSides} />}
      {scene === "spin" && <Spin spin={spin} />}
      {scene === "not-triangle" && <NotTriangle />}
      {scene === "families" && <Families />}
      {scene === "right-angle" && <RightAngle />}
      {scene === "sticks" && <Sticks />}
      {scene === "flag" && <Flag />}
      {scene === "shapes" && <Shapes />}
      {scene === "roof" && <Roof />}
      {scene === "angles" && <Angles />}
      {scene === "angle-sum" && <AngleSum />}
      {scene === "area-grid" && <AreaGrid />}
      {scene === "half-rect" && <HalfRect />}
      {scene === "altitude" && <Altitude />}
      {scene === "altitude-out" && <AltitudeOut />}
      {scene === "area-formula" && <AreaFormula />}
      {scene === "midpoint" && <Midpoint />}
      {scene === "angle-bisector" && <AngleBisector />}
      {scene === "pythagoras" && <Pythagoras />}
      {scene === "point" && <PointOnly />}
      {scene === "point-line" && <PointLine />}
      {scene === "segment" && <Segment />}
      {scene === "ray" && <Ray />}
      {scene === "straight-curve" && <StraightCurve />}
      {scene === "angle-open" && <AngleOpen />}
      {scene === "quads" && <Quads />}
      {scene === "circle-parts" && <CircleParts />}
      {scene === "polygons" && <Polygons />}
    </div>
  );
}

function Pizza() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <circle cx="92" cy="118" r="62" fill="#ffd166" stroke="#f4a261" strokeWidth="8" />
      <path d="M92 118 L92 56 A62 62 0 0 1 146 150 Z" fill="#ff6b6b" />
      <circle cx="118" cy="100" r="6" fill="#c44536" />
      <circle cx="108" cy="128" r="5" fill="#c44536" />
      <g transform="translate(190 48)">
        <polygon points="60,8 112,108 8,108" fill="#7c5cff" />
        <polygon points="60,28 92,96 28,96" fill="#efe9ff" />
      </g>
      <text x="160" y="204" textAnchor="middle" className="scene-label">
        3 straight sides
      </text>
    </svg>
  );
}

function Count({ litSides }: { litSides: number }) {
  const colors = ["#ff6b6b", "#1ecad3", "#ffc93c"];
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <polygon points="160,28 268,176 52,176" fill="#fff" stroke="#2b2150" strokeWidth="4" />
      <line x1="160" y1="28" x2="268" y2="176" stroke={litSides > 0 ? colors[0] : "#2b2150"} strokeWidth="10" strokeLinecap="round" />
      <line x1="268" y1="176" x2="52" y2="176" stroke={litSides > 1 ? colors[1] : "#2b2150"} strokeWidth="10" strokeLinecap="round" />
      <line x1="52" y1="176" x2="160" y2="28" stroke={litSides > 2 ? colors[2] : "#2b2150"} strokeWidth="10" strokeLinecap="round" />
      <circle cx="160" cy="28" r="10" fill="#ff6b6b" />
      <circle cx="268" cy="176" r="10" fill="#1ecad3" />
      <circle cx="52" cy="176" r="10" fill="#ffc93c" />
      <text x="160" y="208" textAnchor="middle" className="scene-label">
        sides lit: {litSides} / 3
      </text>
    </svg>
  );
}

function Spin({ spin }: { spin: number }) {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <g transform={`rotate(${spin} 160 110)`}>
        <polygon points="160,36 250,168 70,168" fill="#1ecad3" stroke="#0e7490" strokeWidth="6" />
        <circle cx="160" cy="120" r="8" fill="#fff" />
      </g>
      <text x="160" y="208" textAnchor="middle" className="scene-label">
        turned {spin}°
      </text>
    </svg>
  );
}

function NotTriangle() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <circle cx="70" cy="100" r="42" fill="#ffd166" />
      <rect x="140" y="62" width="78" height="78" rx="8" fill="#7c5cff" />
      <path d="M250 150 L286 70 L300 150" fill="none" stroke="#ff6b6b" strokeWidth="8" strokeLinecap="round" />
      <text x="70" y="168" textAnchor="middle" className="scene-mini">round</text>
      <text x="179" y="168" textAnchor="middle" className="scene-mini">4 sides</text>
      <text x="276" y="176" textAnchor="middle" className="scene-mini">open</text>
    </svg>
  );
}

function Families() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <polygon points="58,150 98,70 138,150" fill="#3ddc97" />
      <text x="98" y="176" textAnchor="middle" className="scene-mini">all equal</text>
      <polygon points="168,150 214,62 268,150" fill="#ffc93c" />
      <text x="214" y="176" textAnchor="middle" className="scene-mini">two equal</text>
      <text x="160" y="28" textAnchor="middle" className="scene-mini">none equal means scalene</text>
    </svg>
  );
}

function RightAngle() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <polygon points="70,170 70,60 230,170" fill="#efe9ff" stroke="#7c5cff" strokeWidth="6" />
      <path d="M70 146 L94 146 L94 170" fill="none" stroke="#ff6b6b" strokeWidth="6" />
      <rect x="214" y="48" width="70" height="90" rx="6" fill="#fff6e8" stroke="#2b2150" strokeWidth="4" />
      <path d="M214 116 L236 116 L236 138" fill="none" stroke="#ff6b6b" strokeWidth="5" />
      <text x="160" y="204" textAnchor="middle" className="scene-label">book corner = right angle</text>
    </svg>
  );
}

function Sticks() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <line x1="40" y1="150" x2="200" y2="150" stroke="#ff6b6b" strokeWidth="12" strokeLinecap="round" />
      <line x1="40" y1="150" x2="78" y2="96" stroke="#1ecad3" strokeWidth="12" strokeLinecap="round" />
      <line x1="200" y1="150" x2="168" y2="100" stroke="#ffc93c" strokeWidth="12" strokeLinecap="round" />
      <text x="120" y="186" textAnchor="middle" className="scene-label">2 + 2 cannot reach 5</text>
    </svg>
  );
}

function Flag() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <line x1="78" y1="28" x2="78" y2="190" stroke="#2b2150" strokeWidth="8" strokeLinecap="round" />
      <polygon points="86,40 250,96 86,152" fill="#ff6b6b" />
      <circle cx="86" cy="40" r="7" fill="#ffc93c" />
      <circle cx="250" cy="96" r="7" fill="#1ecad3" />
      <circle cx="86" cy="152" r="7" fill="#7c5cff" />
      <text x="180" y="196" textAnchor="middle" className="scene-label">a pennant is a triangle</text>
    </svg>
  );
}

function Shapes() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <polygon points="70,150 110,60 150,150" fill="#ff6b6b" />
      <circle cx="220" cy="108" r="42" fill="#1ecad3" />
      <rect x="48" y="28" width="46" height="46" rx="6" fill="#ffc93c" />
    </svg>
  );
}

function Roof() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <polygon points="40,110 160,28 280,110" fill="#ff6b6b" />
      <rect x="78" y="110" width="164" height="78" fill="#ffe8a3" />
      <rect x="140" y="136" width="36" height="52" fill="#7c5cff" />
      <text x="160" y="208" textAnchor="middle" className="scene-label">a roof can hide a triangle</text>
    </svg>
  );
}

function Angles() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <polygon points="70,170 70,50 250,170" fill="#efe9ff" stroke="#7c5cff" strokeWidth="5" />
      <path d="M70 140 A30 30 0 0 1 98 170" fill="none" stroke="#ff6b6b" strokeWidth="5" />
      <text x="160" y="204" textAnchor="middle" className="scene-label">the opening is the angle</text>
    </svg>
  );
}

function AngleSum() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <polygon points="160,30 250,150 70,150" fill="#1ecad3" />
      <line x1="40" y1="180" x2="280" y2="180" stroke="#2b2150" strokeWidth="6" strokeLinecap="round" />
      <text x="160" y="208" textAnchor="middle" className="scene-label">three corners make a straight line</text>
    </svg>
  );
}

function AreaGrid() {
  const cells = [];
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      cells.push(<rect key={`${row}-${col}`} x={70 + col * 36} y={36 + row * 36} width="36" height="36" fill={row + col < 4 ? "#ffd166" : "#fff"} stroke="#f4a261" />);
    }
  }
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      {cells}
      <polygon points="70,144 214,144 70,36" fill="#ff6b6b" opacity="0.85" />
      <text x="160" y="204" textAnchor="middle" className="scene-label">count the squares covered</text>
    </svg>
  );
}

function HalfRect() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <rect x="60" y="40" width="200" height="120" fill="#fff6e8" stroke="#2b2150" strokeWidth="4" />
      <polygon points="60,160 260,160 60,40" fill="#ff6b6b" />
      <text x="160" y="200" textAnchor="middle" className="scene-label">the triangle is half the rectangle</text>
    </svg>
  );
}

function Altitude() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <polygon points="160,36 260,170 60,170" fill="#efe9ff" stroke="#7c5cff" strokeWidth="4" />
      <line x1="160" y1="36" x2="160" y2="170" stroke="#ff6b6b" strokeWidth="5" strokeDasharray="6 6" />
      <path d="M160 150 L180 150 L180 170" fill="none" stroke="#ff6b6b" strokeWidth="4" />
      <text x="160" y="204" textAnchor="middle" className="scene-label">altitude meets the base squarely</text>
    </svg>
  );
}

function AltitudeOut() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <polygon points="70,150 150,50 250,150" fill="#ffe8a3" stroke="#2b2150" strokeWidth="4" />
      <line x1="40" y1="150" x2="280" y2="150" stroke="#2b2150" strokeWidth="3" />
      <line x1="150" y1="50" x2="40" y2="150" stroke="#ff6b6b" strokeWidth="5" strokeDasharray="6 6" />
      <text x="160" y="200" textAnchor="middle" className="scene-label">sometimes the altitude lands outside</text>
    </svg>
  );
}

function AreaFormula() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <polygon points="50,170 270,170 160,40" fill="#3ddc97" />
      <line x1="160" y1="40" x2="160" y2="170" stroke="#2b2150" strokeWidth="4" strokeDasharray="5 5" />
      <text x="160" y="200" textAnchor="middle" className="scene-label">half of base times height</text>
    </svg>
  );
}

function Midpoint() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <polygon points="160,36 260,170 60,170" fill="#ffd166" stroke="#2b2150" strokeWidth="4" />
      <line x1="160" y1="36" x2="160" y2="170" stroke="#7c5cff" strokeWidth="5" />
      <circle cx="160" cy="170" r="8" fill="#ff6b6b" />
      <text x="160" y="204" textAnchor="middle" className="scene-label">median to the midpoint</text>
    </svg>
  );
}

function AngleBisector() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <polygon points="70,170 160,40 250,170" fill="#efe9ff" stroke="#7c5cff" strokeWidth="4" />
      <line x1="160" y1="40" x2="160" y2="170" stroke="#ff6b6b" strokeWidth="5" />
      <text x="160" y="204" textAnchor="middle" className="scene-label">two equal angles</text>
    </svg>
  );
}

function Pythagoras() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <polygon points="90,150 90,70 200,150" fill="#fff" stroke="#2b2150" strokeWidth="4" />
      <rect x="90" y="150" width="40" height="40" fill="#ffc93c" />
      <rect x="50" y="70" width="40" height="80" fill="#1ecad3" />
      <text x="200" y="100" className="scene-label">3-4-5</text>
      <text x="160" y="210" textAnchor="middle" className="scene-label">squares on the sides</text>
    </svg>
  );
}

function PointOnly() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <circle cx="160" cy="100" r="16" fill="#ff6b6b" />
      <text x="160" y="160" textAnchor="middle" className="scene-label">a point marks a place</text>
    </svg>
  );
}

function PointLine() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <circle cx="70" cy="70" r="8" fill="#ff6b6b" />
      <text x="70" y="52" textAnchor="middle" className="scene-mini">point</text>
      <line x1="36" y1="140" x2="284" y2="140" stroke="#7c5cff" strokeWidth="8" strokeLinecap="round" />
      <polygon points="28,140 44,130 44,150" fill="#7c5cff" />
      <polygon points="292,140 276,130 276,150" fill="#7c5cff" />
      <text x="160" y="178" textAnchor="middle" className="scene-label">a line keeps going</text>
    </svg>
  );
}

function Segment() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <line x1="60" y1="110" x2="260" y2="110" stroke="#1ecad3" strokeWidth="10" strokeLinecap="round" />
      <circle cx="60" cy="110" r="10" fill="#ff6b6b" />
      <circle cx="260" cy="110" r="10" fill="#ffc93c" />
      <text x="160" y="160" textAnchor="middle" className="scene-label">a segment has two ends</text>
    </svg>
  );
}

function Ray() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <circle cx="56" cy="120" r="10" fill="#ff6b6b" />
      <line x1="56" y1="120" x2="250" y2="70" stroke="#ffc93c" strokeWidth="10" strokeLinecap="round" />
      <polygon points="268,64 244,58 252,82" fill="#ffc93c" />
      <text x="160" y="180" textAnchor="middle" className="scene-label">a ray has one end</text>
    </svg>
  );
}

function StraightCurve() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <line x1="36" y1="80" x2="150" y2="80" stroke="#3ddc97" strokeWidth="10" strokeLinecap="round" />
      <circle cx="36" cy="80" r="8" fill="#2b2150" />
      <circle cx="150" cy="80" r="8" fill="#2b2150" />
      <path d="M180 150 C210 40, 250 180, 290 70" fill="none" stroke="#ff6b6b" strokeWidth="10" strokeLinecap="round" />
      <text x="92" y="120" textAnchor="middle" className="scene-mini">straight</text>
      <text x="236" y="178" textAnchor="middle" className="scene-mini">curved</text>
    </svg>
  );
}

function AngleOpen() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <line x1="70" y1="170" x2="250" y2="170" stroke="#7c5cff" strokeWidth="8" strokeLinecap="round" />
      <line x1="70" y1="170" x2="210" y2="48" stroke="#1ecad3" strokeWidth="8" strokeLinecap="round" />
      <circle cx="70" cy="170" r="8" fill="#ff6b6b" />
      <path d="M118 170 A48 48 0 0 0 104 132" fill="none" stroke="#ff6b6b" strokeWidth="5" />
      <text x="160" y="204" textAnchor="middle" className="scene-label">the opening is the angle</text>
    </svg>
  );
}

function Quads() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <rect x="28" y="58" width="70" height="70" fill="#ffc93c" stroke="#2b2150" strokeWidth="4" />
      <rect x="124" y="70" width="96" height="58" fill="#1ecad3" stroke="#2b2150" strokeWidth="4" />
      <polygon points="236,128 262,62 304,62 278,128" fill="#7c5cff" stroke="#2b2150" strokeWidth="4" />
      <text x="63" y="154" textAnchor="middle" className="scene-mini">square</text>
      <text x="172" y="154" textAnchor="middle" className="scene-mini">rectangle</text>
      <text x="270" y="154" textAnchor="middle" className="scene-mini">rhombus</text>
    </svg>
  );
}

function CircleParts() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <circle cx="160" cy="104" r="70" fill="#fff6e8" stroke="#7c5cff" strokeWidth="6" />
      <circle cx="160" cy="104" r="6" fill="#ff6b6b" />
      <line x1="160" y1="104" x2="230" y2="104" stroke="#1ecad3" strokeWidth="5" />
      <line x1="96" y1="78" x2="224" y2="130" stroke="#ffc93c" strokeWidth="4" />
      <text x="196" y="96" className="scene-mini">radius</text>
      <text x="160" y="200" textAnchor="middle" className="scene-label">center, radius, diameter</text>
    </svg>
  );
}

function Polygons() {
  return (
    <svg viewBox="0 0 320 220" className="scene-svg">
      <polygon points="78,150 48,108 68,62 108,62 128,108" fill="#ff6b6b" />
      <polygon points="196,58 236,78 236,122 196,142 156,122 156,78" fill="#1ecad3" />
      <text x="88" y="180" textAnchor="middle" className="scene-mini">5 sides</text>
      <text x="196" y="180" textAnchor="middle" className="scene-mini">6 sides</text>
    </svg>
  );
}

export function Mascot({ size = 92 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <polygon points="60,8 112,104 8,104" fill="#ff6b6b" stroke="#2b2150" strokeWidth="5" />
      <circle cx="46" cy="70" r="6" fill="#2b2150" />
      <circle cx="74" cy="70" r="6" fill="#2b2150" />
      <path d="M46 86 Q60 98 74 86" fill="none" stroke="#2b2150" strokeWidth="5" strokeLinecap="round" />
      <circle cx="38" cy="80" r="5" fill="#ffb4a8" />
      <circle cx="82" cy="80" r="5" fill="#ffb4a8" />
    </svg>
  );
}
