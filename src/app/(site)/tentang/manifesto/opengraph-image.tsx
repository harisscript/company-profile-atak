import { getOrganization } from "@/lib/content";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Manifesto ATTACK";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = "force-static";

export default async function Image() {
  const org = await getOrganization();
  return renderOgImage({
    eyebrow: "Manifesto",
    title: org.manifesto?.title ?? "Integritas bukan jargon",
  });
}
