import type {
  ContextStat,
  ExternalForm,
  FeatureCard,
  NavItem,
  ParticipationStat,
  SiteSettings,
} from "@/types";

const TS = "2026-12-06T00:00:00+07:00";

/**
 * Pengaturan situs. Item bertanda KONFIRMASI menunggu keputusan ATTACK
 * (docs/planning/00-konteks-lembaga.md §10).
 */
export const siteSettings: SiteSettings = {
  id: "siteSettings-main",
  _type: "siteSettings",
  status: "published",
  createdAt: TS,
  updatedAt: TS,
  siteName: "ATTACK",
  // KONFIRMASI: domain resmi (attack.or.id vs attack.id). Bisa dioverride NEXT_PUBLIC_SITE_URL.
  siteUrl: "https://www.attack.or.id",
  signOff: "Integritas. Kepemimpinan Bersih. Indonesia Bebas Korupsi.",
  brandAttributes: ["Tegas", "Kredibel", "Berani", "Inklusif"],
  // KONFIRMASI: copy hero mengikuti mockup Brand Identity
  hero: {
    headline: "Integritas Dimulai dari Diri Kita",
    highlight: "Diri Kita",
    subheadline: "Wadah aktivitas edukasi publik untuk kepemimpinan bersih dan Indonesia bebas korupsi.",
    primaryCta: { label: "Gabung Aktivitas", href: "/gabung" },
    secondaryCta: { label: "Pelajari Lebih Lanjut", href: "/tentang" },
  },
  defaultSeo: {
    metaTitle: "ATTACK — Integritas bukan jargon, tetapi standar kepemimpinan publik",
    metaDescription:
      "ATTACK (Aksi Talenta Anti Korupsi) adalah wadah aktivitas edukasi publik untuk kepemimpinan bersih, berintegritas, dan anti-korupsi.",
  },
  contact: {
    // KONFIRMASI: email berdomain resmi
    officeHours: "Senin–Jumat, 09.00–17.00 WIB",
    address: {
      street: "Jl. H. Sinen C1 No. 52",
      village: "Ragunan",
      district: "Pasar Minggu",
      city: "Kota Adm. Jakarta Selatan",
      province: "DKI Jakarta",
      postalCode: "12550",
      country: "Indonesia",
    },
  },
  // KONFIRMASI: handle resmi (mockup: attack.indonesia)
  social: [],
  hashtags: ["#ATTACK", "#IntegritasUntukIndonesia"],
  quickExitUrl: "https://www.google.com/search?q=cuaca+hari+ini",
  // QRIS dari ATTACK (docs/referensi). Ganti gambar: node scripts/build-qris-asset.mjs.
  // KONFIRMASI: izin pengumpulan dana publik & kebijakan penerimaan dana (review legal).
  donation: {
    // Status bagian donasi di /gabung#donasi (dan tautan di /kontak):
    //   "active"    → QRIS, langkah verifikasi, & tombol unduh ditampilkan (wajib ada qris + download)
    //   "preparing" → QRIS disembunyikan; tampil "Kanal donasi resmi sedang disiapkan"
    //                 (pakai saat izin/kebijakan belum siap, QRIS diganti, atau donasi dihentikan sementara)
    status: "active",
    merchantName: "AKSI TALENTA ANTI KORUPSI",
    nmid: "ID1026540540428",
    issuer: "Bank Syariah Indonesia (BSI)",
    purpose:
      "Donasi membantu membiayai kegiatan edukasi publik ATTACK yang akan berjalan — kelas, kampanye, dan diskusi publik tentang integritas.",
    qris: {
      src: "/donasi/qris-attack.png",
      alt: "QRIS donasi Aksi Talenta Anti Korupsi, NMID ID1026540540428",
      width: 1200,
      height: 1692,
    },
    download: {
      url: "/donasi/qris-attack.png",
      fileName: "QRIS-Donasi-ATTACK.png",
      mimeType: "image/png",
      sizeBytes: 162079,
    },
  },
};

