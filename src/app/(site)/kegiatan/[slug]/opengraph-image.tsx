import { getEventBySlug, getEventSlugs } from "@/lib/content";
import { EVENT_TYPE_LABEL } from "@/lib/labels";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Kegiatan ATTACK";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getEventSlugs()).map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const e = await getEventBySlug((await params).slug);
  return renderOgImage({
    eyebrow: e ? `Kegiatan · ${EVENT_TYPE_LABEL[e.type]}` : "Kegiatan",
    title: e?.title ?? "Kegiatan ATTACK",
  });
}
