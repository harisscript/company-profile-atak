/**
 * QRIS donasi resmi (docs/referensi, tidak di-commit) → public/donasi/qris-attack.png.
 * Jalankan ulang bila ATTACK mengirim QRIS baru:  node scripts/build-qris-asset.mjs
 * Lalu perbarui `donation` di src/data/site.ts (merchant, NMID, dimensi, ukuran file).
 * Isi QR diverifikasi tests/unit/qris.test.ts (nama merchant, NMID, CRC, statis).
 */
import { mkdirSync, statSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = path.resolve("docs/referensi/Qris Rekening Bank ATAK.png");
const OUT = path.resolve("public/donasi/qris-attack.png");
mkdirSync(path.dirname(OUT), { recursive: true });

// Lebar 1200 px: modul QR tetap tajam (±10 px/modul) untuk dipindai dari layar maupun dicetak.
await sharp(SRC)
  .resize({ width: 1200, kernel: "nearest" })
  .png({ compressionLevel: 9, palette: true, colours: 64 })
  .toFile(OUT);

const m = await sharp(OUT).metadata();
console.log("✔ QRIS:", { width: m.width, height: m.height, sizeBytes: statSync(OUT).size });
