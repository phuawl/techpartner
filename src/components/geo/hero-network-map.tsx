import type { CSSProperties } from "react";
import { preload } from "react-dom";
import { MAP_AXIS, MAP_HEIGHT, MAP_MARKETS, MAP_WIDTH, type MapMarket } from "./apac-map-data";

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
  return { d: `M${from.x},${from.y} Q${cx.toFixed(1)},${cy.toFixed(1)} ${to.x},${to.y}`, length: Math.round(len * 1.15) };
}

type LabelPos = { dx: number; dy: number; anchor: "start" | "middle" | "end" };
const LABELS: Record<string, LabelPos> = {
  SG: { dx: 16, dy: 34, anchor: "start" },
  MY: { dx: -14, dy: -10, anchor: "end" },
  ID: { dx: 2, dy: 32, anchor: "middle" },
  TH: { dx: -14, dy: -6, anchor: "end" },
  VN: { dx: 16, dy: 5, anchor: "start" },
  PH: { dx: 14, dy: 5, anchor: "start" },
  AU: { dx: 0, dy: -18, anchor: "middle" },
  NZ: { dx: 0, dy: -18, anchor: "end" },
  IN: { dx: 0, dy: -16, anchor: "middle" },
  HK: { dx: -12, dy: -8, anchor: "end" },
  TW: { dx: 12, dy: 5, anchor: "start" },
  JP: { dx: 0, dy: -16, anchor: "middle" },
  KR: { dx: -10, dy: -4, anchor: "end" },
};

/** Which markets carry a text label on the hero (kept small for legibility on phones). */
const LABELLED = new Set(["SG", "MY", "ID", "TH", "VN", "PH", "AU", "IN", "HK", "JP"]);

const ORIGINS = [
  { label: "EUROPE · ISRAEL", from: { x: -10, y: 60 }, text: { x: 18, y: 44 }, anchor: "start" as const },
  { label: "NORTH AMERICA", from: { x: 1010, y: 430 }, text: { x: 982, y: 414 }, anchor: "end" as const },
];

type Kind = "focus" | "selective" | "partner";

/**
 * Hero visual: an Asia-Pacific base map (Natural Earth data) with a Singapore
 * hub, solid routes to the initial-focus markets, faint dashed routes to
 * selective markets and no routes to partner-led future markets. Decorative;
 * the surrounding copy provides the text alternative.
 */
