import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import "../globals.css";
import { Logo } from "@/components/brand/logo";
import { PreviewBanner } from "@/components/layout/preview-banner";
import { QuickExitButton } from "@/components/layout/quick-exit-button";
import { getSiteSettings } from "@/lib/content";
import { fontVariables } from "@/lib/fonts";
import { baseMetadata } from "@/lib/seo";
import { IS_PAGES_PREVIEW } from "@/lib/site";

/**
 * ROOT LAYOUT TERPISAH untuk area "Lapor Penyalahgunaan" (ADR-004, ADR-005, ADR-010).
 * - Tidak ada analytics, embed, atau skrip pihak ketiga.
 * - Membaca header → route dirender dinamis sehingga CSP nonce dari src/proxy.ts berlaku.
 * - Karena root layout berbeda, navigasi masuk/keluar area ini selalu full page load.
 * - Tautan keluar memakai <Link prefetch={false}> — tidak ada prefetch dari area ini.
 */
export const metadata: Metadata = baseMetadata;
export const viewport: Viewport = { themeColor: "#0A1426" };

export default async function SecureLayout({ children }: { children: React.ReactNode }) {
  // opt-in dynamic rendering (nonce diterapkan otomatis oleh Next.js).
  // Pratinjau GitHub Pages = static export → tanpa nonce (tidak ada proxy/CSP server).
  if (!IS_PAGES_PREVIEW) await headers();
  const site = await getSiteSettings();

  return (
    <html lang="id" className={fontVariables}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#konten"
          className="sr-only z-50 rounded-md bg-gold px-4 py-2 font-semibold text-navy focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Lewati ke konten utama
        </a>
        <PreviewBanner />
        <header className="tone-navy border-b border-white/10 bg-navy">
          <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-4 px-4 sm:px-6">
            <QuickExitButton url={site.quickExitUrl} />
            <Link href="/" prefetch={false} aria-label="ATTACK — beranda">
              <Logo width={130} />
            </Link>
          </div>
        </header>
        <main id="konten" className="flex-1 bg-white text-navy">
          {children}
        </main>
        <footer className="tone-navy bg-navy-900 py-6 text-center text-xs text-neutral-300">
          Halaman ini tidak memuat pelacak, tidak menyimpan cookie, dan tidak mengirim isian Anda ke
          mana pun.
        </footer>
      </body>
    </html>
  );
}
