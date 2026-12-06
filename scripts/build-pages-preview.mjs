/**
 * Build PRATINJAU untuk GitHub Pages — BUKAN build produksi.
 *
 *   npm run build:pages-preview        → hasil di ./out-pages
 *
 * GitHub Pages hanya menyajikan file statis, jadi build ini memakai static export di subpath
 * /company-profile-atak. Dua file server yang tidak didukung static export DIPINDAHKAN SEMENTARA
 * selama build lalu SELALU dikembalikan (juga saat gagal/Ctrl+C):
 *   - src/proxy.ts   → CSP nonce /lapor (pratinjau tanpa header keamanan server)
 *   - src/app/api    → /api/health (khusus Docker)
 * Situs pratinjau: noindex, robots Disallow, pita "PRATINJAU", analytics mati.
 * Catatan: build ini menimpa folder .next — jalankan `npm run build` lagi sebelum `npm start`.
 */
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "out-pages");
const BASE_PATH = process.env.PAGES_BASE_PATH ?? "/company-profile-atak";
const SITE_URL = process.env.PAGES_SITE_URL ?? `https://harisscript.github.io${BASE_PATH}`;
const STASH = ["src/proxy.ts", "src/app/api"];

const stashDir = mkdtempSync(path.join(tmpdir(), "attack-pages-stash-"));
const moved = [];
const restore = () => {
  for (const rel of moved.splice(0)) {
    renameSync(path.join(stashDir, path.basename(rel)), path.join(ROOT, rel));
  }
  rmSync(stashDir, { recursive: true, force: true });
};
for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    restore();
    process.exit(130);
  });
}

try {
  for (const rel of STASH) {
    if (!existsSync(path.join(ROOT, rel))) continue;
    renameSync(path.join(ROOT, rel), path.join(stashDir, path.basename(rel)));
    moved.push(rel);
  }
  execFileSync("npx", ["next", "build"], {
    cwd: ROOT,
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_TELEMETRY_DISABLED: "1",
      NEXT_PUBLIC_PAGES_PREVIEW: "1",
      NEXT_PUBLIC_BASE_PATH: BASE_PATH,
      NEXT_PUBLIC_SITE_URL: SITE_URL,
      NEXT_PUBLIC_ANALYTICS_URL: "",
      NEXT_PUBLIC_ANALYTICS_ID: "",
    },
  });
} finally {
  restore();
}

rmSync(OUT, { recursive: true, force: true });
cpSync(path.join(ROOT, "out"), OUT, { recursive: true });
rmSync(path.join(ROOT, "out"), { recursive: true, force: true });
// Tanpa .nojekyll, GitHub Pages membuang folder berawalan "_" (mis. /_next) dan ".well-known"
writeFileSync(path.join(OUT, ".nojekyll"), "");
if (!existsSync(path.join(OUT, "404.html"))) throw new Error("404.html tidak terbentuk");
console.log(`\n✔ Pratinjau siap di out-pages/ (${SITE_URL})`);
