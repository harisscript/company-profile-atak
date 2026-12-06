import type {
  BoardMembership,
  Campaign,
  Content,
  FinancialReport,
  GovernanceCommitment,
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
