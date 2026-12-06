import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentDetail } from "@/components/features/konten/content-detail";
import { getContentBySlug, getContentSlugs } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { slugParams } from "@/lib/static-params";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return slugParams(await getContentSlugs("siaran_pers"));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getContentBySlug("siaran_pers", (await params).slug);
  if (!c) return {};
  return buildMetadata({
    ownOgImage: true,
    title: c.title,
    description: c.abstract,
    path: `/media/siaran-pers/${c.slug}`,
    type: "article",
  });
}

export default async function SiaranPersPage({ params }: Props) {
  const c = await getContentBySlug("siaran_pers", (await params).slug);
  if (!c) notFound();
  return (
    <ContentDetail
      content={c}
      crumbs={[
        { label: "Media & Publikasi", href: "/media" },
        { label: c.title, href: `/media/siaran-pers/${c.slug}` },
      ]}
    />
  );
}
