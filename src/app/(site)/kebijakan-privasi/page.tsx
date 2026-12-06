import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Kebijakan Privasi",
  description: "Bagaimana situs ATTACK memperlakukan data pengunjung.",
  path: "/kebijakan-privasi",
});

/**
 * DRAF — menjelaskan perilaku teknis situs yang SUDAH diterapkan (dokumen 05 §3).
 * Wajib direview penasihat hukum ATTACK (UU PDP No. 27/2022) sebelum rilis publik.
 */
export default function KebijakanPrivasiPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privasi"
        title="Kebijakan Privasi"
        crumbs={[{ label: "Kebijakan Privasi", href: "/kebijakan-privasi" }]}
      />
      <Section tone="light">
        <div className="mx-auto max-w-[68ch] space-y-8 text-neutral-800">
          <Alert className="border-warning/40 bg-warning/5">
            <AlertDescription>
              Draf — menunggu review hukum. Isi menjelaskan cara kerja teknis situs saat ini.
            </AlertDescription>
          </Alert>

          <section className="space-y-3">
            <h2 className="text-xl font-extrabold text-navy">Prinsip kami</h2>
            <p>
              Situs ini tidak memiliki akun pengguna, tidak menyimpan data pribadi pengunjung di
              server, dan tidak memuat pelacak iklan pihak ketiga.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-extrabold text-navy">Statistik kunjungan</h2>
            <p>
              Bila diaktifkan, kami memakai analitik yang di-host sendiri dan tidak memakai cookie
              untuk menghitung kunjungan halaman secara agregat. Alamat IP tidak disimpan. Statistik
              ini tidak pernah dijalankan di halaman Lapor Penyalahgunaan.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-extrabold text-navy">Formulir pendaftaran</h2>
            <p>
              Pendaftaran relawan, kelas, kemitraan, dan newsletter dilakukan melalui formulir
              penyedia pihak ketiga yang dibuka di tab baru. Setiap tombol pendaftaran menjelaskan
              data yang diminta. Data tersebut diproses oleh penyedia formulir dan hanya diakses tim
              ATTACK yang berwenang untuk keperluan yang disebutkan.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-extrabold text-navy">Halaman Lapor Penyalahgunaan</h2>
            <p>
              Halaman <code>/lapor</code> tidak memuat skrip pihak ketiga, tidak menyetel cookie,
              tidak menyimpan isian di perangkat atau server, dan tidak dicatat dalam log akses
              server kami. ATTACK tidak menerima laporan kasus; halaman ini merujuk ke kanal resmi
              yang berwenang.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-extrabold text-navy">Log server</h2>
            <p>
              Log server kami tidak mencatat alamat IP, jenis peramban, situs asal, maupun parameter
              URL, dan disimpan untuk waktu terbatas demi keperluan operasional.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-extrabold text-navy">Data pengurus dan narasumber</h2>
            <p>
              Nama, foto, biografi, dan afiliasi pengurus atau narasumber hanya ditampilkan
              berdasarkan persetujuan tertulis yang bersangkutan.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-extrabold text-navy">Hak Anda</h2>
            <p>
              Sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi, Anda dapat
              meminta akses, perbaikan, atau penghapusan data pribadi Anda yang kami kelola melalui
              halaman Kontak.
            </p>
          </section>
        </div>
      </Section>
    </>
  );
}
