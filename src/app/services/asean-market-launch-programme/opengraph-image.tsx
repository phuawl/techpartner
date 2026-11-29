import { launchProgramme } from "@/content/launch-programme";
import { ogSize, renderOgImage } from "@/lib/og-image";

export const alt = `${launchProgramme.name} — ASEAN Technology Partners`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: launchProgramme.name, title: launchProgramme.headline });
}
