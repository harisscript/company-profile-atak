/**
 * Smoke test semua route + audit aksesibilitas (dokumen 04 §8: WCAG 2.2 AA; dokumen 05 §5).
 * - Semua URL di sitemap.xml + route non-sitemap: status, satu <h1>, lang="id", <title>,
 *   canonical, tanpa error konsol/JS, dan 0 pelanggaran axe-core (WCAG 2.0/2.1/2.2 A & AA)
 *   di viewport desktop (1280) & mobile (390).
 * - Berkas metadata (OG image, manifest, security.txt, robots) & 404 sungguhan.
 * - Uji keyboard: skip link, menu dropdown desktop, menu mobile (buka/Escape/fokus kembali).
 *
 * Jalankan terhadap server produksi lokal:
 *   npm run build && PORT=3123 npm start   (terminal lain)
 *   BASE_URL=http://localhost:3123 npm run test:smoke
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { chromium } from "playwright-core";

const BASE = process.env.BASE_URL ?? "http://localhost:3123";
const CHROME =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const AXE_SOURCE = readFileSync(
  createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
  "utf8",
);
const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const results = [];
const check = (name, ok, detail = "") => {
  results.push({ name, ok });
  if (!ok || process.env.VERBOSE)
    console.log(`${ok ? "✔" : "✖"} ${name}${detail ? ` — ${detail}` : ""}`);
};

// ---------- Daftar route ----------
const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const fromSitemap = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname,
);
const pages = [...new Set([...fromSitemap, "/lapor/latihan"])];
check(`sitemap.xml memuat ≥ 18 route`, fromSitemap.length >= 18, String(fromSitemap.length));

// ---------- Berkas metadata & 404 ----------
const expectFile = async (path, type, status = 200) => {
  const r = await fetch(`${BASE}${path}`);
  check(
    `${path} → ${status}${type ? ` ${type}` : ""}`,
    r.status === status && (!type || (r.headers.get("content-type") ?? "").includes(type)),
    `${r.status} ${r.headers.get("content-type")}`,
  );
};
await expectFile("/og.png", "image/png");
await expectFile("/manifest.webmanifest", "application/manifest+json");
await expectFile("/.well-known/security.txt", "text/plain");
await expectFile("/robots.txt", "text/plain");
await expectFile("/icons/icon-512.png", "image/png");
await expectFile("/halaman-yang-tidak-ada", null, 404);
await expectFile("/program/tidak-ada", null, 404);
await expectFile("/_styleguide", null, 404);

// ---------- Halaman ----------
const browser = await chromium.launch({ executablePath: CHROME, headless: true });
// bypassCSP hanya agar axe bisa disuntikkan; CSP sendiri diuji di privacy-audit.mjs
const VIEWPORTS = [
  { name: "desktop", viewport: { width: 1280, height: 900 } },
  { name: "mobile", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
];
const violationsSummary = new Map();

for (const vp of VIEWPORTS) {
  const context = await browser.newContext({ ...vp, bypassCSP: true, reducedMotion: "reduce" });
  for (const path of pages) {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    const res = await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
    const label = `[${vp.name}] ${path}`;

    if (vp.name === "desktop") {
      const meta = await page.evaluate(() => ({
        lang: document.documentElement.lang,
        h1: document.querySelectorAll("h1").length,
        title: document.title,
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "",
        ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute("content") ?? "",
      }));
      check(`${label} status 200`, res?.status() === 200, String(res?.status()));
      check(`${label} lang="id"`, meta.lang === "id");
      check(`${label} tepat satu <h1>`, meta.h1 === 1, String(meta.h1));
      check(`${label} <title> terisi`, meta.title.length > 5);
      check(`${label} canonical`, meta.canonical.length > 0);
      check(`${label} og:image`, meta.ogImage.length > 0);
    }
    check(`${label} tanpa error konsol/JS`, errors.length === 0, errors.join(" | ").slice(0, 300));

    await page.evaluate(AXE_SOURCE);
    const axe = await page.evaluate(
      (tags) => window.axe.run(document, { runOnly: { type: "tag", values: tags } }),
      AXE_TAGS,
    );
    const v = axe.violations;
    for (const x of v) {
      const key = `${x.id} (${x.impact})`;
      const list = violationsSummary.get(key) ?? [];
      list.push(
        `${label}: ${x.nodes
          .map((n) => n.target.join(" "))
          .slice(0, 3)
          .join(", ")}`,
      );
      violationsSummary.set(key, list);
    }
    check(`${label} axe WCAG 2.2 AA`, v.length === 0, v.map((x) => x.id).join(", "));
    await page.close();
  }
  await context.close();
}

// ---------- Keyboard ----------
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  const first = await page.evaluate(() => document.activeElement?.textContent?.trim());
  check("Keyboard: Tab pertama = skip link", /lewati ke konten/i.test(first ?? ""), first);
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  const inMain = await page.evaluate(() => !!document.activeElement?.closest("main"));
  check("Keyboard: skip link memindahkan fokus ke <main>", inMain);

  // Dropdown navigasi desktop: Enter membuka, ↓ masuk ke submenu, Escape menutup & fokus kembali
  const trigger = page.getByRole("button", { name: /tentang/i }).first();
  const expanded = (v) =>
    page
      .waitForFunction(
        ([sel, val]) => document.querySelector(sel)?.getAttribute("aria-expanded") === val,
        ['[data-slot="navigation-menu-trigger"]', v],
        { timeout: 2000 },
      )
      .then(
        () => true,
        () => false,
      );
  await trigger.focus();
  await page.keyboard.press("Enter");
  const opened = await expanded("true");
  await page.keyboard.press("ArrowDown");
  const inSubmenu = await page.evaluate(() => document.activeElement?.tagName === "A");
  await page.keyboard.press("Escape");
  const closed = await expanded("false");
  const back = await page.evaluate(
    () => document.activeElement?.getAttribute("data-slot") === "navigation-menu-trigger",
  );
  check(
    "Keyboard: dropdown Tentang (Enter buka, ↓ ke submenu, Escape tutup, fokus kembali)",
    opened && inSubmenu && closed && back,
    JSON.stringify({ opened, inSubmenu, closed, back }),
  );

  // Fokus terlihat (outline/ring) pada elemen berikutnya yang dicapai lewat Tab
  await trigger.focus();
  await page.keyboard.press("Tab");
  const ring = await page.evaluate(() => {
    const s = getComputedStyle(document.activeElement);
    return s.outlineStyle !== "none" || s.boxShadow !== "none";
  });
  check("Keyboard: focus ring terlihat", ring);
  await context.close();

  const mctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const m = await mctx.newPage();
  await m.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const menuBtn = m.getByRole("button", { name: "Buka menu" });
  await menuBtn.focus();
  await m.keyboard.press("Enter");
  const dialog = m.getByRole("dialog");
  const dialogOpen = await dialog.isVisible();
  const focusInDialog = await m.evaluate(() => !!document.activeElement?.closest("[role=dialog]"));
  await m.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  const focusBack = await m.evaluate(
    () => document.activeElement?.getAttribute("aria-label") === "Buka menu",
  );
  check(
    "Keyboard: menu mobile buka, fokus terjebak di dialog, Escape menutup & fokus kembali",
    dialogOpen && focusInDialog && focusBack,
    JSON.stringify({ dialogOpen, focusInDialog, focusBack }),
  );
  await mctx.close();

  // /lapor: Tab pertama harus mencapai skip link / tombol keluar cepat
  const lctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const l = await lctx.newPage();
  await l.goto(`${BASE}/lapor`, { waitUntil: "networkidle" });
  await l.keyboard.press("Tab");
  const lFirst = await l.evaluate(() => document.activeElement?.textContent?.trim());
  check("Keyboard /lapor: Tab pertama = skip link", /lewati ke konten/i.test(lFirst ?? ""), lFirst);
  await l.keyboard.press("Tab");
  const exit = await l.evaluate(() => document.activeElement?.textContent?.trim());
  check("Keyboard /lapor: tombol keluar cepat dapat dijangkau", /keluar/i.test(exit ?? ""), exit);
  await lctx.close();
}

await browser.close();

if (violationsSummary.size) {
  console.log("\nRingkasan pelanggaran axe:");
  for (const [k, list] of violationsSummary) {
    console.log(`- ${k}: ${list.length} halaman`);
    for (const s of list.slice(0, 4)) console.log(`    ${s}`);
  }
}
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} pemeriksaan lulus`);
process.exit(failed ? 1 : 0);
