import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const HUB = { x: 9, y: 31 };
const NODES = [
  { x: 9, y: 9 },
  { x: 15.1, y: 16.2 },
  { x: 24.6, y: 15.4 },
  { x: 23.8, y: 24.9 },
  { x: 31, y: 31 },
];

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0b192b" }}>
        <svg width="120" height="120" viewBox="0 0 40 40">
          {NODES.map((n, i) => (
            <line key={i} x1={HUB.x} y1={HUB.y} x2={n.x} y2={n.y} stroke="rgba(255,255,255,0.5)" strokeWidth="1.6" />
          ))}
          {NODES.map((n, i) => (
            <circle key={`n${i}`} cx={n.x} cy={n.y} r="2.6" fill="#ffffff" />
          ))}
          <circle cx={HUB.x} cy={HUB.y} r="4" fill="#38beb6" />
        </svg>
      </div>
    ),
    size,
  );
}
