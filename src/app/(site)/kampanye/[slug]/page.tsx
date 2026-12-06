import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckSquare, Download, ExternalLink } from "lucide-react";
import { ContentCard } from "@/components/features/konten/content-card";
import { campaignStatus } from "@/components/features/kampanye/campaign-card";
import { CtaButton } from "@/components/features/program/external-form-button";
import { CopyButton } from "@/components/shared/copy-button";
import { PageHeader } from "@/components/shared/page-header";
import { Eyebrow, Section } from "@/components/shared/section";
import { getCampaignBySlug, getCampaignSlugs, getContentByIds } from "@/lib/content";
import { formatDate, formatFileSize } from "@/lib/format";
import { CAMPAIGN_ASSET_LABEL } from "@/lib/labels";
import { todayISO } from "@/lib/events";
import { buildMetadata } from "@/lib/seo";
import { downloadAttrs } from "@/lib/analytics";
import { asset } from "@/lib/site";
import { slugParams } from "@/lib/static-params";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return slugParams(await getCampaignSlugs());
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getCampaignBySlug((await params).slug);
  if (!c) return {};
  return buildMetadata({
    ownOgImage: true,
    title: c.seo?.metaTitle ?? c.title,
    description: c.seo?.metaDescription ?? c.summary,
    path: `/kampanye/${c.slug}`,
  });
}

/** docs/planning/03-sitemap-spesifikasi-halaman.md §8 */
export default async function KampanyeDetailPage({ params }: Props) {
  const c = await getCampaignBySlug((await params).slug);
  if (!c) notFound();
  const related = await getContentByIds(c.relatedContentIds ?? []);
  const today = todayISO();

  return (
    <>
      <PageHeader
        eyebrow={`Kampanye · ${campaignStatus(c, today)}`}
        title={c.headline}
        description={c.summary}
        crumbs={[
          { label: "Kampanye", href: "/kampanye" },
          { label: c.title, href: `/kampanye/${c.slug}` },
        ]}
      >
        <p className="mt-4 text-sm text-neutral-300">
          Periode: {formatDate(c.periodStart)}
          {c.periodEnd && ` – ${formatDate(c.periodEnd)}`}
        </p>
        <div className="mt-6">
          <CtaButton label={c.cta.label} formId={c.cta.formId} href={c.cta.href} tone="navy" />
        </div>
      </PageHeader>

      <Section tone="light">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow tone="red">Pesan kunci</Eyebrow>
            <ul className="mt-4 space-y-3">
              {c.keyMessages.map((m) => (
                <li key={m} className="border-l-4 border-red pl-4 text-lg font-semibold text-navy">
                  {m}
                </li>
              ))}
            </ul>
          </div>
          {c.actions.length > 0 && (
            <div className="rounded-lg bg-navy p-6 text-white">
              <p className="text-eyebrow font-semibold text-gold uppercase">
                {c.actions.length} hal yang bisa kita lakukan
              </p>
              <ol className="mt-4 space-y-3">
                {c.actions.map((a) => (
                  <li key={a} className="flex gap-3">
                    <CheckSquare aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-red" />
                    {a}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </Section>

      {c.assets.length > 0 && (
        <Section tone="muted" aria-labelledby="materi">
          <h2 id="materi" className="mb-6 text-2xl font-extrabold">
            Unduh materi kampanye
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.assets.map((a) => (
              <li
                key={a.file.url}
                className="overflow-hidden rounded-lg border border-neutral-200 bg-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- pratinjau lokal */}
                <img
                  src={asset(a.preview.src)}
                  alt={a.preview.alt}
                  width={a.preview.width}
                  height={a.preview.height}
                  loading="lazy"
                  className="w-full"
                />
                <div className="p-4">
                  <p className="text-xs font-semibold text-red uppercase">
                    {CAMPAIGN_ASSET_LABEL[a.format]}
                  </p>
                  <p className="font-semibold">{a.label}</p>
                  <a
                    href={asset(a.file.url)}
                    download
                    {...downloadAttrs(a.file.url, "kampanye")}
                    className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-red"
                  >
                    <Download aria-hidden="true" className="size-4" />{" "}
                    {formatFileSize(a.file.sizeBytes)}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section tone="light">
        <div className="flex flex-wrap items-center gap-4">
          <p className="font-bold">Sebarkan dengan tagar:</p>
          <p className="font-semibold text-red">{c.hashtags.join(" ")}</p>
          <CopyButton text={c.hashtags.join(" ")} label="Salin tagar" />
        </div>
        {c.socialLinks?.length ? (
          <ul className="mt-6 flex flex-wrap gap-4">
            {c.socialLinks.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-red"
                >
                  {s.handle} <ExternalLink aria-hidden="true" className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </Section>

      {related.length > 0 && (
        <Section tone="muted" aria-labelledby="terkait">
          <h2 id="terkait" className="mb-6 text-2xl font-extrabold">
            Bacaan terkait
          </h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {related.slice(0, 3).map((r) => (
              <li key={r.id}>
                <ContentCard doc={{ ...r, hasFile: Boolean(r.file) }} />
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
