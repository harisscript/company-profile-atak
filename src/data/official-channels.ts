import type { OfficialChannel } from "@/types";

/**
 * Kanal resmi pelaporan (rujukan — ATTACK tidak menerima laporan, ADR-004).
 * Diverifikasi 6 Des 2026 melalui pencarian web atas halaman resmi & pemberitaan.
 * Verifikasi ulang tiap 90 hari (build memberi peringatan otomatis).
 * Nomor kontak KPK sengaja tidak dicantumkan (sumber terakhir 2023) — arahkan ke situs resmi.
 */
export const officialChannels: OfficialChannel[] = [
  {
    id: "kanal-kpk",
    institution: "Komisi Pemberantasan Korupsi (KPK)",
    channelName: "KPK Whistleblower's System (KWS)",
    scope:
      "Dugaan tindak pidana korupsi: suap, gratifikasi, penggelapan, penyalahgunaan wewenang yang merugikan keuangan negara.",
    url: "https://kws.kpk.go.id",
    otherContacts: ["Informasi layanan: kpk.go.id/id/layanan/pengaduan-masyarakat"],
    anonymousSupported: true,
    lastVerifiedAt: "2026-12-06",
    order: 1,
  },
  {
    id: "kanal-lapor",
    institution: "LAPOR! — SP4N (Sistem Pengelolaan Pengaduan Pelayanan Publik Nasional)",
    channelName: "Layanan Aspirasi dan Pengaduan Online Rakyat",
    scope:
      "Pengaduan pelayanan publik di kementerian, lembaga, dan pemerintah daerah, termasuk pungutan liar dalam layanan.",
    url: "https://www.lapor.go.id",
    otherContacts: ["SMS 1708"],
    anonymousSupported: true,
    lastVerifiedAt: "2026-12-06",
    order: 2,
  },
  {
    id: "kanal-ombudsman",
    institution: "Ombudsman Republik Indonesia",
    channelName: "Pengaduan Maladministrasi",
    scope:
      "Maladministrasi pelayanan publik: penundaan berlarut, penyalahgunaan wewenang, permintaan imbalan, penyimpangan prosedur.",
    url: "https://ombudsman.go.id/pengaduan",
    otherContacts: ["Call center 137", "Tidak dipungut biaya"],
    anonymousSupported: false,
    lastVerifiedAt: "2026-12-06",
    order: 3,
  },
  {
    id: "kanal-lpsk",
    institution: "Lembaga Perlindungan Saksi dan Korban (LPSK)",
    channelName: "Permohonan Perlindungan",
    scope:
      "Perlindungan bagi pelapor, saksi, dan korban yang menghadapi ancaman karena keterangannya.",
    url: "https://www.lpsk.go.id",
    otherContacts: ["Call center 148"],
    anonymousSupported: false,
    lastVerifiedAt: "2026-12-06",
    order: 4,
  },
];