export const navigation: NavItem[] = [
  { id: "nav-home", label: "Home", href: "/", location: "header", order: 1 },
  {
    id: "nav-tentang",
    label: "Tentang",
    href: "/tentang",
    location: "both",
    order: 2,
    children: [
      { id: "nav-tentang-profil", label: "Tentang ATTACK", href: "/tentang", order: 1 },
      { id: "nav-tentang-manifesto", label: "Manifesto", href: "/tentang/manifesto", order: 2 },
      {
        id: "nav-tentang-struktur",
        label: "Struktur Organisasi",
        href: "/tentang/struktur",
        order: 3,
      },
      { id: "nav-tentang-legalitas", label: "Legalitas", href: "/tentang/legalitas", order: 4 },
      { id: "nav-tentang-transparansi", label: "Transparansi", href: "/transparansi", order: 5 },
      { id: "nav-tentang-media", label: "Media & Publikasi", href: "/media", order: 6 },
    ],
  },
  {
    id: "nav-program",
    label: "Program",
    href: "/program",
    location: "both",
    order: 3,
    children: [
      { id: "nav-program-semua", label: "Semua Program", href: "/program", order: 1 },
      {
        id: "nav-program-class",
        label: "Integrity Class & Training",
        href: "/program/integrity-class",
        order: 2,
      },
      {
        id: "nav-program-kaleidoskop",
        label: "KALEIDOSKOP",
        href: "/program/kaleidoskop",
        order: 3,
      },
      {
        id: "nav-program-medialab",
        label: "Media Lab & Public Forum",
        href: "/program/media-lab",
        order: 4,
      },
      { id: "nav-program-kegiatan", label: "Kegiatan", href: "/kegiatan", order: 5 },
    ],
  },
  { id: "nav-artikel", label: "Artikel", href: "/artikel", location: "both", order: 4 },
  { id: "nav-data", label: "Data & Insight", href: "/data-insight", location: "both", order: 5 },
  { id: "nav-kampanye", label: "Kampanye", href: "/kampanye", location: "both", order: 6 },
  { id: "nav-kontak", label: "Kontak", href: "/kontak", location: "both", order: 7 },
  {
    id: "nav-gabung",
    label: "Gabung Aktivitas",
    href: "/gabung",
    location: "header",
    order: 8,
    isCta: true,
  },
  {
    id: "nav-cek",
    label: "Cek Integritas Pemimpin",
    href: "/cek-integritas-pemimpin",
    location: "footer",
    order: 9,
  },
  { id: "nav-lapor", label: "Lapor Penyalahgunaan", href: "/lapor", location: "footer", order: 10 },
  {
    id: "nav-privasi",
    label: "Kebijakan Privasi",
    href: "/kebijakan-privasi",
    location: "footer",
    order: 11,
  },
];

/** 8 kartu fitur Home & menu mobile — urutan sesuai mockup Brand Identity hal. 18 */
export const featureCards: FeatureCard[] = [
  {
    id: "fc-tentang",
    title: "Tentang ATTACK",
    description: "Kenali visi, misi, dan komitmen ATTACK untuk kepemimpinan bersih di Indonesia.",
    icon: "shield-check",
    href: "/tentang",
    order: 1,
  },
  {
    id: "fc-program",
    title: "Program & Kegiatan",
    description: "Integrity Class & Training, KALEIDOSKOP, serta Media Lab & Public Forum.",
    icon: "users",
    href: "/program",
    order: 2,
  },
  {
    id: "fc-artikel",
    title: "Artikel / Insight",
    description: "Edukasi, opini, dan data seputar integritas, anti-korupsi, dan tata kelola.",
    icon: "file-text",
    href: "/artikel",
    order: 3,
  },
  {
    id: "fc-cek",
    title: "Cek Integritas Pemimpin",
    description:
      "Baca rekam jejak dan integritas pemimpin secara mandiri dengan indikator sederhana.",
    icon: "search",
    href: "/cek-integritas-pemimpin",
    order: 4,
  },
  {
    id: "fc-lapor",
    title: "Lapor Penyalahgunaan",
    description: "Panduan melapor dugaan korupsi dengan aman ke kanal resmi yang berwenang.",
    icon: "siren",
    href: "/lapor",
    order: 5,
  },
  {
    id: "fc-kampanye",
    title: "Kampanye Publik",
    description: "Ikuti dan dukung kampanye integritas untuk perubahan nyata.",
    icon: "megaphone",
    href: "/kampanye",
    order: 6,
  },
  {
    id: "fc-media",
    title: "Media & Publikasi",
    description: "Siaran pers, media kit, dan materi resmi ATTACK.",
    icon: "play-circle",
    href: "/media",
    order: 7,
  },
  {
    id: "fc-gabung",
    title: "Kontak / Gabung Aktivitas",
    description: "Hubungi kami atau ambil bagian dalam aktivitas integritas kami.",
    icon: "mail",
    href: "/gabung",
    order: 8,
  },
];

