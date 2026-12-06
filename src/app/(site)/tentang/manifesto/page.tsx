import type { Metadata } from "next";
import { EmptyState } from "@/components/shared/empty-state";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHeader } from "@/components/shared/page-header";
import { ProfileVideo } from "@/components/shared/profile-video";
import { Eyebrow, Section } from "@/components/shared/section";
import { getMediaKit, getOrganization } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { videoJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  ownOgImage: true,
  title: "Manifesto",
  description:
    "Manifesto ATTACK: ajakan untuk menaikkan standar integritas publik dan menilai pemimpin dari akuntabilitas, rekam jejak, komitmen, dan keberpihakan pada rakyat.",
  path: "/tentang/manifesto",
});

/**
 * docs/planning/03-sitemap-spesifikasi-halaman.md §3.2
 * Manifesto final belum diterima (dokumen 06 §4.1) → tampilkan rumusan penutup resmi dari
 * Standar Materi Komunikasi + empty state untuk manifesto lengkap & video profil.
 */
export default async function ManifestoPage() {
  const [org, mediaKit] = await Promise.all([getOrganization(), getMediaKit()]);
  const m = org.manifesto;
  // Video profil: versi manifesto bila ada, jika tidak pakai video profil di media kit
  const video = m?.video ?? mediaKit.profileVideo;
  const videoTitle = "Video profil ATTACK";
  const paragraphs = m
    ? m.body
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
    : // Rumusan penutup: pecah per kalimat ajakan agar mudah dibaca
      org.brandCore.closingStatement.split(/(?<=\.)\s+(?=Ajakan|Karena)/);

  return (
    <>
      <PageHeader
        eyebrow="Manifesto"
        title={m?.title ?? "Integritas bukan jargon"}
        description={org.brandCore.coreMessage}
        crumbs={[
          { label: "Tentang", href: "/tentang" },
          { label: "Manifesto", href: "/tentang/manifesto" },
        ]}
      />
      <Section tone="light">
        <article className="mx-auto max-w-[68ch] space-y-6 text-lg leading-[1.8] text-neutral-800 md:text-xl">
          {!m && <Eyebrow tone="red">Rumusan sikap ATTACK</Eyebrow>}
          {paragraphs.map((p) => (
            <p
              key={p}
              className="first-of-type:font-heading first-of-type:text-2xl first-of-type:font-extrabold first-of-type:text-navy md:first-of-type:text-3xl"
            >
              {p}
            </p>
          ))}
          {m && <p className="text-sm text-neutral-500">Diterbitkan {formatDate(m.publishedAt)}</p>}
        </article>
        {video && (
          <ProfileVideo video={video} title={videoTitle} className="mx-auto mt-12 max-w-4xl" />
        )}
        {(!m || !video) && (
          <EmptyState
            className="mx-auto mt-12 max-w-[68ch]"
            title={
              !m
                ? `Manifesto lengkap${video ? "" : " & video profil"} sedang difinalisasi`
                : "Video profil sedang difinalisasi"
            }
            description={
              !m
                ? `Naskah manifesto pendiri, daftar penanda tangan${video ? "" : ", dan video profil ATTACK"} akan diterbitkan di halaman ini.`
                : "Video profil ATTACK akan diterbitkan di halaman ini."
            }
          />
        )}
      </Section>
      {video && (
        <JsonLd
          data={videoJsonLd(video, {
            name: videoTitle,
            description: org.brandCore.positioningStatement,
          })}
        />
      )}
    </>
  );
}
