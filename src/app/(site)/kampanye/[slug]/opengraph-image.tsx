import { getCampaignBySlug, getCampaignSlugs } from "@/lib/content";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { slugParams } from "@/lib/static-params";

export const alt = "Kampanye publik ATTACK";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  return slugParams(await getCampaignSlugs());
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = await getCampaignBySlug((await params).slug);
  return renderOgImage({ eyebrow: "Kampanye Publik", title: c?.title ?? "Kampanye ATTACK" });
}