/**
 * Form eksternal terpusat (ADR-007). URL diisi setelah form dibuat di Fase 0.
 * isOpen=false → tombol tampil "Segera dibuka".
 */
export const externalForms: ExternalForm[] = [
  {
    id: "join-movement",
    label: "Daftar Relawan",
    provider: "tally",
    privacyNote: "Nama, email, kota, dan minat keterlibatan. Dipakai untuk koordinasi relawan.",
    isOpen: false,
  },
  {
    id: "integrity-class",
    label: "Daftar Integrity Class",
    provider: "tally",
    privacyNote: "Nama, email, asal instansi/komunitas. Dipakai untuk administrasi kelas.",
    isOpen: false,
  },
  {
    id: "institution-training",
    label: "Ajukan Training Instansi",
    provider: "tally",
    privacyNote: "Nama instansi, narahubung, dan kebutuhan training.",
    isOpen: false,
  },
  {
    id: "collaboration",
    label: "Ajukan Kolaborasi",
    provider: "tally",
    privacyNote: "Nama lembaga, narahubung, dan usulan kolaborasi edukasi.",
    isOpen: false,
  },
  {
    id: "podcast-mobile-invite",
    label: "Undang Podcast Mobile / Campus Tour",
    provider: "tally",
    privacyNote: "Nama lembaga, lokasi, tanggal usulan, dan narahubung.",
    isOpen: false,
  },
  {
    id: "media-inquiry",
    label: "Permintaan Wawancara",
    provider: "tally",
    privacyNote: "Nama media, jurnalis, topik, dan tenggat.",
    isOpen: false,
  },
  {
    id: "partnership",
    label: "Hubungi Tim Kemitraan",
    provider: "tally",
    privacyNote: "Nama lembaga, narahubung, dan bentuk kemitraan.",
    isOpen: false,
  },
  {
    id: "newsletter",
    label: "Berlangganan Newsletter",
    provider: "tally",
    privacyNote: "Email saja. Dapat berhenti berlangganan kapan saja.",
    isOpen: false,
  },
];

/**
 * Angka dari Branding Framework (dokumen 00 §6). VERIFIKASI: tanggal rilis resmi CPI 2025
 * (asOf) & tautan sumber sebelum R1 — tanggal di bawah masih perkiraan.
 */
export const contextStats: ContextStat[] = [
  {
    id: "cpi-2025-score",
    label: "Skor Indeks Persepsi Korupsi Indonesia 2025",
    value: "34/100",
    source: {
      label: "Transparency International, Corruption Perceptions Index 2025",
      asOf: "2026-02-10",
    },
    order: 1,
  },
  {
    id: "cpi-2025-rank",
    label: "Peringkat Indonesia dari 182 negara",
    value: "109",
    source: {
      label: "Transparency International, Corruption Perceptions Index 2025",
      asOf: "2026-02-10",
    },
    order: 2,
  },
];

/**
 * Statistik partisipasi Home — SENGAJA kosong. Angka di mockup (100K+, 250+, 1.200+, 34)
 * adalah placeholder dan tidak boleh dipublikasi. Isi hanya dengan data riil bersumber.
 */
export const participationStats: ParticipationStat[] = [];