export function HeroNetworkMap({ className }: { className?: string }) {
  // The base map is the largest above-the-fold element on mobile: fetch it early.
  preload("/geo/apac-base-dark.svg", { as: "image", fetchPriority: "high" });
  const hub = MAP_MARKETS.find((m) => m.code === "SG")!;
  const focus = MAP_MARKETS.filter((m) => m.tier === "focus" && m.code !== "SG");
  const selective = MAP_MARKETS.filter((m) => m.tier === "selective");
  const partner = MAP_MARKETS.filter((m) => m.tier === "partner");

  const marker = (m: MapMarket, kind: Kind) => {
    const l = LABELS[m.code];
    return (
      <g key={m.code}>
        {kind === "focus" && (
          <circle cx={m.x} cy={m.y} r="9" fill="#0b192b" stroke="#38beb6" strokeOpacity="0.6" strokeWidth="1.2" />
        )}
        {kind === "selective" && (
          <circle cx={m.x} cy={m.y} r="6.5" fill="#0b192b" stroke="#38beb6" strokeOpacity="0.55" strokeWidth="1" />
        )}
        {kind === "partner" && (
          <circle
            cx={m.x}
            cy={m.y}
            r="6"
            fill="#0b192b"
            stroke="#ffffff"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
        )}
        <circle cx={m.x} cy={m.y} r={kind === "focus" ? 3.6 : 2.6} fill={kind === "partner" ? "#a9b8c7" : "#ffffff"} />
        {LABELLED.has(m.code) && (
          <text
            x={m.x + l.dx}
            y={m.y + l.dy}
            textAnchor={l.anchor}
            className="font-sans"
            fontSize={kind === "focus" ? 17 : 15}
            fontWeight={kind === "focus" ? 600 : 500}
            fill={kind === "focus" ? "#ffffff" : kind === "selective" ? "#d4dde6" : "#a9b8c7"}
          >
            {m.name}
          </text>
        )}
      </g>
    );
  };

  return (
    <svg
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      className={className}
      role="img"
      aria-label="Map of Asia-Pacific centred on Singapore. Singapore and five Southeast Asian markets are the initial operational focus; Australia, New Zealand, India, Hong Kong and Taiwan are selective opportunities; Japan and South Korea are potential partner-led markets."
    >
      <defs>
        <radialGradient id="hero-hub-glow">
          <stop offset="0%" stopColor="#38beb6" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#38beb6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <image href="/geo/apac-base-dark.svg" width={MAP_WIDTH} height={MAP_HEIGHT} />

      {/* Axis annotations */}
      <g className="font-mono" fill="#ffffff" fillOpacity="0.3" fontSize="13" letterSpacing="1.5">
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
        {MAP_AXIS.meridians.map((m) => (
          <text key={m.lon} x={m.x + 6} y={MAP_HEIGHT - 12}>
            {m.lon}°E
          </text>
        ))}
      </g>

      {/* Inbound routes from vendor home markets */}
      <g fill="none" strokeLinecap="round">
        {ORIGINS.map((o, i) => {
          const a = arc(o.from, hub, 0.16);
          return (
            <g key={o.label}>
              <path d={a.d} stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1.2" />
              <path
                d={a.d}
                stroke="#ffffff"
                strokeOpacity="0.5"
                strokeWidth="1.4"
                className="route-flow"
                style={{ animationDelay: `${i * 0.6}s` }}
              />
            </g>
          );
        })}
      </g>
      <g className="font-mono" fontSize="14" letterSpacing="1.8" fill="#ffffff" fillOpacity="0.55">
        {ORIGINS.map((o) => (
          <text key={o.label} x={o.text.x} y={o.text.y} textAnchor={o.anchor}>
            {o.label}
          </text>
        ))}
      </g>

      {/* Selective routes: faint, dashed */}
      <g fill="none" strokeLinecap="round">
        {selective.map((s) => {
          const a = arc(hub, s, s.code === "NZ" ? 0.1 : 0.2);
          return (
            <path key={s.code} d={a.d} stroke="#38beb6" strokeOpacity="0.38" strokeWidth="1.2" strokeDasharray="4 6" />
          );
        })}
      </g>

      {/* Initial-focus routes: solid, drawn in */}
      <g fill="none" strokeLinecap="round">
        {focus.map((s, i) => {
          const a = arc(hub, s, s.code === "MY" ? 0.5 : 0.2);
          return (
            <path
              key={s.code}
              d={a.d}
              stroke="#38beb6"
              strokeOpacity="0.9"
              strokeWidth="1.7"
              className="route-draw"
              style={{ "--len": a.length, animationDelay: `${0.3 + i * 0.12}s` } as CSSProperties}
            />
          );
        })}
      </g>

      {partner.map((m) => marker(m, "partner"))}
      {selective.map((m) => marker(m, "selective"))}
      {focus.map((m) => marker(m, "focus"))}

      {/* Singapore hub */}
      <circle cx={hub.x} cy={hub.y} r="64" fill="url(#hero-hub-glow)" />
      <circle cx={hub.x} cy={hub.y} r="8" fill="#38beb6" className="node-pulse" />
      <circle cx={hub.x} cy={hub.y} r="12" fill="#0b192b" stroke="#38beb6" strokeWidth="2" />
      <circle cx={hub.x} cy={hub.y} r="5.5" fill="#38beb6" />
      <text
        x={hub.x + LABELS.SG.dx}
        y={hub.y + LABELS.SG.dy}
        className="font-sans"
        fontSize="19"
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
        BASE · 1.35°N 103.82°E
      </text>
    </svg>
  );
}
