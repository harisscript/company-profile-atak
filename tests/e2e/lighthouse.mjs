/**
 * Lighthouse pada halaman kunci (dokumen 05 §5: "Lighthouse ≥ 95").
 * Aksesibilitas, best practices, dan SEO WAJIB ≥ 95 (deterministik).
 * Performa hanya diperingatkan bila < 95: skor performa di runner CI bersama fluktuatif,
 * sehingga tidak dijadikan syarat lulus build.
 *
 *   BASE_URL=http://localhost:3123 npm run test:lighthouse
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const BASE = process.env.BASE_URL ?? "http://localhost:3123";
const LIGHTHOUSE = "lighthouse@13.7.0";
const PAGES = [
  "/",
  "/program/integrity-class",
  "/artikel",
  "/data-insight",
  "/cek-integritas-pemimpin",
  "/kampanye",
  "/lapor",
];
const STRICT = ["accessibility", "best-practices", "seo"];
const MIN = 0.95;

const dir = mkdtempSync(path.join(tmpdir(), "lh-"));
let failed = 0;
for (const p of PAGES) {
  const out = path.join(dir, "r.json");
  execFileSync(
    "npx",
    [
      "-y",
      LIGHTHOUSE,
      `${BASE}${p}`,
      "--quiet",
      "--chrome-flags=--headless=new --no-sandbox",
      "--only-categories=performance,accessibility,best-practices,seo",
      "--output=json",
      `--output-path=${out}`,
    ],
    { stdio: "ignore" },
  );
  const r = JSON.parse(readFileSync(out, "utf8"));
  const scores = Object.fromEntries(
    Object.values(r.categories).map((c) => [c.id, Math.round(c.score * 100)]),
  );
  const bad = STRICT.filter((k) => scores[k] < MIN * 100);
  const perfWarn = scores.performance < MIN * 100;
  if (bad.length) failed++;
  console.log(
    `${bad.length ? "✖" : perfWarn ? "⚠" : "✔"} ${p.padEnd(26)} ` +
      Object.entries(scores)
        .map(([k, v]) => `${k}:${v}`)
        .join(" "),
  );
}
rmSync(dir, { recursive: true, force: true });
console.log(failed ? `\n${failed} halaman di bawah ${MIN * 100}` : "\nSemua halaman lulus");
process.exit(failed ? 1 : 0);
