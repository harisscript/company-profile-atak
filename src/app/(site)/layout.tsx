import type { Metadata, Viewport } from "next";
import "../globals.css";
import { Analytics } from "@/components/layout/analytics";
import { JoinCtaBand } from "@/components/layout/join-cta-band";
import { PreviewBanner } from "@/components/layout/preview-banner";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader, SkipLink } from "@/components/layout/site-header";
import { TooltipProvider } from "@/components/ui/tooltip";
import { fontVariables } from "@/lib/fonts";
import { baseMetadata } from "@/lib/seo";

/**
 * Root layout untuk seluruh halaman publik.
 * Area /lapor memakai root layout TERPISAH ((secure)/layout.tsx) → berpindah ke sana selalu
 * memicu full page load, sehingga analytics & CSP longgar dari dokumen ini tidak terbawa (ADR-010).
 */
export const metadata: Metadata = baseMetadata;

export const viewport: Viewport = { themeColor: "#0A1426", colorScheme: "dark light" };

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={fontVariables}>
      <body className="flex min-h-dvh flex-col">
        <SkipLink />
        <PreviewBanner />
        <TooltipProvider>
          <SiteHeader />
          <main id="konten" className="flex-1">
            {children}
          </main>
          <JoinCtaBand />
          <SiteFooter />
        </TooltipProvider>
        <Analytics />
      </body>
    </html>
  );
}
