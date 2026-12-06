import { getSiteSettings } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

/**
 * security.txt (RFC 9116) — dokumen 05 §3.4.
 * Dibuat sebagai route statis (bukan file di public/) agar domain (Canonical) mengikuti
 * NEXT_PUBLIC_SITE_URL dan `Expires` selalu ±1 tahun dari waktu build — tidak kedaluwarsa
 * diam-diam selama situs rutin di-build ulang.
 * Kontak: email resmi bila sudah diisi di src/data/site.ts; sementara memakai halaman Kontak.
 */
export const dynamic = "force-static";

const ONE_YEAR_MS = 365 * 24 * 60 * 60 * 1000;

export async function GET() {
  const { contact } = await getSiteSettings();
  const expires = new Date(Date.now() + ONE_YEAR_MS);
  expires.setUTCHours(0, 0, 0, 0);

  const lines = [
    "# Laporan kerentanan keamanan untuk situs ATTACK (Aksi Talenta Anti Korupsi).",
    "# Mohon jangan mengirim laporan dugaan korupsi lewat kanal ini — lihat /lapor.",
    `Contact: ${contact.email ? `mailto:${contact.email}` : `${SITE_URL}/kontak`}`,
    `Expires: ${expires.toISOString().replace(".000Z", "Z")}`,
    "Preferred-Languages: id, en",
    `Canonical: ${SITE_URL}/.well-known/security.txt`,
  ];

  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
