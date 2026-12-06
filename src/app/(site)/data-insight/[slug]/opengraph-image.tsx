import { getContentBySlug, getContentSlugs } from "@/lib/content";
import { CONTENT_CATEGORY_LABEL } from "@/lib/labels";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Data & Insight ATTACK";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getContentSlugs("data_insight")).map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = await getContentBySlug("data_insight", (await params).slug);
  return renderOgImage({
    eyebrow: c ? CONTENT_CATEGORY_LABEL[c.category] : undefined,
    title: c?.title ?? "Data & Insight ATTACK",
  });
}
