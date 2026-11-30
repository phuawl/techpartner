import { getService } from "@/content/services";
import { ogSize, renderOgImage } from "@/lib/og-image";

const service = getService("asia-pacific-channel-development")!;

export const alt = `${service.name} — Asia Technology Partners`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: service.name, title: service.headline });
}
