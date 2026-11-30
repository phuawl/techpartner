import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Logo concept (initial design, not a cleared trademark).
 *
 * A Singapore hub — the teal node — connected to five further nodes for the
 * region's other priority markets, laid out as an expanding fan that reads as
 * reach, connectivity and growth outward from a central base.
 */
const HUB = { x: 9, y: 31 };
const NODES = [
  { x: 9, y: 9 },
  { x: 15.1, y: 16.2 },
  { x: 24.6, y: 15.4 },
  { x: 23.8, y: 24.9 },
  { x: 31, y: 31 },
];

export function LogoMark({ dark = true, className }: { dark?: boolean; className?: string }) {
  const line = dark ? "rgb(255 255 255 / 0.42)" : "rgb(21 43 66 / 0.38)";
  const node = dark ? "#ffffff" : "#0b192b";
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" className={cn("shrink-0", className)}>
      <g stroke={line} strokeWidth="1.5" strokeLinecap="round" fill="none">
        {NODES.map((n, i) => (
          <line key={i} x1={HUB.x} y1={HUB.y} x2={n.x} y2={n.y} />
        ))}
        <polyline points={NODES.map((n) => `${n.x},${n.y}`).join(" ")} strokeDasharray="0.1 3.2" strokeWidth="1.6" />
      </g>
      {NODES.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r="2.5" fill={node} />
      ))}
      <circle cx={HUB.x} cy={HUB.y} r="5.6" fill="#38beb6" opacity="0.22" />
      <circle cx={HUB.x} cy={HUB.y} r="3.6" fill="#38beb6" />
    </svg>
  );
}

const [brandFirst, ...brandRestWords] = siteConfig.name.split(" ");
const brandRest = brandRestWords.join(" ");

export function Logo({ dark = true, className }: { dark?: boolean; className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark dark={dark} className="size-8" />
      <span
        className={cn(
          "text-[0.94rem] leading-none tracking-[-0.01em] whitespace-nowrap",
          dark ? "text-white" : "text-midnight",
        )}
      >
        <span className="font-extrabold tracking-[0.02em]">{brandFirst}</span>{" "}
        <span className={cn("font-medium", dark ? "text-white/85" : "text-ink")}>{brandRest}</span>
      </span>
    </span>
  );
}
