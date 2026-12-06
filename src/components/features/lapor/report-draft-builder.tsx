"use client";

import { Check, Copy, Download, Printer, Trash2 } from "lucide-react";
import { useState } from "react";
import { buildReportDraft, completeness, FIVE_W_ONE_H, type DraftInput } from "@/lib/report-draft";

const JENIS = [
  "Suap",
  "Gratifikasi",
  "Penggelapan",
  "Mark-up pengadaan",
  "Pungutan liar",
  "Penyalahgunaan wewenang",
  "Konflik kepentingan",
  "Lainnya",
];

/**
 * Latihan menyusun laporan 5W+1H (dokumen 03 §10.3).
 * - Hanya React state: tanpa fetch, tanpa localStorage/sessionStorage/cookie, tanpa <form action>.
 * - Tanpa field identitas & tanpa unggah file.
 * - Tanpa atribut style inline (CSP ketat /lapor) — progres memakai <progress>.
 */
export function ReportDraftBuilder() {
  const [input, setInput] = useState<DraftInput>({});
  const [copied, setCopied] = useState(false);
  const { filled, total } = completeness(input);
  const draft = buildReportDraft(input);

  const update = (key: keyof DraftInput, value: string) =>
    setInput((s) => ({ ...s, [key]: value }));

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      autoComplete="off"
      className="space-y-6"
      aria-describedby="latihan-info"
    >
      <label className="block space-y-2">
        <span className="font-bold">Jenis dugaan</span>
        <select
          value={input.jenis ?? ""}
          onChange={(e) => update("jenis", e.target.value)}
          className="h-11 w-full rounded-md border border-neutral-200 bg-white px-3"
        >
          <option value="">Pilih jenis dugaan…</option>
          {JENIS.map((j) => (
            <option key={j}>{j}</option>
          ))}
        </select>
      </label>

      {FIVE_W_ONE_H.map((f) => (
        <label key={f.key} className="block space-y-2">
          <span className="font-bold">{f.label}</span>
          <span className="block text-sm text-neutral-500">{f.question}</span>
          <textarea
            rows={3}
            value={input[f.key] ?? ""}
            onChange={(e) => update(f.key, e.target.value)}
            placeholder={`Contoh: ${f.example}`}
            spellCheck={false}
            autoCorrect="off"
            data-gramm="false"
            data-gramm_editor="false"
            data-enable-grammarly="false"
            className="w-full rounded-md border border-neutral-200 p-3"
          />
        </label>
      ))}

      <div className="space-y-2 rounded-lg bg-neutral-50 p-4">
        <label className="flex items-center justify-between gap-4 text-sm font-semibold">
          <span aria-live="polite">
            Kelengkapan: {filled}/{total} unsur terisi
          </span>
          <progress value={filled} max={total} className="h-2 w-40 accent-red" />
        </label>
        {filled < total && (
          <p className="text-sm text-neutral-500">
            Laporan yang lengkap 5W+1H lebih mudah ditindaklanjuti oleh lembaga berwenang.
          </p>
        )}
      </div>

      <div className="space-y-3">
        <p className="font-bold">Pratinjau draf</p>
        <pre
          tabIndex={0}
          aria-label="Pratinjau draf laporan"
          className="max-h-80 overflow-auto rounded-lg bg-navy p-4 font-mono text-sm whitespace-pre-wrap text-white"
        >
          {draft}
        </pre>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard.writeText(draft);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="inline-flex h-11 items-center gap-2 rounded-md bg-red px-4 text-sm font-semibold text-white hover:bg-red-700"
          >
            {copied ? (
              <Check aria-hidden="true" className="size-4" />
            ) : (
              <Copy aria-hidden="true" className="size-4" />
            )}
            {copied ? "Tersalin" : "Salin teks"}
          </button>
          <button
            type="button"
            onClick={() => {
              const url = URL.createObjectURL(
                new Blob([draft], { type: "text/plain;charset=utf-8" }),
              );
              const a = document.createElement("a");
              a.href = url;
              a.download = "draf-laporan.txt";
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="inline-flex h-11 items-center gap-2 rounded-md border border-neutral-200 px-4 text-sm font-semibold"
          >
            <Download aria-hidden="true" className="size-4" /> Unduh .txt
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-11 items-center gap-2 rounded-md border border-neutral-200 px-4 text-sm font-semibold"
          >
            <Printer aria-hidden="true" className="size-4" /> Cetak
          </button>
          <button
            type="button"
            onClick={() => setInput({})}
            className="inline-flex h-11 items-center gap-2 rounded-md px-4 text-sm font-semibold text-red"
          >
            <Trash2 aria-hidden="true" className="size-4" /> Hapus semua isian
          </button>
        </div>
      </div>
    </form>
  );
}
