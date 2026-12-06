import type { Metadata } from "next";
import { SITE_URL } from "./site";

const SITE_NAME = "ATTACK";
const DEFAULT_TITLE = "ATTACK — Integritas bukan jargon, tetapi standar kepemimpinan publik";
const DEFAULT_DESCRIPTION =
  "ATTACK (Aksi Talenta Anti Korupsi) adalah gerakan edukasi publik untuk kepemimpinan bersih, berintegritas, dan anti-korupsi.";

/** Metadata dasar untuk root layout */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: `%s | ${SITE_NAME}` },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: { type: "website", locale: "id_ID", siteName: SITE_NAME, url: "/" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false, email: false, address: false },
  alternates: { canonical: "/" },
};

/** Metadata konsisten per halaman (dokumen 05 §4.1) */
export function buildMetadata({
  title,
  description,
  path,
  noIndex,
  type = "website",
}: {
  title: string;
  description?: string;
  path: string;
  noIndex?: boolean;
  type?: "website" | "article";
}): Metadata {
  return {
    title,
    description: description ?? DEFAULT_DESCRIPTION,
    alternates: { canonical: path },
    openGraph: { title, description: description ?? DEFAULT_DESCRIPTION, url: path, type },
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}
