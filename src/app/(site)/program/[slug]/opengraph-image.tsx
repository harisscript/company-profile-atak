import { getProgramBySlug, getPrograms } from "@/lib/content";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { programSlug } from "@/lib/schemas";

export const alt = "Program ATTACK";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPrograms()).map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const parsed = programSlug.safeParse((await params).slug);
  const p = parsed.success ? await getProgramBySlug(parsed.data) : undefined;
  return renderOgImage({
    eyebrow: p ? `Program ${p.number}` : "Program",
    title: p?.title ?? "Program ATTACK",
  });
}
