import type { Metadata } from "next";
import { IS_PAGES_PREVIEW, SITE_URL } from "./site";

const SITE_NAME = "ATTACK";
const DEFAULT_TITLE = "ATTACK — Integritas bukan jargon, tetapi standar kepemimpinan publik";
const DEFAULT_DESCRIPTION =
  "ATTACK (Aksi Talenta Anti Korupsi) adalah wadah aktivitas edukasi publik untuk kepemimpinan bersih, berintegritas, dan anti-korupsi.";

/** OG image default (src/app/og.png/route.tsx) — ukuran sama dengan OG_SIZE di src/lib/og.tsx */
const DEFAULT_OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "ATTACK — Integritas bukan jargon, tetapi standar kepemimpinan publik",
};

/** Metadata dasar untuk root layout */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: `%s | ${SITE_NAME}` },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: SITE_NAME,
    url: "/",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [DEFAULT_OG_IMAGE] },
  formatDetection: { telephone: false, email: false, address: false },
  alternates: { canonical: "/" },
  // Pratinjau GitHub Pages tidak boleh diindeks mesin pencari
  ...(IS_PAGES_PREVIEW && { robots: { index: false, follow: false } }),
};

/**
 * Metadata konsisten per halaman (dokumen 05 §4.1).
 * `openGraph` halaman menimpa seluruh `openGraph` layout, jadi OG image default dipasang ulang
 * di sini. Halaman yang punya file `opengraph-image.tsx` sendiri WAJIB memberi
 * `ownOgImage: true` — gambar eksplisit akan menimpa file tersebut.
 */
export function buildMetadata({
  title,
  description,
  path,
  noIndex,
  type = "website",
  ownOgImage = false,
}: {
  title: string;
  description?: string;
  path: string;
  noIndex?: boolean;
  type?: "website" | "article";
  ownOgImage?: boolean;
}): Metadata {
  const desc = description ?? DEFAULT_DESCRIPTION;
  const images = ownOgImage ? undefined : [DEFAULT_OG_IMAGE];
  return {
    title,
    description: desc,
    alternates: { canonical: path },
    openGraph: { title, description: desc, url: path, type, ...(images && { images }) },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
      ...(images && { images }),
    },
    robots: noIndex || IS_PAGES_PREVIEW ? { index: false, follow: false } : undefined,
  };
}
