import type { CSSProperties } from "react";
import { preload } from "react-dom";
import { MAP_AXIS, MAP_HEIGHT, MAP_HUBS, MAP_WIDTH } from "./sea-map-data";

type Point = { x: number; y: number };

/** Quadratic curve between two points that bows "north" (towards smaller y). */
function arc(from: Point, to: Point, bend = 0.22) {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy);
  let nx = -dy / len;
  let ny = dx / len;
  if (ny > 0) {
    nx = -nx;
    ny = -ny;
  }
  const cx = mx + nx * len * bend;
  const cy = my + ny * len * bend;
  return { d: `M${from.x},${from.y} Q${cx.toFixed(1)},${cy.toFixed(1)} ${to.x},${to.y}`, length: Math.round(len * 1.12) };
}

const LABELS: Record<string, { dx: number; dy: number; anchor: "start" | "middle" | "end"; name: string }> = {
  SG: { dx: 16, dy: 30, anchor: "start", name: "Singapore" },
  MY: { dx: -16, dy: -10, anchor: "end", name: "Malaysia" },
  ID: { dx: 0, dy: 34, anchor: "middle", name: "Indonesia" },
  TH: { dx: -16, dy: -8, anchor: "end", name: "Thailand" },
  VN: { dx: 18, dy: 6, anchor: "start", name: "Vietnam" },
  PH: { dx: 18, dy: 6, anchor: "start", name: "Philippines" },
};

/** Where international vendors come from — drawn as routes into the Singapore hub. */
const ORIGINS = [
  { label: "Europe · Israel", from: { x: -10, y: 70 }, text: { x: 20, y: 52 }, anchor: "start" as const },
  { label: "North America", from: { x: 1010, y: 320 }, text: { x: 980, y: 302 }, anchor: "end" as const },
  { label: "Australia · NZ", from: { x: 940, y: 760 }, text: { x: 980, y: 722 }, anchor: "end" as const },
];

/**
 * Hero visual: an accurate Southeast Asia base map (Natural Earth data) with
 * routes from international markets into a Singapore hub and out to the five
 * other priority markets. Purely decorative; the text alternative is provided
 * by the surrounding copy.
 */
export function HeroNetworkMap({ className }: { className?: string }) {
  // The base map is the largest above-the-fold element on mobile: fetch it early.
  preload("/geo/sea-base-dark.svg", { as: "image", fetchPriority: "high" });
  const hub = MAP_HUBS.find((h) => h.code === "SG")!;
  const spokes = MAP_HUBS.filter((h) => h.code !== "SG");

  return (
    <svg
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      className={className}
      role="img"
      aria-label="Map of Southeast Asia showing routes from Europe, Israel, North America and Australia into Singapore, and from Singapore to Malaysia, Indonesia, Thailand, Vietnam and the Philippines."
    >
      <defs>
        <radialGradient id="hero-hub-glow">
          <stop offset="0%" stopColor="#38beb6" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#38beb6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-inbound" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      <image href="/geo/sea-base-dark.svg" width={MAP_WIDTH} height={MAP_HEIGHT} />

      {/* Axis annotations */}
      <g className="font-mono" fill="#ffffff" fillOpacity="0.32" fontSize="13" letterSpacing="1.5">
        <line
          x1="0"
          x2={MAP_WIDTH}
          y1={MAP_AXIS.equatorY}
          y2={MAP_AXIS.equatorY}
          stroke="#ffffff"
          strokeOpacity="0.1"
          strokeDasharray="2 6"
        />
        <text x={MAP_WIDTH - 12} y={MAP_AXIS.equatorY - 8} textAnchor="end">
          0° EQUATOR
        </text>
        {MAP_AXIS.meridians
          .filter((m) => m.lon % 10 === 0)
          .map((m) => (
            <text key={m.lon} x={m.x + 6} y={MAP_HEIGHT - 12}>
              {m.lon}°E
            </text>
          ))}
      </g>

      {/* Inbound routes from vendor home markets */}
      <g fill="none" strokeLinecap="round">
        {ORIGINS.map((o, i) => {
          const a = arc(o.from, hub, 0.18);
          return (
            <g key={o.label}>
              <path d={a.d} stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1.2" />
              <path
                d={a.d}
                stroke="#ffffff"
                strokeOpacity="0.55"
                strokeWidth="1.4"
                className="route-flow"
                style={{ animationDelay: `${i * 0.6}s` }}
              />
            </g>
          );
        })}
      </g>
      <g className="font-mono" fontSize="14" letterSpacing="1.8" fill="#ffffff" fillOpacity="0.6">
        {ORIGINS.map((o) => (
          <text key={o.label} x={o.text.x} y={o.text.y} textAnchor={o.anchor}>
            {o.label.toUpperCase()}
          </text>
        ))}
      </g>

      {/* Regional routes from the Singapore hub */}
      <g fill="none" strokeLinecap="round">
        {spokes.map((s, i) => {
          const a = arc(hub, s, s.code === "MY" ? 0.5 : 0.2);
          return (
            <g key={s.code}>
              <path
                d={a.d}
                stroke="#38beb6"
                strokeOpacity="0.85"
                strokeWidth="1.6"
                className="route-draw"
                style={{ "--len": a.length, animationDelay: `${0.3 + i * 0.12}s` } as CSSProperties}
              />
            </g>
          );
        })}
      </g>

      {/* Market nodes */}
      {spokes.map((s) => {
        const l = LABELS[s.code];
        return (
          <g key={s.code}>
            <circle cx={s.x} cy={s.y} r="9" fill="#0b192b" stroke="#38beb6" strokeOpacity="0.6" strokeWidth="1.2" />
            <circle cx={s.x} cy={s.y} r="3.6" fill="#ffffff" />
            <text
              x={s.x + l.dx}
              y={s.y + l.dy}
              textAnchor={l.anchor}
              className="font-sans"
              fontSize="17"
              fontWeight="600"
              fill="#ffffff"
            >
              {l.name}
            </text>
          </g>
        );
      })}

      {/* Singapore hub */}
      <circle cx={hub.x} cy={hub.y} r="60" fill="url(#hero-hub-glow)" />
      <circle cx={hub.x} cy={hub.y} r="8" fill="#38beb6" className="node-pulse" />
      <circle cx={hub.x} cy={hub.y} r="12" fill="#0b192b" stroke="#38beb6" strokeWidth="2" />
      <circle cx={hub.x} cy={hub.y} r="5.5" fill="#38beb6" />
      <text
        x={hub.x + LABELS.SG.dx}
        y={hub.y + LABELS.SG.dy}
        className="font-sans"
        fontSize="18"
        fontWeight="700"
        fill="#38beb6"
      >
        Singapore
      </text>
      <text
        x={hub.x + LABELS.SG.dx}
        y={hub.y + LABELS.SG.dy + 19}
        className="font-mono"
        fontSize="12.5"
        letterSpacing="1.5"
        fill="#ffffff"
        fillOpacity="0.55"
      >
        HQ · 1.35°N 103.82°E
      </text>
    </svg>
  );
}
