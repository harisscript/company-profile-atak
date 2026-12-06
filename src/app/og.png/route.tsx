import { getOrganization } from "@/lib/content";
import { renderOgImage } from "@/lib/og";

/**
 * OG image default di URL tetap `/og.png` (dokumen 05 §4.4): logo + core message.
 * Sengaja route biasa, bukan file `opengraph-image`: halaman yang menyetel `openGraph` sendiri
 * (lewat buildMetadata) menimpa gambar warisan layout, sehingga URL default harus stabil
 * agar bisa dirujuk eksplisit dari src/lib/seo.ts. Dirender sekali saat build.
 */
export const dynamic = "force-static";

export async function GET() {
  const org = await getOrganization();
  return renderOgImage({ title: org.brandCore.coreMessage.replace(/\.$/, "") });
}
