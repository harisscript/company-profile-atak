import { getEventBySlug, getEventSlugs } from "@/lib/content";
import { EVENT_TYPE_LABEL } from "@/lib/labels";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { slugParams } from "@/lib/static-params";

export const alt = "Kegiatan ATTACK";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  return slugParams(await getEventSlugs());
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const e = await getEventBySlug((await params).slug);
  return renderOgImage({
    eyebrow: e ? `Kegiatan · ${EVENT_TYPE_LABEL[e.type]}` : "Kegiatan",
    title: e?.title ?? "Kegiatan ATTACK",
  });
}
