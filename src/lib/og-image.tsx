import { ImageResponse } from "next/og";
import { logoArt, logoOnDarkDataUri } from "@/components/brand/logo-data";
import { siteConfig } from "@/config/site";

export const ogSize = { width: 1200, height: 630 };

const LOGO_WIDTH = 320;
const LOGO_HEIGHT = Math.round((LOGO_WIDTH * logoArt.height) / logoArt.width);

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
        <div style={{ display: "flex" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not the browser */}
          <img src={logoOnDarkDataUri} width={LOGO_WIDTH} height={LOGO_HEIGHT} alt="" />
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
          <span>Singapore-based · Specialist · Full-cycle enterprise sales</span>
          <span style={{ color: "#38beb6" }}>{siteConfig.tagline}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
