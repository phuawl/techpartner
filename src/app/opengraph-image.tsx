import { renderOgImage, ogSize } from "@/lib/og-image";

export const alt = "ASEAN Technology Partners — your outsourced ASEAN revenue organisation for enterprise technology";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Enterprise technology · Southeast Asia",
    title: "Your technology. Southeast Asia. New growth.",
  });
}
