import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";
import { CopyButton, ShareButton } from "@/components/shared/copy-button";
import { JsonLd } from "@/components/shared/json-ld";
import { extractToc, Markdown } from "@/components/shared/markdown";
import { PageHeader, type Crumb } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { SourceNote } from "@/components/shared/source-note";
import { getContentByIds, getPeopleByIds } from "@/lib/content";
import { formatDate, formatFileSize } from "@/lib/format";
import { CONTENT_CATEGORY_LABEL, CONTENT_THEME_LABEL } from "@/lib/labels";
import { SITE_URL } from "@/lib/site";
import type { Content } from "@/types";
import { ContentCard } from "./content-card";
import { downloadAttrs } from "@/lib/analytics";
import { asset } from "@/lib/site";

const LICENSE_LABEL = {
  "CC-BY-4.0": "CC BY 4.0",
  "CC-BY-NC-4.0": "CC BY-NC 4.0",
  "all-rights-reserved": "Hak cipta dilindungi",
} as const;

/**
 * Layout detail konten bersama untuk /artikel, /data-insight, /media/siaran-pers — dokumen 03 §5–6, §9.
 */
export async function ContentDetail({ content: c, crumbs }: { content: Content; crumbs: Crumb[] }) {
  const [authors, related] = await Promise.all([
    getPeopleByIds(c.authorIds),
    getContentByIds(c.relatedContentIds ?? []),
  ]);
  const authorNames = [...authors.map((a) => a.fullName), ...(c.externalAuthors ?? [])];
  const toc = c.body ? extractToc(c.body) : [];
  const url = `${SITE_URL}${crumbs.at(-1)!.href}`;
  const isReport = c.section === "data_insight";

  return (
    <>
      <PageHeader
        eyebrow={CONTENT_CATEGORY_LABEL[c.category]}
        title={c.title}
        description={c.subtitle}
        crumbs={crumbs}
      >
        <p className="mt-5 text-sm text-neutral-300">
          {authorNames.length > 0 && <>{authorNames.join(", ")} · </>}
          <time dateTime={c.publishedAt}>{formatDate(c.publishedAt)}</time>
          {c.readingTime && <> · {c.readingTime} menit baca</>}
        </p>
      </PageHeader>

      <Section tone="light">
        <div className="grid gap-10 lg:grid-cols-[1fr_16rem]">
          <article className="max-w-[68ch] min-w-0">
            {c.sponsoredBy && (
              <p className="mb-6 rounded-md bg-neutral-50 px-4 py-2 text-sm">
                Konten kolaborasi dengan <strong>{c.sponsoredBy}</strong>.
              </p>
            )}
            <p className="rounded-lg border-l-4 border-gold bg-neutral-50 p-5 text-lg font-semibold text-navy">
              {c.abstract}
            </p>

            {c.keyFindings?.length ? (
              <section aria-labelledby="temuan" className="mt-10">
                <h2 id="temuan" className="text-xl font-extrabold">
                  Temuan kunci
                </h2>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                  {c.keyFindings.map((k) => (
                    <li key={k.label} className="rounded-lg bg-navy p-5 text-white">
                      <p className="text-3xl font-extrabold text-gold">{k.value}</p>
                      <p className="mt-1 text-sm">{k.label}</p>
                      <SourceNote source={k.source} className="mt-3 text-neutral-300" />
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {c.body && <Markdown className="mt-6">{c.body}</Markdown>}

            {c.externalUrl && (
              <a
                href={c.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-red hover:underline"
              >
                Buka di platform <ExternalLink aria-hidden="true" className="size-4" />
              </a>
            )}

            {c.sources.length > 0 && (
              <section aria-labelledby="sumber" className="mt-12 border-t border-neutral-200 pt-6">
                <h2 id="sumber" className="text-lg font-extrabold">
                  Sumber & rujukan
                </h2>
                <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-neutral-800">
                  {c.sources.map((s) => (
                    <li key={s.label}>
                      {s.url ? (
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline"
                        >
                          {s.label}
                        </a>
                      ) : (
                        s.label
                      )}{" "}
                      <span className="text-neutral-500">(data per {formatDate(s.asOf)})</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {(c.license || c.citation) && (
              <section className="mt-8 space-y-3 text-sm">
                {c.license && <p>Lisensi: {LICENSE_LABEL[c.license]}</p>}
                {c.citation && (
                  <div className="flex flex-wrap items-center gap-3 rounded-md bg-neutral-50 p-3">
                    <p className="flex-1 font-mono text-xs">{c.citation}</p>
                    <CopyButton text={c.citation} label="Salin sitasi" />
                  </div>
                )}
              </section>
            )}
          </article>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="flex flex-wrap gap-2">
              {c.file && (
                <a
                  href={asset(c.file.url)}
                  download
                  {...downloadAttrs(c.file.url, c.section)}
                  className="inline-flex h-10 items-center gap-2 rounded-md bg-red px-3 text-sm font-semibold text-white hover:bg-red-700"
                >
                  <Download aria-hidden="true" className="size-4" />
                  PDF · {formatFileSize(c.file.sizeBytes)}
                </a>
              )}
              {c.dataset && (
                <a
                  href={asset(c.dataset.url)}
                  download
                  {...downloadAttrs(c.dataset.url, "dataset")}
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-neutral-200 px-3 text-sm font-semibold"
                >
                  <Download aria-hidden="true" className="size-4" /> Data (CSV)
                </a>
              )}
              <ShareButton title={c.title} />
            </div>
            {toc.length > 1 && (
              <nav aria-label="Daftar isi" className="text-sm">
                <p className="mb-2 font-bold uppercase">Daftar isi</p>
                <ol className="space-y-1.5 border-l-2 border-neutral-200 pl-3">
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="text-neutral-800 hover:text-red">
                        {t.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            {c.themes.length > 0 && (
              <div>
                <p className="mb-2 text-sm font-bold uppercase">Tema</p>
                <ul className="flex flex-wrap gap-2">
                  {c.themes.map((t) => (
                    <li key={t} className="rounded-full bg-neutral-50 px-3 py-1 text-xs">
                      {CONTENT_THEME_LABEL[t]}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="muted" aria-labelledby="terkait">
          <h2 id="terkait" className="mb-6 text-2xl font-extrabold">
            Konten terkait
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

      <Section tone="light" className="py-10! md:py-12!">
        <p className="text-sm text-neutral-500">
          Konten ATTACK membahas perilaku, sistem, dan budaya korupsi — bukan menyerang individu
          atau kelompok.{" "}
          <Link href="/transparansi" className="font-semibold text-red hover:underline">
            Lihat komitmen non-partisan kami
          </Link>
          .
        </p>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": isReport ? "Report" : c.section === "siaran_pers" ? "NewsArticle" : "Article",
          headline: c.title,
          description: c.abstract,
          datePublished: c.publishedAt,
          dateModified: c.updatedAt,
          inLanguage: c.language,
          url,
          author: authorNames.length
            ? authorNames.map((name) => ({ "@type": "Person", name }))
            : { "@type": "NGO", name: "ATTACK" },
          publisher: { "@type": "NGO", name: "ATTACK", url: SITE_URL },
        }}
      />
    </>
  );
}
