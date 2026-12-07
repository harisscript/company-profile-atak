import type { FaqItem } from "@/types";

/**
 * FAQ — jawaban disusun dari positioning resmi (dokumen 00) & perilaku situs yang sudah diterapkan.
 * ⚠️ DRAF — review Tim Komunikasi & hukum sebelum R2.
 */

const TS = "2026-12-06T00:00:00+07:00";
const base = { _type: "faq" as const, status: "published" as const, createdAt: TS, updatedAt: TS };

export const faqs: FaqItem[] = [
  {
    ...base,
    id: "faq-lapor-1",
    group: "lapor",
    question: "Apakah ATTACK menerima laporan dugaan korupsi?",
    answer:
      "Tidak. ATTACK adalah wadah aktivitas edukasi publik, bukan lembaga penegak hukum atau investigasi kasus. Halaman ini membantu Anda menyusun laporan dan menyampaikannya ke lembaga resmi yang berwenang.",
    order: 1,
  },
  {
    ...base,
    id: "faq-lapor-2",
    group: "lapor",
    question: "Ke mana saya harus melapor?",
    answer:
      "Dugaan tindak pidana korupsi ke KPK. Masalah pelayanan publik atau pungutan liar dalam layanan ke LAPOR! SP4N atau Ombudsman RI. Bila Anda membutuhkan perlindungan karena melapor, ajukan permohonan ke LPSK.",
    order: 2,
  },
  {
    ...base,
    id: "faq-lapor-3",
    group: "lapor",
    question: "Apakah isian latihan laporan disimpan atau dikirim ATTACK?",
    answer:
      "Tidak. Semua isian diproses hanya di perangkat Anda. Halaman ini tidak memakai cookie, tidak menyimpan data di browser, dan tidak mengirim apa pun ke server kami.",
    order: 3,
  },
  {
    ...base,
    id: "faq-lapor-4",
    group: "lapor",
    question: "Bolehkah saya melapor tanpa menyebut identitas?",
    answer:
      "Kebijakan anonimitas berbeda di setiap lembaga. Periksa ketentuan di situs resmi kanal yang Anda tuju sebelum mengirim laporan.",
    order: 4,
  },
  {
    ...base,
    id: "faq-lapor-5",
    group: "lapor",
    question: "Bagaimana jika saya merasa terancam setelah melapor?",
    answer:
      "Pelapor dapat mengajukan permohonan perlindungan kepada LPSK. Simpan bukti ancaman dan nomor registrasi laporan Anda di tempat yang aman.",
    order: 5,
  },
  {
    ...base,
    id: "faq-kaleidoskop-1",
    group: "kaleidoskop",
    question: "Apakah ATTACK menilai atau memeringkat pemimpin tertentu?",
    answer:
      "Tidak. Cek Integritas Pemimpin adalah alat bantu edukasi agar setiap warga dapat membaca informasi publik secara mandiri. ATTACK tidak menilai, mendukung, atau menolak individu, kandidat, maupun partai.",
    order: 1,
  },
  {
    ...base,
    id: "faq-kaleidoskop-2",
    group: "kaleidoskop",
    question: "Apakah jawaban saya disimpan?",
    answer:
      "Tidak. Jawaban hanya ada di browser Anda selama halaman dibuka. Kami hanya menghitung jumlah pemakaian alat ini secara anonim, tanpa isi jawaban.",
    order: 2,
  },
];
