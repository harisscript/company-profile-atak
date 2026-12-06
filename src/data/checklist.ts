import type { ChecklistCriterion, ChecklistIndicator } from "@/types";

/**
 * KALEIDOSKOP — Cek Integritas Pemimpin.
 * Indikator: versi Brand Strategy (FGD) — Rekam jejak · Janji · Perilaku · Komitmen
 * (keputusan 6 Des 2026, dokumen 00 §7).
 *
 * ⚠️ DRAF PERTANYAAN — WAJIB review hukum & netralitas ASN sebelum R2 (dokumen 06 §4.7).
 * Prinsip: berbasis informasi publik resmi, tidak menilai/menyebut individu, tidak ada skor.
 */

export const checklistIndicators: ChecklistIndicator[] = [
  {
    id: "indikator-rekam-jejak",
    key: "rekam_jejak",
    title: "Rekam jejak",
    description: "Apa yang tercatat secara resmi tentang integritas dan harta kekayaannya.",
    icon: "file-text",
    order: 1,
  },
  {
    id: "indikator-janji",
    key: "janji",
    title: "Janji",
    description: "Apakah janji dan programnya jelas, terukur, dan dapat ditagih publik.",
    icon: "megaphone",
    order: 2,
  },
  {
    id: "indikator-perilaku",
    key: "perilaku",
    title: "Perilaku",
    description: "Bagaimana sikapnya terhadap konflik kepentingan, kritik, dan keterbukaan.",
    icon: "user-check",
    order: 3,
  },
  {
    id: "indikator-komitmen",
    key: "komitmen",
    title: "Komitmen",
    description: "Apakah komitmen integritasnya terlihat dalam kebijakan yang nyata.",
    icon: "shield-check",
    order: 4,
  },
];

const E_LHKPN = "https://elhkpn.kpk.go.id";
const PUTUSAN_MA = "https://putusan3.mahkamahagung.go.id";

export const checklistCriteria: ChecklistCriterion[] = [
  // --- Rekam jejak ---
  {
    id: "kr-rj-1",
    indicatorId: "indikator-rekam-jejak",
    question:
      "Apakah Laporan Harta Kekayaan Penyelenggara Negara (LHKPN)-nya dilaporkan secara berkala dan dapat diakses publik?",
    guidance:
      "Buka e-LHKPN, pilih menu e-Announcement, lalu cari berdasarkan nama, tahun, dan lembaga.",
    referenceUrl: E_LHKPN,
    order: 1,
  },
  {
    id: "kr-rj-2",
    indicatorId: "indikator-rekam-jejak",
    question: "Apakah perubahan harta kekayaannya antarperiode laporan wajar dan dapat dijelaskan?",
    guidance:
      "Bandingkan total harta pada beberapa tahun laporan di e-LHKPN. Lonjakan besar perlu penjelasan yang masuk akal — bukan otomatis berarti pelanggaran.",
    referenceUrl: E_LHKPN,
    order: 2,
  },
  {
    id: "kr-rj-3",
    indicatorId: "indikator-rekam-jejak",
    question:
      "Apakah bebas dari putusan pengadilan berkekuatan hukum tetap terkait tindak pidana korupsi?",
    guidance:
      "Telusuri Direktori Putusan Mahkamah Agung. Gunakan hanya putusan berkekuatan hukum tetap; berita atau rumor bukan dasar penilaian.",
    referenceUrl: PUTUSAN_MA,
    order: 3,
  },
  // --- Janji ---
  {
    id: "kr-jn-1",
    indicatorId: "indikator-janji",
    question:
      "Apakah janji atau programnya tertulis dan dapat diakses publik (misalnya dokumen visi-misi atau rencana kerja)?",
    guidance: "Cari dokumen resmi, bukan sekadar potongan pidato atau unggahan media sosial.",
    order: 4,
  },
  {
    id: "kr-jn-2",
    indicatorId: "indikator-janji",
    question: "Apakah janji tersebut spesifik, terukur, dan memiliki tenggat waktu?",
    guidance: "Janji yang baik dapat diperiksa: apa yang dicapai, berapa banyak, dan kapan.",
    order: 5,
  },
  {
    id: "kr-jn-3",
    indicatorId: "indikator-janji",
    question:
      "Bila sedang atau pernah menjabat: apakah ada laporan capaian atas janji sebelumnya yang dapat diperiksa publik?",
    guidance:
      "Periksa laporan kinerja instansi yang dipimpinnya. Bila tidak sedang/pernah menjabat, pilih “Belum tahu”.",
    order: 6,
  },
  // --- Perilaku ---
  {
    id: "kr-pr-1",
    indicatorId: "indikator-perilaku",
    question:
      "Apakah ia terbuka soal potensi konflik kepentingan (misalnya kaitan bisnis keluarga dengan jabatannya)?",
    guidance: "Perhatikan pernyataan resmi dan kebijakan yang ia ambil, bukan tuduhan tanpa data.",
    order: 7,
  },
  {
    id: "kr-pr-2",
    indicatorId: "indikator-perilaku",
    question:
      "Apakah ia atau instansinya menanggapi kritik dan permintaan informasi publik secara terbuka?",
    guidance:
      "Keterbukaan informasi publik dijamin undang-undang. Lihat apakah permintaan informasi dijawab dan kritik direspons dengan argumen.",
    order: 8,
  },
  {
    id: "kr-pr-3",
    indicatorId: "indikator-perilaku",
    question: "Apakah bebas dari catatan resmi pelanggaran etik yang diputus lembaga berwenang?",
    guidance:
      "Gunakan hanya keputusan resmi lembaga etik/kehormatan yang berwenang, bukan opini atau pemberitaan sepihak.",
    order: 9,
  },
  // --- Komitmen ---
  {
    id: "kr-km-1",
    indicatorId: "indikator-komitmen",
    question:
      "Apakah ia mendorong keterbukaan anggaran dan pengadaan di lingkungan yang dipimpinnya?",
    guidance:
      "Cek apakah anggaran dan data pengadaan instansinya dipublikasikan secara mudah diakses.",
    order: 10,
  },
  {
    id: "kr-km-2",
    indicatorId: "indikator-komitmen",
    question:
      "Apakah ada kebijakan anti-gratifikasi dan pencegahan korupsi yang benar-benar diterapkan di lingkungannya?",
    guidance:
      "Bedakan antara slogan dan kebijakan yang berjalan (aturan, unit pengendali, laporan).",
    order: 11,
  },
  {
    id: "kr-km-3",
    indicatorId: "indikator-komitmen",
    question:
      "Apakah sikapnya terhadap integritas konsisten antara ucapan dan tindakan dari waktu ke waktu?",
    guidance: "Lihat pola jangka panjang, bukan satu momen. Populer belum tentu berintegritas.",
    order: 12,
  },
];
