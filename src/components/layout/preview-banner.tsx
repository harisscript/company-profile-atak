import { IS_PAGES_PREVIEW } from "@/lib/site";

/**
 * Pita penanda di build PRATINJAU GitHub Pages — mencegah pratinjau dikira situs resmi.
 * Tidak dirender sama sekali di build produksi.
 */
export function PreviewBanner() {
  if (!IS_PAGES_PREVIEW) return null;
  return (
    <div role="note" className="bg-gold px-4 py-2 text-center text-sm font-semibold text-navy">
      PRATINJAU — bukan situs resmi ATTACK. Konten, formulir, dan perlindungan keamanan belum final.
    </div>
  );
}
