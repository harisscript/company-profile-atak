import type { Metadata } from "next";
import { Download } from "lucide-react";
import { ContentCard } from "@/components/features/konten/content-card";
import { CtaButton } from "@/components/features/program/external-form-button";
import { CopyButton } from "@/components/shared/copy-button";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { ProfileVideo } from "@/components/shared/profile-video";
import { Eyebrow, Section } from "@/components/shared/section";
import { getContentList, getFaq, getMediaKit, getPeopleByIds } from "@/lib/content";
import { formatFileSize } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { downloadAttrs } from "@/lib/analytics";
import { asset } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Media & Publikasi",
  description: "Siaran pers, boilerplate, media kit, panduan logo, dan kontak media ATTACK.",
  path: "/media",
});

/** docs/planning/03-sitemap-spesifikasi-halaman.md §9 */
export default async function MediaPage() {
  const [kit, releases, faqs] = await Promise.all([
    getMediaKit(),
    getContentList("siaran_pers"),
    getFaq("media"),
  ]);
  const spokespersons = await getPeopleByIds(kit.spokespersonIds);
  const docs = [
    { label: "Fact sheet", file: kit.factSheet },
    { label: "One pager", file: kit.onePager },
    { label: "Company profile", file: kit.companyProfile },
  ].filter((d) => d.file);

  return (
    <>
      <PageHeader
        eyebrow="Press kit"
        title="Media & Publikasi"
        description="Narasi, data, dan materi resmi untuk liputan integritas kepemimpinan."
        crumbs={[
          { label: "Tentang", href: "/tentang" },
          { label: "Media & Publikasi", href: "/media" },
        ]}
      />

      <Section tone="light" aria-labelledby="boilerplate">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start">
          <div>
            <Eyebrow tone="red">Boilerplate</Eyebrow>
            <h2 id="boilerplate" className="mt-3 text-2xl font-extrabold">
              Tentang ATTACK
            </h2>
            <p className="mt-4 max-w-[68ch] text-lg text-neutral-800">{kit.boilerplate}</p>
          </div>
          <CopyButton text={kit.boilerplate} label="Salin boilerplate" />
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="siaran-pers">
        <h2 id="siaran-pers" className="mb-6 text-2xl font-extrabold">
          Siaran pers
        </h2>
        {releases.length ? (
          <ul className="grid gap-5 md:grid-cols-3">
            {releases.slice(0, 6).map((r) => (
              <li key={r.id}>
                <ContentCard doc={r} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            title="Belum ada siaran pers"
            description="Siaran pers peluncuran ATTACK akan dipublikasikan di sini."
          />
        )}
      </Section>

      <Section tone="navy" aria-labelledby="identitas">
        <Eyebrow>Identitas visual</Eyebrow>
        <h2 id="identitas" className="mt-3 mb-8 text-2xl font-extrabold">
          Logo & warna resmi
        </h2>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 font-semibold">Aturan penggunaan logo</p>
            <ul className="space-y-2 text-sm text-neutral-300">
              {kit.logoRulesSummary.map((r) => (
                <li key={r} className="flex gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-gold"
                  />
                  {r}
                </li>
              ))}
            </ul>
            {kit.logos.length === 0 && (
              <EmptyState
                tone="navy"
                className="mt-6"
                title="File logo resmi segera tersedia"
                description="Untuk kebutuhan mendesak, hubungi tim media kami."
              />
            )}
          </div>
          <ul className="grid grid-cols-2 gap-4">
            {kit.colorPalette.map((c) => (
              <li key={c.hex} className="overflow-hidden rounded-lg border border-white/10">
                <div
                  className="h-20 ring-1 ring-white/20 ring-inset"
                  style={{ backgroundColor: c.hex }}
                />
                <div className="space-y-0.5 bg-navy-800 p-3 text-sm">
                  <p className="font-bold">{c.name}</p>
                  <p className="font-mono text-xs text-gold">{c.hex}</p>
                  <p className="text-xs text-neutral-300">
                    {c.meaning} · {c.ratio}%
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {kit.logos.length > 0 && (
        <Section tone="muted" aria-labelledby="unduh-logo">
          <h2 id="unduh-logo" className="mb-2 text-2xl font-extrabold">
            Unduh logo resmi
          </h2>
          <p className="mb-8 text-neutral-800">
            PNG transparan resolusi tinggi. Pilih versi sesuai warna latar.
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {kit.logos.map((l) => {
              const onDark = l.variant === "white" || l.variant === "mono-white";
              return (
                <li
                  key={l.png.url}
                  className="overflow-hidden rounded-lg border border-neutral-200 bg-white"
                >
                  <div
                    className={cn(
                      "flex h-32 items-center justify-center p-6",
                      onDark ? "bg-navy" : "bg-white",
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- pratinjau logo resmi */}
                    <img
                      src={asset(l.preview.src)}
                      alt={l.preview.alt}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="border-t border-neutral-200 p-4">
                    <p className="text-sm font-semibold">{l.label}</p>
                    <a
                      href={asset(l.png.url)}
                      download={l.png.fileName}
                      {...downloadAttrs(l.png.url, "logo")}
                      className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-red hover:underline"
                    >
                      <Download aria-hidden="true" className="size-4" />
                      PNG · {formatFileSize(l.png.sizeBytes)}
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </Section>
      )}

      {kit.profileVideo && (
        <Section tone="light" aria-labelledby="video-profil">
          <h2 id="video-profil" className="mb-6 text-2xl font-extrabold">
            Video profil
          </h2>
          <ProfileVideo
            video={kit.profileVideo}
            title="Video profil ATTACK"
            className="max-w-4xl"
          />
          <a
            href={asset(kit.profileVideo.src)}
            download
            {...downloadAttrs(kit.profileVideo.src, "video")}
            className="mt-4 inline-flex items-center gap-2 font-semibold text-red hover:underline"
          >
            <Download aria-hidden="true" className="size-4" />
            Unduh video profil
          </a>
        </Section>
      )}

      <Section tone="light" aria-labelledby="unduhan">
        <h2 id="unduhan" className="mb-6 text-2xl font-extrabold">
          Dokumen & narasumber
        </h2>
        <div className="grid gap-8 lg:grid-cols-2">
          {docs.length ? (
            <ul className="space-y-3">
              {docs.map((d) => (
                <li key={d.label}>
                  <a
                    href={asset(d.file!.url)}
                    download
                    {...downloadAttrs(d.file!.url, "media-kit")}
                    className="inline-flex items-center gap-2 font-semibold text-red hover:underline"
                  >
                    <Download aria-hidden="true" className="size-4" />
                    {d.label} ({formatFileSize(d.file!.sizeBytes)})
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="Fact sheet & company profile menyusul" />
          )}
          {spokespersons.length ? (
            <ul className="space-y-3">
              {spokespersons.map((p) => (
                <li key={p.id}>
                  <p className="font-bold">{p.fullName}</p>
                  <p className="text-sm text-neutral-500">{p.spokesperson?.topics.join(", ")}</p>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="Daftar narasumber menyusul" />
          )}
        </div>
        {faqs.length > 0 && (
          <div className="mt-10 space-y-4">
            <h3 className="text-xl font-extrabold">Media Q&A</h3>
            {faqs.map((f) => (
              <details key={f.id} className="rounded-lg border border-neutral-200 p-4">
                <summary className="cursor-pointer font-semibold">{f.question}</summary>
                <p className="mt-2 text-neutral-800">{f.answer}</p>
              </details>
            ))}
          </div>
        )}
        <div className="mt-10">
          <CtaButton label="Permintaan Wawancara" formId="media-inquiry" />
        </div>
      </Section>
    </>
  );
}
