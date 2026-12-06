/* eslint-disable @next/next/no-img-element -- next/og (Satori) hanya mengenal <img>, bukan next/image */
import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_URL } from "./site";

/**
 * Renderer OG image bersama (dokumen 05 §4.4). Dipakai oleh semua file `opengraph-image.tsx`.
 * - Navy #0A1426 + panah merah-emas resmi + logo full color (lebar 320px ≥ 120px).
 * - Eyebrow emas (kategori) + judul kapital. Dirender saat build (SSG) dengan font lokal.
 * - Guardrail: TIDAK ada foto tokoh/kandidat — hanya teks, logo, dan key visual.
 *
 * Font SEMENTARA Montserrat (OFL, src/assets/fonts) — ganti bersama src/lib/fonts.ts saat font
 * resmi dikonfirmasi. next/og hanya menerima TTF/OTF/WOFF (bukan WOFF2).
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const NAVY = "#0A1426";
const RED = "#E3121B";
const GOLD = "#F5B400";

const dataUri = (buf: Buffer) => `data:image/png;base64,${buf.toString("base64")}`;

// Dibaca sekali di module scope (nilai tidak bergantung pada request).
// Path ditulis literal agar file tracing hanya menyertakan file ini, bukan seluruh proyek.
const [montserrat700, montserrat800, logo, kv] = await Promise.all([
  readFile(join(process.cwd(), "src/assets/fonts/montserrat-latin-700-normal.woff")),
  readFile(join(process.cwd(), "src/assets/fonts/montserrat-latin-800-normal.woff")),
  readFile(join(process.cwd(), "public/brand/logo-horizontal-on-dark@2x.png")),
  readFile(join(process.cwd(), "src/assets/og/kv-arrow.png")),
]);
const LOGO_SRC = dataUri(logo);
const KV_SRC = dataUri(kv);
const HOST = new URL(SITE_URL).host.replace(/^www\./, "");

/** Potong judul panjang di batas kata agar tetap utuh maknanya (maks ±110 karakter) */
export function clampTitle(title: string, max = 110): string {
  const t = title.trim().replace(/\s+/g, " ");
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:—-]+$/, "")}…`;
}

function titleSize(len: number): number {
  if (len <= 40) return 68;
  if (len <= 70) return 56;
  return 46;
}

export function renderOgImage({ eyebrow, title }: { eyebrow?: string; title: string }) {
  const text = clampTitle(title).toUpperCase();
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: NAVY,
        color: "#FFFFFF",
        fontFamily: "Montserrat",
      }}
    >
      {/* Key visual: panah merah-emas naik ke kanan atas, pangkalnya keluar bingkai */}
      <img
        src={KV_SRC}
        width={600}
        height={482}
        alt=""
        style={{ position: "absolute", right: 8, bottom: -70, opacity: 0.9 }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 820,
          height: "100%",
          padding: "64px 0 56px 72px",
        }}
      >
        <img src={LOGO_SRC} width={320} height={90} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          {eyebrow && (
            <div
              style={{
                display: "flex",
                color: GOLD,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 3,
                textTransform: "uppercase",
                marginBottom: 20,
              }}
            >
              {eyebrow}
            </div>
          )}
          <div
            style={{
              display: "flex",
              fontSize: titleSize(text.length),
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: -0.5,
            }}
          >
            {text}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", width: 72, height: 8, background: RED }} />
          <div style={{ display: "flex", fontSize: 22, fontWeight: 700, color: "#C9CED8" }}>
            {HOST}
          </div>
        </div>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: "Montserrat", data: montserrat700, weight: 700, style: "normal" },
        { name: "Montserrat", data: montserrat800, weight: 800, style: "normal" },
      ],
    },
  );
}
