import { renderOgImage, ogSize } from "@/lib/og-image";

export const alt = "Asia Technology Partners — build your Asia-Pacific revenue engine before building your regional office";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Enterprise technology · Asia-Pacific",
    title: "Build your Asia-Pacific revenue engine. Before building your regional office.",
  });
}
