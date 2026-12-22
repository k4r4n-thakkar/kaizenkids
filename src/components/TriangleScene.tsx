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
