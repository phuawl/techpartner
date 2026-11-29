import { cn } from "@/lib/cn";
import { MAP_HEIGHT, MAP_HUBS, MAP_WIDTH } from "./sea-map-data";

const LABELS: Record<string, { dx: number; dy: number; anchor: "start" | "middle" | "end" }> = {
  SG: { dx: 14, dy: 30, anchor: "start" },
  MY: { dx: -16, dy: -12, anchor: "end" },
  ID: { dx: 0, dy: 36, anchor: "middle" },
  TH: { dx: -16, dy: -10, anchor: "end" },
  VN: { dx: 18, dy: 7, anchor: "start" },
  PH: { dx: 18, dy: 7, anchor: "start" },
};

const NAMES: Record<string, string> = {
  SG: "Singapore",
  MY: "Malaysia",
  ID: "Indonesia",
  TH: "Thailand",
  VN: "Vietnam",
  PH: "Philippines",
};

/**
 * Light-theme map of Southeast Asia highlighting the six priority markets.
 *
 * Country outlines come from a static, cacheable SVG (generated from Natural
 * Earth data by scripts/generate-sea-map.mjs); only the market markers are
 * inline. Hovering or focusing a market in an adjacent list (elements with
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
          "Map of Southeast Asia highlighting six priority markets: Singapore, Malaysia, Indonesia, Thailand, Vietnam and the Philippines."}
      </title>
      <image href="/geo/sea-markets-light.svg" width={MAP_WIDTH} height={MAP_HEIGHT} />
      {MAP_HUBS.map((h) => {
        const l = LABELS[h.code];
        const isHq = h.code === "SG";
        return (
          <g key={h.code} data-node={h.code} className="geo-node">
            <circle
              className="geo-node-halo"
              cx={h.x}
              cy={h.y}
              r={isHq ? 22 : 18}
              fill="#38beb6"
              fillOpacity="0"
            />
            <circle cx={h.x} cy={h.y} r={isHq ? 11 : 8} fill="#ffffff" stroke="#0b192b" strokeWidth="1.5" />
            <circle className="geo-node-dot" cx={h.x} cy={h.y} r={isHq ? 5.5 : 3.5} fill={isHq ? "#0f766e" : "#0b192b"} />
            <text
              x={h.x + l.dx}
              y={h.y + l.dy}
              textAnchor={l.anchor}
              fontSize="19"
              fontWeight="700"
              fill="#0b192b"
              stroke="#f6f8fa"
              strokeWidth="5"
              paintOrder="stroke"
              strokeLinejoin="round"
            >
              {NAMES[h.code]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
