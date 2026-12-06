import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { KvArrow } from "@/components/brand/kv-arrow";
import { Button } from "@/components/ui/button";
import type { SiteSettings } from "@/types";

/** Hero sesuai mockup Brand Identity hal. 18 — copy dari siteSettings.hero (dapat diganti tanpa ubah kode) */
export function Hero({ hero }: { hero: SiteSettings["hero"] }) {
  const [before, after] = hero.headline.split(hero.highlight);
  return (
    <section className="tone-navy bg-dots relative isolate overflow-hidden bg-navy text-white">
      {/* siluet kota (dekoratif, ringan) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 300"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 -z-10 h-48 w-full text-navy-700 md:h-64"
      >
        <path
          fill="currentColor"
          d="M0 300V210h40v-40h30v60h40V120h50v110h30v-70h40v70h25V90h60v140h30V60h45v170h35v-90h40v90h30V150h55v80h40V40h50v190h30v-60h40v60h35V110h60v120h30v-80h45v80h40V180h40v120Z"
        />
      </svg>
      <KvArrow
        priority
        className="absolute -right-12 bottom-0 -z-10 h-auto w-[22rem] md:right-0 md:w-[38rem]"
      />

      <div className="mx-auto max-w-6xl px-4 pt-16 pb-24 sm:px-6 md:pt-24 md:pb-36 lg:px-8">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-display font-extrabold uppercase">
            {before}
            <span className="text-red">{hero.highlight}</span>
            {after}
          </h1>
          <p className="max-w-xl text-lg text-white/85 md:text-xl">{hero.subheadline}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild variant="brand" size="cta">
              <Link href={hero.primaryCta.href}>
                {hero.primaryCta.label}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline-light" size="cta">
              <Link href={hero.secondaryCta.href}>
                {hero.secondaryCta.label}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
