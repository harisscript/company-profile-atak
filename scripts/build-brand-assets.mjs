/**
 * Konversi aset brand resmi (docs/referensi/LOGO & VEKTOR, tidak di-commit) → public/brand.
 * Jalankan ulang bila Brand Guardian mengirim revisi:  node scripts/build-brand-assets.mjs
 *
 * Catatan: nama file sumber tidak konsisten ("terang"/"gelap" berarti latar untuk horizontal &
 * logogram, tetapi terbalik untuk vertikal) — pemetaan di bawah berdasarkan ISI file.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = path.resolve("docs/referensi/LOGO & VEKTOR");
const OUT = path.resolve("public/brand");
const DL = path.join(OUT, "download");
mkdirSync(DL, { recursive: true });

/** [nama keluaran, file sumber, lebar web 1x] */
const LOGOS = [
  ["logo-horizontal-on-dark", "logo ATTACK horizontal gelap.png", 400],
  ["logo-horizontal-on-light", "Logo ATTACK horizontal terang.png", 400],
  ["logo-stacked-on-dark", "Logo ATTACK vertikal terang.png", 320],
  ["logo-stacked-on-light", "Logo ATTACK vertikal gelap.png", 320],
  ["logo-symbol-on-dark", "Logo gram ATTACK gelap .png", 256],
  ["logo-symbol-on-light", "Logo gram ATTACK terang.png", 256],
];
const MONO = [
  ["logo-stacked-mono-white", "LOGO MONOCROME/1.png"],
  ["logo-stacked-mono-black", "LOGO MONOCROME/2.png"],
  ["logo-symbol-mono-black", "LOGO MONOCROME/3.png"],
  ["logo-symbol-mono-white", "LOGO MONOCROME/4.png"],
  ["logo-horizontal-mono-black", "LOGO MONOCROME/5.png"],
  ["logo-horizontal-mono-white", "LOGO MONOCROME/6.png"],
];

const trimmed = (file) => sharp(path.join(SRC, file)).trim({ threshold: 1 }).toBuffer();
const manifest = {};

for (const [name, file, width] of LOGOS) {
  const buf = await trimmed(file);
  const meta = await sharp(buf).metadata();
  for (const [suffix, w] of [
    ["", width],
    ["@2x", width * 2],
  ]) {
    await sharp(buf)
      .resize({ width: w })
      .png({ compressionLevel: 9, palette: true, quality: 90 })
      .toFile(path.join(OUT, `${name}${suffix}.png`));
  }
  manifest[name] = { width, height: Math.round((meta.height / meta.width) * width) };
}

// Unduhan media kit: PNG transparan resolusi tinggi (lebar 2000px)
for (const [name, file] of [...LOGOS, ...MONO]) {
  const buf = await trimmed(file);
  await sharp(buf)
    .resize({ width: 2000, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(path.join(DL, `${name}.png`));
  // Pratinjau ringan untuk grid media kit
  await sharp(buf)
    .resize({ width: 480 })
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toFile(path.join(DL, `${name}-preview.png`));
}

// Key visual: panah merah-emas resmi
const kv = path.join(SRC, "VEKTOR KV.png");
const kvBuf = await sharp(kv).trim({ threshold: 1 }).toBuffer();
const kvMeta = await sharp(kvBuf).metadata();
for (const w of [768, 1536]) {
  await sharp(kvBuf)
    .resize({ width: Math.min(w, kvMeta.width) })
    .webp({ quality: 82, alphaQuality: 90 })
    .toFile(path.join(OUT, `kv-arrow-${w}.webp`));
}
manifest.kv = { width: kvMeta.width, height: kvMeta.height };

// Key visual versi PNG untuk OG image (next/og tidak mendukung WebP)
mkdirSync(path.resolve("src/assets/og"), { recursive: true });
await sharp(kvBuf)
  .resize({ width: 720 })
  .png({ compressionLevel: 9 })
  .toFile(path.resolve("src/assets/og/kv-arrow.png"));

// Favicon, app icon & ikon Web App Manifest: logogram (versi latar gelap) di kotak navy.
// Ikon "maskable" memberi ruang aman 80% (logo ±56%) agar tidak terpotong mask Android.
mkdirSync(path.resolve("public/icons"), { recursive: true });
const symbol = await trimmed("Logo gram ATTACK gelap .png");
for (const [file, size, ratio = 0.74] of [
  ["src/app/icon.png", 512],
  ["src/app/apple-icon.png", 180],
  ["public/icons/icon-192.png", 192],
  ["public/icons/icon-512.png", 512],
  ["public/icons/icon-maskable-512.png", 512, 0.56],
]) {
  const inner = Math.round(size * ratio);
  const logo = await sharp(symbol)
    .resize({ width: inner, height: inner, fit: "inside" })
    .toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: "#0A1426" } })
    .composite([{ input: logo, gravity: "center" }])
    .png({ compressionLevel: 9 })
    .toFile(path.resolve(file));
}

// (manifest.json tidak lagi ditulis — dimensi ada di brand-assets.generated.ts)

// Dimensi untuk komponen <Logo> & <KvArrow> (file hasil generate — jangan diedit manual)
const downloads = {};
for (const [name] of [...LOGOS, ...MONO]) {
  const file = path.join(DL, `${name}.png`); // ukuran file unduhan (bukan pratinjau)
  const m = await sharp(file).metadata();
  downloads[name] = {
    width: m.width,
    height: m.height,
    sizeBytes: (await import("node:fs")).statSync(file).size,
  };
}
writeFileSync(
  path.resolve("src/lib/brand-assets.generated.ts"),
  `// File hasil generate oleh scripts/build-brand-assets.mjs — jangan diedit manual.\n` +
    `export const BRAND_ASSETS = ${JSON.stringify({ ...manifest, downloads }, null, 2)} as const;\n`,
);
console.log("✔ Aset brand dibuat:", manifest);
