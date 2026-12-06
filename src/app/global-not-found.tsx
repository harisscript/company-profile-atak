import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";

/** 404 untuk URL yang tidak cocok dengan route mana pun (diperlukan karena ada 2 root layout). */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Halaman tidak ditemukan | ATTACK",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="id" className={fontVariables}>
      <body className="tone-navy flex min-h-dvh items-center bg-navy text-white">
        <main className="mx-auto max-w-xl space-y-5 px-6">
          <p className="text-eyebrow font-semibold text-gold uppercase">404</p>
          <h1 className="text-4xl font-extrabold uppercase">Halaman tidak ditemukan</h1>
          <p className="text-white/80">
            Halaman yang Anda cari belum tersedia atau sudah dipindahkan.
          </p>
          <Link
            href="/"
            className="inline-flex h-11 items-center rounded-md bg-red px-5 text-sm font-semibold tracking-wide text-white uppercase hover:bg-red-700"
          >
            Kembali ke Home
          </Link>
        </main>
      </body>
    </html>
  );
}
