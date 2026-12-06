import type { AudienceKey, BoardType, Event, Program, StrategicRoleKey } from "@/types";

/** Label tampilan Bahasa Indonesia untuk enum data */

export const AUDIENCE_LABEL: Record<AudienceKey, string> = {
  pejabat_pemerintahan: "Pejabat pemerintahan",
  pelaku_politik: "Pelaku politik",
  aparatur: "Aparatur negara",
  warga_muda: "Warga muda",
  publik: "Publik umum",
  akademisi: "Akademisi",
  media: "Media",
  komunitas_sipil: "Komunitas sipil",
  tokoh_agama_masyarakat: "Tokoh agama & masyarakat",
  organisasi_kepemudaan: "Organisasi kepemudaan",
  lembaga_pendidikan: "Lembaga pendidikan",
  pegiat_antikorupsi: "Pegiat anti-korupsi",
  jejaring_profesional: "Jejaring profesional",
};

export const STRATEGIC_ROLE_LABEL: Record<StrategicRoleKey, string> = {
  edukasi_publik: "Edukasi Publik",
  standar_integritas: "Standar Integritas",
  konsolidasi_warga: "Konsolidasi Warga",
};

export const PROGRAM_STATUS_LABEL: Record<Program["programStatus"], string> = {
  active: "Berjalan",
  upcoming: "Segera",
  planned: "Direncanakan",
};

export const BOARD_LABEL: Record<BoardType, string> = {
  pembina: "Dewan Pembina",
  pengawas: "Dewan Pengawas",
  pengurus_harian: "Pengurus Harian",
  advisory_board: "Advisory Board",
};

export const BOARD_ORDER: BoardType[] = [
  "pembina",
  "pengawas",
  "pengurus_harian",
  "advisory_board",
];

export const EVENT_TYPE_LABEL: Record<Event["type"], string> = {
  kelas: "Kelas",
  training: "Training",
  podcast_keliling: "Podcast Keliling",
  campus_tour: "Campus Tour",
  diskusi_publik: "Diskusi Publik",
  forum: "Forum",
  peluncuran: "Peluncuran",
  media_briefing: "Media Briefing",
  lainnya: "Lainnya",
};

export const EVENT_MODE_LABEL: Record<Event["mode"], string> = {
  offline: "Tatap muka",
  online: "Daring",
  hybrid: "Hybrid",
};
