import { renderOgImage, ogSize } from "@/lib/og-image";

export const alt = "Asia Technology Partners — from complex technology to enterprise adoption across Asia-Pacific";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Specialist enterprise technology commercialisation",
    title: "From complex technology to enterprise adoption across Asia-Pacific.",
  });
}
