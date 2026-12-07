import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { getLegalDocuments, getNavigation, getOrganization, getSiteSettings } from "@/lib/content";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Tentang",
    links: [
      { label: "Tentang ATTACK", href: "/tentang" },
      { label: "Manifesto", href: "/tentang/manifesto" },
      { label: "Struktur Organisasi", href: "/tentang/struktur" },
      { label: "Legalitas", href: "/tentang/legalitas" },
      { label: "Transparansi", href: "/transparansi" },
    ],
  },
  {
    title: "Konten",
    links: [
      { label: "Program", href: "/program" },
      { label: "Artikel", href: "/artikel" },
      { label: "Data & Insight", href: "/data-insight" },
      { label: "Kampanye", href: "/kampanye" },
      { label: "Media & Publikasi", href: "/media" },
    ],
  },
];

export async function SiteFooter() {
  const [site, org, legal, footerNav] = await Promise.all([
    getSiteSettings(),
    getOrganization(),
    getLegalDocuments(),
    getNavigation("footer"),
  ]);
  const nib = legal.find((d) => d.type === "nib");
  const actionLinks = footerNav.filter((n) =>
    ["/cek-integritas-pemimpin", "/lapor", "/kontak", "/kebijakan-privasi"].includes(n.href),
  );
  const a = org.address;

  return (
    <footer className="tone-navy border-t border-white/10 bg-navy-900 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <Logo width={150} className="-ml-[0.25em]" />
          <p className="text-sm text-neutral-300">{org.brandCore.positioningStatement}</p>
          <address className="text-sm text-neutral-300 not-italic">
            {org.legalName}
            <br />
            {a.street}, {a.village}, {a.district}
            <br />
            {a.city}, {a.province} {a.postalCode}
          </address>
          {nib && <p className="text-xs text-neutral-300">NIB {nib.documentNumber}</p>}
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="mb-4 text-eyebrow font-semibold text-gold uppercase">{col.title}</h2>
            <ul className="space-y-2 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/80 hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <nav aria-label="Aksi">
          <h2 className="mb-4 text-eyebrow font-semibold text-gold uppercase">Aksi</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/gabung" className="font-semibold text-white hover:text-gold">
                Gabung Aktivitas
              </Link>
            </li>
            {actionLinks.map((l) => (
              <li key={l.id}>
                <Link href={l.href} className="text-white/80 hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-neutral-300 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p className="font-semibold tracking-[0.12em] uppercase">
            Integritas. <span className="text-gold">Kepemimpinan Bersih.</span> Indonesia Bebas
            Korupsi.
          </p>
          <p>
            © {new Date().getFullYear()} {site.siteName} · {site.brandAttributes.join(". ")}.
          </p>
        </div>
      </div>
    </footer>
  );
}
