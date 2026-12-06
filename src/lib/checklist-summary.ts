/**
 * Ringkasan refleksi Cek Integritas Pemimpin (KALEIDOSKOP).
 * SENGAJA tanpa skor angka/peringkat — alat edukasi, bukan penilaian individu (dokumen 03 §7).
 */

export type Answer = "ya" | "tidak" | "belum_tahu";

export type Reflection = {
  tone: "positif" | "perlu_ditanya" | "kurang_informasi" | "belum_dijawab";
  title: string;
  message: string;
};

export function reflect(answers: (Answer | undefined)[]): Reflection {
  const total = answers.length;
  const answered = answers.filter(Boolean) as Answer[];
  const ya = answered.filter((a) => a === "ya").length;
  const tidak = answered.filter((a) => a === "tidak").length;
  const belumTahu = answered.filter((a) => a === "belum_tahu").length;

  if (answered.length < total) {
    return {
      tone: "belum_dijawab",
      title: "Belum lengkap",
      message: `${total - answered.length} pertanyaan belum dijawab.`,
    };
  }
  if (belumTahu * 2 >= total) {
    return {
      tone: "kurang_informasi",
      title: "Informasi belum cukup",
      message:
        "Sebagian besar informasi belum Anda ketahui. Telusuri sumber publik resmi terlebih dahulu sebelum menarik kesimpulan.",
    };
  }
  if (tidak > 0) {
    return {
      tone: "perlu_ditanya",
      title: "Ada yang perlu ditanyakan",
      message:
        "Ada hal yang belum sesuai harapan. Cari penjelasan resmi dan ajukan pertanyaan terbuka — jangan menyimpulkan dari satu sumber.",
    };
  }
  if (ya === total) {
    return {
      tone: "positif",
      title: "Sinyal positif",
      message:
        "Informasi publik yang Anda temukan menunjukkan sinyal positif. Tetap ikuti perkembangan dari waktu ke waktu.",
    };
  }
  return {
    tone: "kurang_informasi",
    title: "Sebagian sudah jelas",
    message: "Beberapa hal sudah jelas, sebagian lain masih perlu ditelusuri dari sumber resmi.",
  };
}
