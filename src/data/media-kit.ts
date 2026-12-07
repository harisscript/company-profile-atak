import type { MediaKit } from "@/types";

/**
 * Media kit — docs/planning/03-sitemap-spesifikasi-halaman.md §9.
 * Boilerplate DISUSUN dari kalimat resmi (pernyataan identitas, positioning, purpose) —
 * KONFIRMASI ke Tim Komunikasi sebelum R1.
 * `logos` sengaja kosong di sini: daftar file logo resmi dibangun otomatis oleh getMediaKit()
 * dari src/lib/brand-assets.generated.ts (hasil scripts/build-brand-assets.mjs).
 */
export const mediaKit: MediaKit = {
  boilerplate:
    "ATTACK (Aksi Talenta Anti Korupsi) adalah kumpulan Aparatur Negara yang peduli pada peningkatan integritas untuk tata kelola yang lebih baik demi tercapainya kesejahteraan rakyat. ATTACK adalah wadah aktivitas edukasi publik untuk kepemimpinan bersih, berintegritas, dan anti-korupsi, yang bertujuan menguatkan literasi publik agar masyarakat memiliki standar dalam menilai pemimpin. ATTACK bukan lembaga penegak hukum, bukan lembaga investigasi kasus, dan bukan alat kampanye politik.",
  logos: [],
  logoRulesSummary: [
    "Gunakan hanya file logo resmi; jangan mengetik ulang wordmark.",
    "Versi full color untuk latar navy, versi putih untuk latar gelap, versi gelap untuk latar terang.",
    "Beri ruang kosong di sekeliling logo minimal setinggi huruf “A” pada logotype.",
    "Lebar minimum 120 px (digital) atau 25 mm (cetak).",
    "Jangan mengubah warna, memutar, meregangkan, menambah bayangan/glow, atau menaruh logo di latar ramai/kontras rendah.",
  ],
  colorPalette: [
    { name: "Navy Gelap", hex: "#0A1426", meaning: "Ketegasan & kredibilitas", ratio: 55 },
    { name: "Putih", hex: "#FFFFFF", meaning: "Transparansi & kebersihan", ratio: 20 },
    { name: "Merah", hex: "#E3121B", meaning: "Keberanian & urgensi", ratio: 15 },
    { name: "Emas", hex: "#F5B400", meaning: "Optimisme & arah perubahan", ratio: 10 },
  ],
  officialPhotos: [],
  spokespersonIds: [],
  mediaContact: {},
  mediaFaqIds: [],
};
