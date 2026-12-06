import type { Metadata } from "next";
import { ContentListing } from "@/components/features/konten/content-listing";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { getContentList } from "@/lib/content";
import { ARTICLE_CATEGORIES, contentTheme } from "@/lib/schemas";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Artikel",
  description:
    "Edukasi, opini, explainer, panduan praktis, dan profil tokoh berintegritas dari ATTACK.",
  path: "/artikel",
});

/** docs/planning/03-sitemap-spesifikasi-halaman.md §5 */
export default async function ArtikelPage() {
  const docs = await getContentList("artikel");
  return (
    <>
      <PageHeader
        eyebrow="Edukasi publik"
        title="Artikel"
        description="Membuat isu integritas mudah dipahami — dari edukasi dasar hingga panduan praktis sehari-hari."
        crumbs={[{ label: "Artikel", href: "/artikel" }]}
      />
      <Section tone="light">
        <ContentListing
          docs={docs}
          categories={ARTICLE_CATEGORIES}
          themes={contentTheme.options}
          emptyTitle="Artikel pertama segera terbit"
          emptyDescription="Edukasi integritas, explainer, dan panduan praktis akan dipublikasikan di sini."
        />
      </Section>
    </>
  );
}
