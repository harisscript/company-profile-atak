import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Cek Integritas Pemimpin — ATTACK";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = "force-static";

export default function Image() {
  return renderOgImage({ eyebrow: "KALEIDOSKOP", title: "Cek Integritas Pemimpin" });
}
