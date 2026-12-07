import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { getFeatureCards, getNavigation } from "@/lib/content";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";

/** Header sesuai mockup: logo · Home · Tentang · Program · Artikel · Data & Insight · Kampanye · Kontak · [Gabung Aktivitas] */
export async function SiteHeader() {
  const [nav, cards] = await Promise.all([getNavigation("header"), getFeatureCards()]);
  const cta = nav.find((n) => n.isCta);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/95 backdrop-blur supports-backdrop-filter:bg-navy/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link href="/" aria-label="ATTACK — beranda" className="-ml-[0.25em]">
          <Logo width={140} priority />
        </Link>
        <DesktopNav items={nav} />
        <div className="flex items-center gap-2">
          {cta && (
            <Button asChild variant="brand" size="cta" className="hidden sm:inline-flex">
              <Link href={cta.href}>
                {cta.label}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          )}
          <MobileNav items={cards} />
        </div>
      </div>
    </header>
  );
}

export function SkipLink() {
  return (
    <a
      href="#konten"
      className="sr-only z-50 rounded-md bg-gold px-4 py-2 font-semibold text-navy focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      Lewati ke konten utama
    </a>
  );
}
