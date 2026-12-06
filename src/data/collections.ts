import type {
  BoardMembership,
  Campaign,
  ChecklistCriterion,
  ChecklistIndicator,
  Content,
  FaqItem,
  FinancialReport,
  GovernanceCommitment,
  OfficialChannel,
  Partner,
  Person,
  PolicyDocument,
} from "@/types";

/**
 * Koleksi yang diisi pada Fase 2–4 (docs/planning/06-roadmap-aset-konten.md).
 * Dibiarkan kosong agar halaman menampilkan empty state, bukan data rekaan.
 */

export const people: Person[] = [];
export const boardMemberships: BoardMembership[] = [];
export const contents: Content[] = [];
export const campaigns: Campaign[] = [];
export const partners: Partner[] = [];
export const faqs: FaqItem[] = [];
export const policies: PolicyDocument[] = [];
/** Hanya komitmen yang SUDAH terjadi/disepakati. Komitmen lain ditambahkan oleh pengurus (dokumen 06 §4.5). */
export const governanceCommitments: GovernanceCommitment[] = [
  {
    id: "commitment-nib",
    title: "Terdaftar melalui sistem OSS (NIB terbit)",
    description: "Nomor Induk Berusaha 1206260077888 diterbitkan pada 12 Juni 2026.",
    status: "done",
    order: 1,
  },
];
export const financialReports: FinancialReport[] = [];

/** KONFIRMASI: set indikator final KALEIDOSKOP (dokumen 00 §7). Diisi di Fase 4. */
export const checklistIndicators: ChecklistIndicator[] = [];
export const checklistCriteria: ChecklistCriterion[] = [];

/** Diisi & diverifikasi di Fase 4 (URL resmi KPK, LAPOR! SP4N, Ombudsman RI, LPSK). */
export const officialChannels: OfficialChannel[] = [];
