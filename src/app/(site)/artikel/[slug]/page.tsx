import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentDetail } from "@/components/features/konten/content-detail";
import { getContentBySlug, getContentSlugs } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { slugParams } from "@/lib/static-params";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return slugParams(await getContentSlugs("artikel"));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getContentBySlug("artikel", (await params).slug);
  if (!c) return {};
  return buildMetadata({
    ownOgImage: true,
    title: c.seo?.metaTitle ?? c.title,
    description: c.seo?.metaDescription ?? c.abstract,
    path: `/artikel/${c.slug}`,
    type: "article",
    noIndex: c.seo?.noIndex,
  });
}

export default async function ArtikelDetailPage({ params }: Props) {
  const c = await getContentBySlug("artikel", (await params).slug);
  if (!c) notFound();
  return (
    <ContentDetail
      content={c}
      crumbs={[
        { label: "Artikel", href: "/artikel" },
        { label: c.title, href: `/artikel/${c.slug}` },
      ]}
    />
  );
}
