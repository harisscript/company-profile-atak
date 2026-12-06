import type { Metadata } from "next";
import Link from "next/link";
import { Download, ExternalLink, FileCheck2 } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { getLegalDocuments } from "@/lib/content";
import { formatDate, formatFileSize } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";
import type { LegalDocument } from "@/types";
import { downloadAttrs } from "@/lib/analytics";
import { asset } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Legalitas",
  description: "Dokumen legal Perkumpulan Aksi Talenta Anti Korupsi (ATTACK), termasuk NIB.",
  path: "/tentang/legalitas",
});

const TYPE_LABEL: Record<LegalDocument["type"], string> = {
  akta_pendirian: "Akta Pendirian",
  akta_perubahan: "Akta Perubahan",
  sk_kemenkumham: "SK Kemenkumham",
  nib: "NIB",
  sertifikat_standar: "Sertifikat Standar",
  npwp: "NPWP",
  skt: "SKT",
  lainnya: "Lainnya",
};

function DocAction({ doc }: { doc: LegalDocument }) {
  return (
    <div className="flex flex-wrap gap-3 text-sm">
      {doc.disclosure !== "metadata_only" && doc.file ? (
        <a
          href={asset(doc.file.url)}
          download
          {...downloadAttrs(doc.file.url, "legalitas")}
          className="inline-flex items-center gap-1 font-semibold text-red hover:underline"
        >
          <Download aria-hidden="true" className="size-4" />
          Unduh PDF ({formatFileSize(doc.file.sizeBytes)})
          {doc.disclosure === "redacted" && " · versi disamarkan"}
        </a>
      ) : (
        <Link href="/kontak" className="font-semibold text-red hover:underline">
          Tersedia atas permintaan
        </Link>
      )}
      {doc.verifyUrl && (
        <a
          href={doc.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-navy hover:underline"
        >
          Verifikasi <ExternalLink aria-hidden="true" className="size-4" />
        </a>
      )}
    </div>
  );
}

/** docs/planning/03-sitemap-spesifikasi-halaman.md §3.4 */
export default async function LegalitasPage() {
  const docs = await getLegalDocuments();
  const highlight = docs.filter((d) => d.type === "nib" || d.type === "sk_kemenkumham");
  const hasSk = docs.some((d) => d.type === "sk_kemenkumham");

  return (
    <>
      <PageHeader
        eyebrow="Tentang"
        title="Legalitas"
        description="Perkumpulan Aksi Talenta Anti Korupsi — dokumen badan hukum dan perizinan."
        crumbs={[
          { label: "Tentang", href: "/tentang" },
          { label: "Legalitas", href: "/tentang/legalitas" },
        ]}
      />
      <Section tone="light">
        <div className="grid gap-5 md:grid-cols-2">
          {highlight.map((d) => (
            <article
              key={d.id}
              className="rounded-lg border border-l-4 border-neutral-200 border-l-red p-6"
            >
              <div className="flex items-center gap-3">
                <FileCheck2 aria-hidden="true" className="size-6 text-red" />
                <h2 className="font-extrabold uppercase">{d.title}</h2>
              </div>
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                <dt className="text-neutral-500">Nomor</dt>
                <dd className="font-mono font-medium">{d.documentNumber}</dd>
                <dt className="text-neutral-500">Terbit</dt>
                <dd>{formatDate(d.issuedDate)}</dd>
                <dt className="text-neutral-500">Penerbit</dt>
                <dd>{d.issuer}</dd>
                {d.description && (
                  <>
                    <dt className="text-neutral-500">Keterangan</dt>
                    <dd>{d.description}</dd>
                  </>
                )}
              </dl>
              <div className="mt-4">
                <DocAction doc={d} />
              </div>
            </article>
          ))}
          {!hasSk && (
            <EmptyState
              title="SK Kemenkumham"
              description="Informasi pengesahan badan hukum (nomor AHU) dan akta pendirian akan ditampilkan setelah dokumen dikonfirmasi."
            />
          )}
        </div>

        <h2 className="mt-14 mb-4 text-xl font-extrabold uppercase">Daftar dokumen</h2>
        <div className="overflow-x-auto rounded-lg border border-neutral-200">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-neutral-50 text-xs text-neutral-500 uppercase">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Jenis
                </th>
                <th scope="col" className="px-4 py-3">
                  Nomor
                </th>
                <th scope="col" className="px-4 py-3">
                  Tanggal
                </th>
                <th scope="col" className="px-4 py-3">
                  Penerbit
                </th>
                <th scope="col" className="px-4 py-3">
                  Dokumen
                </th>
              </tr>
            </thead>
            <tbody>
              {docs.map((d) => (
                <tr key={d.id} className="border-t border-neutral-200">
                  <td className="px-4 py-3 font-semibold">{TYPE_LABEL[d.type]}</td>
                  <td className="px-4 py-3 font-mono">{d.documentNumber}</td>
                  <td className="px-4 py-3">{formatDate(d.issuedDate)}</td>
                  <td className="px-4 py-3">
                    {d.notary ? `${d.notary.name}, ${d.notary.domicile}` : d.issuer}
                  </td>
                  <td className="px-4 py-3">
                    <DocAction doc={d} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
