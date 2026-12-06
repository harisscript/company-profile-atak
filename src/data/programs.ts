import type { Event, Program } from "@/types";

/**
 * 3 program pembuktian — Brand Strategy (FGD) slide 10 · docs/planning/00-konteks-lembaga.md §7.
 * Detail format/kurikulum/KPI masih placeholder sampai materi program diterima (dokumen 06 §4.4).
 */

const TS = "2026-12-06T00:00:00+07:00";
const base = { status: "published" as const, createdAt: TS, updatedAt: TS };

export const programs: Program[] = [
  {
    ...base,
    id: "program-integrity-class",
    _type: "program",
    slug: "integrity-class",
    number: "01",
    title: "Integrity Class & Training",
    tagline:
      "E-learning, kelas, training, dan modul pemimpin berintegritas untuk aparatur, komunitas, dan kampus.",
    strategicRole: "edukasi_publik",
    programStatus: "upcoming",
    icon: "graduation-cap",
    audiences: [
      "aparatur",
      "pejabat_pemerintahan",
      "komunitas_sipil",
      "lembaga_pendidikan",
      "warga_muda",
    ],
    background:
      "Integritas perlu dipelajari dan dilatih, bukan sekadar diserukan. Integrity Class & Training menghadirkan materi kepemimpinan berintegritas yang praktis dan mudah diterapkan.",
    format: "Kelas publik, training instansi, dan modul e-learning. (Detail menyusul.)",
    components: [
      {
        title: "Kelas Publik",
        description: "Integritas, konflik kepentingan, dan kepemimpinan bersih.",
      },
      {
        title: "Training Instansi",
        description: "Pelatihan untuk aparatur dan pejabat pemerintahan.",
      },
      {
        title: "E-learning & Modul",
        description: "Materi belajar mandiri untuk komunitas dan kampus.",
      },
    ],
    outcomes: [],
    kpis: [],
    ctas: [
      { label: "Daftar Kelas", formId: "integrity-class" },
      { label: "Ajukan Training Instansi", formId: "institution-training" },
    ],
    relatedContentIds: [],
    order: 1,
  },
  {
    ...base,
    id: "program-kaleidoskop",
    _type: "program",
    slug: "kaleidoskop",
    number: "02",
    title: "KALEIDOSKOP",
    subtitle: "Leadership Integrity Index & Checklist",
    tagline:
      "Indikator sederhana untuk membaca rekam jejak, janji, perilaku, dan komitmen pemimpin.",
    strategicRole: "standar_integritas",
    programStatus: "upcoming",
    highlight: true,
    icon: "search-check",
    audiences: ["publik", "warga_muda", "media", "akademisi"],
    background:
      "Publik sering marah setelah kasus terjadi, tetapi belum punya indikator untuk menilai pemimpin sejak awal. KALEIDOSKOP memberi standar sederhana yang bisa dipakai siapa saja.",
    format:
      "Checklist mandiri berbasis informasi publik. ATTACK tidak menilai, mendukung, atau menolak individu, kandidat, maupun partai.",
    components: [
      {
        title: "Checklist Integritas",
        description: "Cek integritas pemimpin secara mandiri.",
        href: "/cek-integritas-pemimpin",
      },
      {
        title: "Kaleidoskop Integritas",
        description: "Rangkuman tahunan berbasis data.",
        href: "/data-insight",
      },
    ],
    outcomes: [],
    kpis: [],
    ctas: [{ label: "Cek Integritas Pemimpin", href: "/cek-integritas-pemimpin" }],
    relatedContentIds: [],
    order: 2,
  },
  {
    ...base,
    id: "program-media-lab",
    _type: "program",
    slug: "media-lab",
    number: "03",
    title: "Media Lab & Public Forum",
    tagline:
      "Podcast, campus tour, diskusi publik, kaleidoskop integritas, dan biografi tokoh berintegritas.",
    strategicRole: "konsolidasi_warga",
    programStatus: "upcoming",
    icon: "mic",
    audiences: [
      "warga_muda",
      "lembaga_pendidikan",
      "organisasi_kepemudaan",
      "media",
      "tokoh_agama_masyarakat",
    ],
    background:
      "Pesan integritas harus hadir di ruang publik dan dekat dengan warga. Media Lab & Public Forum membawa dialog integritas ke kampus, komunitas, dan kanal digital.",
    format: "Podcast, Podcast Mobile ATTACK, campus tour, dan diskusi publik. (Detail menyusul.)",
    components: [
      {
        title: "Podcast Mobile ATTACK",
        description: "Studio podcast bergerak untuk dialog integritas di berbagai daerah.",
      },
      {
        title: "Campus Tour",
        description: "Roadshow edukasi integritas ke kampus dan komunitas muda.",
      },
      {
        title: "Diskusi Publik",
        description: "Forum terbuka tentang kepemimpinan bersih dan tata kelola.",
      },
    ],
    outcomes: [],
    kpis: [],
    ctas: [{ label: "Undang Podcast Mobile / Campus Tour", formId: "podcast-mobile-invite" }],
    relatedContentIds: [],
    order: 3,
  },
];

export const events: Event[] = [];
