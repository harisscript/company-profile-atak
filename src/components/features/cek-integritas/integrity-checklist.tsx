"use client";

import { ExternalLink, Printer, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Icon } from "@/components/brand/icon";
import { reflect, type Answer } from "@/lib/checklist-summary";
import { cn } from "@/lib/utils";
import type { ChecklistCriterion, ChecklistIndicator } from "@/types";
import { ANALYTICS_EVENT, trackEvent } from "@/lib/analytics";

const OPTIONS: { value: Answer; label: string }[] = [
  { value: "ya", label: "Ya" },
  { value: "tidak", label: "Tidak" },
  { value: "belum_tahu", label: "Belum tahu" },
];

const TONE_CLASS = {
  positif: "border-success/40 bg-success/5",
  perlu_ditanya: "border-red/40 bg-red/5",
  kurang_informasi: "border-warning/40 bg-warning/5",
  belum_dijawab: "border-neutral-200 bg-neutral-50",
} as const;

/**
 * Checklist KALEIDOSKOP (dokumen 03 §7). Jawaban hanya di memori browser:
 * tidak ada field nama tokoh, tidak ada penyimpanan, tidak ada pengiriman.
 * Analytics hanya menghitung "checklist selesai" — TANPA isi jawaban.
 */
export function IntegrityChecklist({
  indicators,
  criteria,
}: {
  indicators: ChecklistIndicator[];
  criteria: ChecklistCriterion[];
}) {
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [tracked, setTracked] = useState(false);
  const answeredCount = Object.keys(answers).length;
  const done = answeredCount === criteria.length;

  const setAnswer = (id: string, value: Answer) => {
    const next = { ...answers, [id]: value };
    setAnswers(next);
    if (!tracked && Object.keys(next).length === criteria.length) {
      trackEvent(ANALYTICS_EVENT.checklistCompleted); // tanpa properti — jawaban tidak dikirim
      setTracked(true);
    }
  };

  return (
    <div className="space-y-10">
      <div
        data-print-hide
        className="sticky top-16 z-10 -mx-4 bg-white/95 px-4 py-3 backdrop-blur lg:top-20"
      >
        <div className="flex items-center justify-between gap-4 text-sm">
          <span>
            Terjawab <strong>{answeredCount}</strong> dari {criteria.length}
          </span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-neutral-200">
            <div
              className="h-full bg-red transition-[width]"
              style={{ width: `${(answeredCount / criteria.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {indicators.map((ind, i) => {
        const items = criteria.filter((c) => c.indicatorId === ind.id);
        const r = reflect(items.map((c) => answers[c.id]));
        return (
          <section key={ind.id} aria-labelledby={`ind-${ind.id}`} className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-navy text-gold">
                <Icon name={ind.icon} className="size-5" />
              </span>
              <div>
                <h2 id={`ind-${ind.id}`} className="text-xl font-extrabold uppercase">
                  {i + 1}. {ind.title}
                </h2>
                <p className="text-sm text-neutral-500">{ind.description}</p>
              </div>
            </div>

            <ol className="space-y-3">
              {items.map((c) => (
                <li key={c.id} className="rounded-lg border border-neutral-200 p-4">
                  <fieldset>
                    <legend className="font-semibold">{c.question}</legend>
                    <p className="mt-1 text-sm text-neutral-500">
                      {c.guidance}{" "}
                      {c.referenceUrl && (
                        <a
                          href={c.referenceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 font-semibold text-red hover:underline"
                        >
                          Buka sumber resmi <ExternalLink aria-hidden="true" className="size-3.5" />
                        </a>
                      )}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {OPTIONS.map((o) => {
                        const checked = answers[c.id] === o.value;
                        return (
                          <label
                            key={o.value}
                            className={cn(
                              "inline-flex h-10 cursor-pointer items-center rounded-full border px-4 text-sm font-semibold has-focus-visible:ring-2 has-focus-visible:ring-navy",
                              checked
                                ? "border-navy bg-navy text-white"
                                : "border-neutral-200 hover:border-red",
                            )}
                          >
                            <input
                              type="radio"
                              name={c.id}
                              value={o.value}
                              checked={checked}
                              onChange={() => setAnswer(c.id, o.value)}
                              className="sr-only"
                            />
                            {o.label}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                </li>
              ))}
            </ol>

            <div aria-live="polite" className={cn("rounded-lg border p-4", TONE_CLASS[r.tone])}>
              <p className="font-bold">{r.title}</p>
              <p className="text-sm text-neutral-800">{r.message}</p>
            </div>
          </section>
        );
      })}

      <div className="rounded-lg bg-navy p-6 text-white">
        <p className="font-extrabold uppercase">
          {done ? "Refleksi Anda selesai" : "Lanjutkan menjawab"}
        </p>
        <p className="mt-2 text-sm text-neutral-300">
          Tidak ada skor atau peringkat. Gunakan refleksi ini sebagai bahan bertanya, berdiskusi,
          dan menuntut akuntabilitas — bukan untuk menghakimi seseorang.
        </p>
        <div data-print-hide className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-11 items-center gap-2 rounded-md bg-white px-4 text-sm font-semibold text-navy"
          >
            <Printer aria-hidden="true" className="size-4" /> Cetak / simpan PDF
          </button>
          <button
            type="button"
            onClick={() => {
              setAnswers({});
              window.scrollTo({ top: 0 });
            }}
            className="inline-flex h-11 items-center gap-2 rounded-md border border-white/40 px-4 text-sm font-semibold"
          >
            <RotateCcw aria-hidden="true" className="size-4" /> Mulai ulang
          </button>
        </div>
      </div>
    </div>
  );
}
