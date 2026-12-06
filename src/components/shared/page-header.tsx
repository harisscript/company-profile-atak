import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/shared/json-ld";
import { SITE_URL } from "@/lib/site";

export type Crumb = { label: string; href: string };

/**
 * Header halaman: band navy + garis aksen merah-emas di kiri (pola slide Brand Strategy),
 * breadcrumb + JSON-LD BreadcrumbList (dokumen 05 §4.3).
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs: Crumb[];
  children?: React.ReactNode;
}) {
  const all = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <section className="tone-navy bg-dots relative overflow-hidden bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 md:pt-14 md:pb-20 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1 text-xs text-neutral-300">
            {all.map((c, i) => {
              const last = i === all.length - 1;
              return (
                <li key={c.href} className="flex items-center gap-1">
                  {last ? (
                    <span aria-current="page" className="text-white">
                      {c.label}
                    </span>
                  ) : (
                    <Link href={c.href} className="hover:text-gold">
                      {c.label}
                    </Link>
                  )}
                  {!last && <ChevronRight aria-hidden="true" className="size-3" />}
                </li>
              );
            })}
          </ol>
        </nav>
        <div className="relative max-w-3xl border-l-4 border-red pl-5 md:pl-6">
          <span aria-hidden="true" className="absolute top-0 -left-1 h-1/2 w-1 bg-gold" />
          {eyebrow && (
            <p className="mb-3 text-eyebrow font-semibold text-gold uppercase">{eyebrow}</p>
          )}
          <h1 className="text-3xl font-extrabold uppercase md:text-5xl">{title}</h1>
          {description && <p className="mt-4 text-lg text-white/80">{description}</p>}
          {children}
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: `${SITE_URL}${c.href === "/" ? "" : c.href}`,
          })),
        }}
      />
    </section>
  );
}
