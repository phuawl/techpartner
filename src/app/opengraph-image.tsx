import { renderOgImage, ogSize } from "@/lib/og-image";

export const alt = "ASEAN Technology Partners — build your ASEAN revenue engine before building your ASEAN office";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Enterprise technology · Southeast Asia",
    title: "Build your ASEAN revenue engine. Before building your ASEAN office.",
  });
}
