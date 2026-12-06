import type {
  AudienceKey,
  BoardType,
  Campaign,
  ContentCategory,
  ContentSection,
  ContentTheme,
  Event,
  Program,
  StrategicRoleKey,
} from "@/types";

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

export const CONTENT_CATEGORY_LABEL: Record<ContentCategory, string> = {
  edukasi: "Edukasi",
  opini: "Opini",
  explainer: "Explainer",
  panduan_praktis: "Panduan Praktis",
  profil_tokoh: "Profil Tokoh",
  podcast: "Podcast",
  riset: "Riset",
  policy_brief: "Policy Brief",
  fact_sheet: "Fact Sheet",
  infografis: "Infografis",
  kaleidoskop_integritas: "Kaleidoskop Integritas",
  laporan: "Laporan",
  siaran_pers: "Siaran Pers",
};

export const CONTENT_THEME_LABEL: Record<ContentTheme, string> = {
  wisdom: "Wisdom",
  science: "Science",
  spiritual: "Spiritual",
  korupsi_merusak_masa_depan: "Korupsi merusak masa depan",
  integritas_menyelamatkan_layanan: "Integritas menyelamatkan pelayanan publik",
  warga_berhak_menuntut: "Warga berhak menuntut pemimpin bersih",
  populer_belum_tentu_berintegritas: "Populer belum tentu berintegritas",
};

/** Route listing & detail per section konten */
export const SECTION_PATH: Record<ContentSection, string> = {
  artikel: "/artikel",
  data_insight: "/data-insight",
  siaran_pers: "/media/siaran-pers",
};

export const CAMPAIGN_ASSET_LABEL: Record<Campaign["assets"][number]["format"], string> = {
  feed: "Feed",
  carousel: "Carousel",
  story: "Story",
  reels_cover: "Reels Cover",
  poster: "Poster",
  quote_card: "Quote Card",
};
