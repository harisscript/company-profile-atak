import type { Metadata } from "next";
import Link from "next/link";
import { CircleCheck, CircleDashed, Clock, Download } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Eyebrow, Section } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { getFinancialReports, getGovernance, getOrganization } from "@/lib/content";
import { formatDate, formatIDR } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import type { GovernanceCommitment } from "@/types";
import { downloadAttrs } from "@/lib/analytics";
import { asset } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Transparansi",
  description:
    "Bukti tata kelola ATTACK: komitmen transparansi, kebijakan non-partisan & independensi, serta laporan keuangan.",
  path: "/transparansi",
});

const STATUS: Record<
  GovernanceCommitment["status"],
  { label: string; Icon: typeof CircleCheck; cls: string }
> = {
  done: { label: "Selesai", Icon: CircleCheck, cls: "text-success" },
  in_progress: { label: "Berjalan", Icon: Clock, cls: "text-warning" },
  planned: { label: "Direncanakan", Icon: CircleDashed, cls: "text-info" },
};

/** docs/planning/03-sitemap-spesifikasi-halaman.md §3.5 — governance proof untuk lembaga baru */
export default async function TransparansiPage() {
  const [{ policies, commitments }, reports, org] = await Promise.all([
    getGovernance(),
    getFinancialReports(),
    getOrganization(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Governance proof"
        title="Transparansi"
        description="Kami menuntut integritas dari pemimpin publik, maka kami memulainya dari diri sendiri."
        crumbs={[
          { label: "Tentang", href: "/tentang" },
          { label: "Transparansi", href: "/transparansi" },
        ]}
      />

      <Section tone="light" aria-labelledby="komitmen">
        <Eyebrow tone="red">Komitmen tata kelola</Eyebrow>
        <h2 id="komitmen" className="mt-3 mb-8 text-3xl font-extrabold">
          Apa yang sudah dan akan kami buka ke publik
        </h2>
        <ul className="divide-y divide-neutral-200 rounded-lg border border-neutral-200">
          {commitments.map((c) => {
            const s = STATUS[c.status];
            return (
              <li key={c.id} className="flex gap-4 p-5">
                <s.Icon aria-hidden="true" className={cn("mt-0.5 size-5 shrink-0", s.cls)} />
                <div className="flex-1">
                  <p className="font-semibold">{c.title}</p>
                  <p className="text-sm text-neutral-800">{c.description}</p>
                  {c.targetDate && (
                    <p className="mt-1 text-xs text-neutral-500">
                      Target: {formatDate(c.targetDate)}
                    </p>
                  )}
                </div>
                <Badge variant="outline" className="h-fit">
                  {s.label}
                </Badge>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-sm text-neutral-500">
          Daftar komitmen lain (publikasi kode etik, pembentukan advisory board, laporan keuangan
          pertama) akan ditambahkan setelah disahkan pengurus.
        </p>
      </Section>

      <Section tone="muted" aria-labelledby="independensi">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow tone="red">Non-partisan & independen</Eyebrow>
            <h2 id="independensi" className="mt-3 text-3xl font-extrabold">
              Guardrail yang mengikat kami
            </h2>
            <p className="mt-4 text-neutral-800">{org.ruleOfEngagement}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {org.guardrails.map((g, i) => (
              <li
                key={g.title}
                className={cn(
                  "rounded-lg border border-l-4 border-neutral-200 bg-white p-4",
                  i % 2 ? "border-l-gold" : "border-l-red",
                )}
              >
                <p className="font-bold">{g.title}</p>
                <p className="text-sm text-neutral-800">{g.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="light" aria-labelledby="kebijakan">
        <Eyebrow tone="red">Kebijakan</Eyebrow>
        <h2 id="kebijakan" className="mt-3 mb-8 text-3xl font-extrabold">
          Dokumen kebijakan
        </h2>
        {policies.length ? (
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {policies.map((p) => (
              <li key={p.id} className="rounded-lg border border-neutral-200 p-5">
                <p className="font-bold">{p.title}</p>
                <p className="mt-1 text-sm text-neutral-800">{p.summary}</p>
                <p className="mt-3 text-xs text-neutral-500">
                  Versi {p.version} · berlaku {formatDate(p.effectiveDate)}
                </p>
                {p.file && (
                  <a
                    href={asset(p.file.url)}
                    download
                    {...downloadAttrs(p.file.url, "kebijakan")}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-red"
                  >
                    <Download aria-hidden="true" className="size-4" /> Unduh
                  </a>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            title="Kebijakan sedang disusun"
            description="Kode Etik, Kebijakan Non-Partisan & Independensi, Pedoman Kolaborasi, SOP Pernyataan Publik, Kebijakan Konflik Kepentingan, Anti-Gratifikasi, dan Penerimaan Dana akan dipublikasikan di sini."
          />
        )}
      </Section>

      <Section tone="muted" aria-labelledby="keuangan">
        <Eyebrow tone="red">Keuangan</Eyebrow>
        <h2 id="keuangan" className="mt-3 mb-8 text-3xl font-extrabold">
          Laporan keuangan
        </h2>
        {reports.length ? (
          <div className="overflow-x-auto rounded-lg border border-neutral-200 bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-neutral-50 text-xs text-neutral-500 uppercase">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Tahun
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Status
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Pendapatan
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Belanja
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Dokumen
                  </th>
                </tr>
              </thead>
              <tbody>
                {reports.map((r) => (
                  <tr key={r.id} className="border-t border-neutral-200">
                    <td className="px-4 py-3 font-semibold">{r.fiscalYear}</td>
                    <td className="px-4 py-3">
                      {r.auditStatus === "audited"
                        ? "Diaudit"
                        : r.auditStatus === "in_audit"
                          ? "Dalam audit"
                          : "Belum diaudit"}
                    </td>
                    <td className="px-4 py-3 tabular-nums">
                      {formatIDR(r.summary.totalIncomeIDR)}
                    </td>
                    <td className="px-4 py-3 tabular-nums">
                      {formatIDR(r.summary.totalExpenseIDR)}
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={asset(r.file.url)}
                        download
                        className="font-semibold text-red"
                        {...downloadAttrs(r.file.url, "laporan-keuangan")}
                      >
                        Unduh
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            title="Laporan keuangan pertama belum tersedia"
            description="ATTACK terdaftar pada Juni 2026. Laporan keuangan tahun buku pertama akan dipublikasikan di halaman ini."
          />
        )}
      </Section>

      <Section tone="light" aria-labelledby="brand-gov">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow tone="red">Tata kelola brand</Eyebrow>
            <h2 id="brand-gov" className="mt-3 text-3xl font-extrabold">
              Siapa yang menyetujui materi resmi
            </h2>
            <p className="mt-4 text-neutral-800">
              Semua materi strategis wajib melalui alur: brief → desain → review brand → approval →
              produksi & audit. Butuh dokumen lain?{" "}
              <Link href="/kontak" className="font-semibold text-red hover:underline">
                Hubungi kami
              </Link>
              .
            </p>
          </div>
          <ol className="space-y-3">
            {org.brandGovernance.map((g) => (
              <li key={g.level} className="flex gap-4 rounded-lg border border-neutral-200 p-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold font-bold text-navy">
                  {g.level}
                </span>
                <div>
                  <p className="font-bold">{g.role}</p>
                  <p className="text-sm text-neutral-800">{g.responsibility}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>
    </>
  );
}
