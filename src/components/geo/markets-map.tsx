import { cn } from "@/lib/cn";
import { MAP_HEIGHT, MAP_MARKETS, MAP_WIDTH } from "./apac-map-data";

type LabelPos = { dx: number; dy: number; anchor: "start" | "middle" | "end" };
const LABELS: Record<string, LabelPos> = {
  SG: { dx: 12, dy: 30, anchor: "start" },
  MY: { dx: -14, dy: -10, anchor: "end" },
  ID: { dx: 6, dy: 34, anchor: "middle" },
  TH: { dx: -14, dy: -8, anchor: "end" },
  VN: { dx: 14, dy: 6, anchor: "start" },
  PH: { dx: 14, dy: 6, anchor: "start" },
  AU: { dx: 0, dy: -18, anchor: "middle" },
  NZ: { dx: 0, dy: -18, anchor: "end" },
  IN: { dx: 0, dy: -16, anchor: "middle" },
  HK: { dx: -12, dy: -8, anchor: "end" },
  TW: { dx: 12, dy: 6, anchor: "start" },
  JP: { dx: 0, dy: -16, anchor: "middle" },
  KR: { dx: -10, dy: -2, anchor: "end" },
};

/**
 * Light-theme Asia-Pacific map showing the three market tiers. Country
 * outlines come from a static, cacheable SVG generated from Natural Earth
 * data (scripts/generate-apac-map.mjs); only markers and labels are inline.
 * Hovering or focusing a market in an adjacent list (elements with
 * `data-market`) highlights its marker via CSS `:has()` — no JavaScript.
 */
export function MarketsMap({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      className={cn("h-auto w-full", className)}
      role="img"
      aria-labelledby="markets-map-title"
    >
      <title id="markets-map-title">
        {title ??
          "Map of Asia-Pacific. Initial operational focus: Singapore, Malaysia, Indonesia, Thailand, Vietnam and the Philippines. Selective opportunities: Australia, New Zealand, India, Hong Kong and Taiwan. Potential partner-led expansion: Japan and South Korea."}
      </title>
      <image href="/geo/apac-markets-light.svg" width={MAP_WIDTH} height={MAP_HEIGHT} />
      {MAP_MARKETS.map((m) => {
        const l = LABELS[m.code];
        const isHq = m.code === "SG";
        const r = isHq ? 11 : m.tier === "focus" ? 8 : 6.5;
        return (
          <g key={m.code} data-node={m.code} className="geo-node">
            <circle className="geo-node-halo" cx={m.x} cy={m.y} r={r + 10} fill="#38beb6" fillOpacity="0" />
            <circle
              cx={m.x}
              cy={m.y}
              r={r}
              fill="#ffffff"
              stroke="#0b192b"
              strokeWidth="1.5"
              strokeDasharray={m.tier === "partner" ? "2.5 2" : undefined}
            />
            <circle
              className="geo-node-dot"
              cx={m.x}
              cy={m.y}
              r={isHq ? 5.5 : m.tier === "focus" ? 3.5 : 2.6}
              fill={isHq ? "#0f766e" : m.tier === "partner" ? "#596b7c" : "#0b192b"}
            />
            <text
              x={m.x + l.dx}
              y={m.y + l.dy}
              textAnchor={l.anchor}
              fontSize={m.tier === "focus" ? 18 : 16}
              fontWeight={m.tier === "focus" ? 700 : 600}
              fill={m.tier === "partner" ? "#44566a" : "#0b192b"}
              stroke="#f6f8fa"
              strokeWidth="5"
              paintOrder="stroke"
              strokeLinejoin="round"
            >
              {m.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
