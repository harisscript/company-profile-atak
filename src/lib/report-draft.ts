/**
 * Penyusun draf laporan 5W+1H — fungsi murni, dijalankan 100% di browser (dokumen 03 §10.3).
 * Tidak ada pengiriman/penyimpanan. Hasilnya disalin pengguna sendiri ke kanal resmi.
 */

export const FIVE_W_ONE_H = [
  {
    key: "what",
    label: "Apa (What)",
    question: "Perbuatan apa yang terjadi? Berapa perkiraan nilainya?",
    example: "Permintaan “uang pelicin” Rp15 juta untuk meloloskan dokumen tender pengadaan.",
    badExample: "Ada korupsi di kantor itu.",
    evidence: "Dokumen tender, kuitansi, bukti transfer",
  },
  {
    key: "who",
    label: "Siapa (Who)",
    question: "Siapa pihak yang terlibat dan apa jabatannya? Siapa saksinya?",
    example: "Pejabat bagian pengadaan Dinas X (inisial AB) dan seorang perantara rekanan.",
    badExample: "Orang-orang di dinas.",
    evidence: "Struktur organisasi, surat keputusan jabatan",
  },
  {
    key: "when",
    label: "Kapan (When)",
    question: "Kapan kejadiannya? Apakah masih berlangsung?",
    example: "Maret–Mei 2026; penyerahan uang terjadi 12 April 2026.",
    badExample: "Sudah lama.",
    evidence: "Kalender, catatan pertemuan, bukti transfer",
  },
  {
    key: "where",
    label: "Di mana (Where)",
    question: "Di mana lokasi dan instansinya?",
    example: "Kantor Dinas X, Kabupaten Y, ruang rapat lantai 2.",
    badExample: "Di daerah saya.",
    evidence: "Foto lokasi (hapus metadata lokasi terlebih dahulu)",
  },
  {
    key: "why",
    label: "Mengapa (Why)",
    question: "Mengapa perbuatan itu diduga melanggar aturan?",
    example: "Pemenang tender tidak memenuhi syarat teknis yang tercantum dalam dokumen lelang.",
    badExample: "Karena saya curiga.",
    evidence: "Dokumen spesifikasi, aturan yang dilanggar",
  },
  {
    key: "how",
    label: "Bagaimana (How)",
    question: "Bagaimana modusnya dilakukan, dan bagaimana Anda mengetahuinya?",
    example:
      "Uang diserahkan tunai melalui perantara; saya melihat langsung saat rapat koordinasi.",
    badExample: "Pokoknya begitu.",
    evidence: "Kronologi tertulis, catatan pribadi",
  },
] as const;

export type FiveWKey = (typeof FIVE_W_ONE_H)[number]["key"];
export type DraftInput = Partial<Record<FiveWKey, string>> & { jenis?: string };

export function completeness(input: DraftInput) {
  const filled = FIVE_W_ONE_H.filter((f) => (input[f.key] ?? "").trim().length >= 10).length;
  return { filled, total: FIVE_W_ONE_H.length };
}

/** Teks laporan terformat, siap disalin ke kanal resmi */
export function buildReportDraft(input: DraftInput): string {
  const lines = ["DRAF LAPORAN DUGAAN PENYALAHGUNAAN", ""];
  if (input.jenis?.trim()) lines.push(`Jenis dugaan: ${input.jenis.trim()}`, "");
  for (const f of FIVE_W_ONE_H) {
    const value = (input[f.key] ?? "").trim();
    lines.push(`${f.label}:`, value || "(belum diisi)", "");
  }
  lines.push(
    "Bukti pendukung: (sebutkan dokumen/bukti yang Anda miliki — kirimkan langsung melalui kanal resmi)",
  );
  return lines.join("\n");
}
