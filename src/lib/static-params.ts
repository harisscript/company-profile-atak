import { IS_PAGES_PREVIEW } from "./site";

/**
 * Static export (pratinjau GitHub Pages) menolak route dinamis tanpa satu pun parameter.
 * Saat koleksi masih kosong, pratinjau memakai satu slug placeholder yang berujung 404
 * (halaman memanggil notFound()). Build produksi tidak terpengaruh: daftar kosong tetap kosong.
 */
export const PREVIEW_PLACEHOLDER_SLUG = "belum-ada-konten";

export function slugParams(slugs: string[]): { slug: string }[] {
  if (slugs.length === 0 && IS_PAGES_PREVIEW) return [{ slug: PREVIEW_PLACEHOLDER_SLUG }];
  return slugs.map((slug) => ({ slug }));
}
