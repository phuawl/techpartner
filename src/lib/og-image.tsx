import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

const [brandFirst, ...brandRestWords] = siteConfig.name.split(" ");
const brandRest = brandRestWords.join(" ");

export const ogSize = { width: 1200, height: 630 };

const HUB = { x: 9, y: 31 };
const NODES = [
  { x: 9, y: 9 },
  { x: 15.1, y: 16.2 },
  { x: 24.6, y: 15.4 },
  { x: 23.8, y: 24.9 },
  { x: 31, y: 31 },
];

/** Branded social sharing image, rendered at build time. */
export function renderOgImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0b192b",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="56" height="56" viewBox="0 0 40 40">
            {NODES.map((n, i) => (
              <line key={i} x1={HUB.x} y1={HUB.y} x2={n.x} y2={n.y} stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
            ))}
            {NODES.map((n, i) => (
              <circle key={`n${i}`} cx={n.x} cy={n.y} r="2.5" fill="#ffffff" />
            ))}
            <circle cx={HUB.x} cy={HUB.y} r="3.8" fill="#38beb6" />
          </svg>
          <div style={{ display: "flex", fontSize: 30, letterSpacing: -0.3 }}>
            <span style={{ fontWeight: 800 }}>{brandFirst}</span>
            <span style={{ marginLeft: 10, color: "rgba(255,255,255,0.85)" }}>{brandRest}</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              color: "#38beb6",
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontSize: title.length > 70 ? 54 : 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            paddingTop: 24,
            fontSize: 22,
            color: "#a9b8c7",
          }}
        >
          <span>Singapore-based · Founder-led · Full-cycle enterprise sales</span>
          <span style={{ color: "#38beb6" }}>{siteConfig.tagline}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
