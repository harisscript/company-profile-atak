import { getContentBySlug, getContentSlugs } from "@/lib/content";
import { CONTENT_CATEGORY_LABEL } from "@/lib/labels";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Artikel ATTACK";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getContentSlugs("artikel")).map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = await getContentBySlug("artikel", (await params).slug);
  return renderOgImage({
    eyebrow: c ? CONTENT_CATEGORY_LABEL[c.category] : undefined,
    title: c?.title ?? "Artikel ATTACK",
  });
}
