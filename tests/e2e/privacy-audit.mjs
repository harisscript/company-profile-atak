/**
 * Audit privasi & fungsi area aman (dokumen 03 §10 AC, dokumen 05 §5).
 * Jalankan terhadap server produksi lokal:
 *   npm run build && PORT=3123 npm start   (terminal lain)
 *   BASE_URL=http://localhost:3123 node tests/e2e/privacy-audit.mjs
 * Browser: Chrome terpasang (CHROME_PATH) atau Chromium Playwright.
 */
import { chromium } from "playwright-core";

const BASE = process.env.BASE_URL ?? "http://localhost:3123";
const CHROME =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const origin = new URL(BASE).origin;

const results = [];
const check = (name, ok, detail = "") => {
  results.push({ name, ok });
  console.log(`${ok ? "✔" : "✖"} ${name}${detail ? ` — ${detail}` : ""}`);
};

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const context = await browser.newContext();
const page = await context.newPage();

const external = [];
const cspErrors = [];
page.on("request", (r) => {
  const u = new URL(r.url());
  if (!["data:", "blob:"].includes(u.protocol) && u.origin !== origin) external.push(r.url());
});
page.on("console", (m) => {
  if (/Content Security Policy|Refused to/i.test(m.text())) cspErrors.push(m.text());
});

// ---------- /lapor/latihan ----------
const res = await page.goto(`${BASE}/lapor/latihan`, { waitUntil: "networkidle" });
const h = res.headers();
check("CSP nonce aktif", /nonce-/.test(h["content-security-policy"] ?? ""));
check("form-action 'none'", /form-action 'none'/.test(h["content-security-policy"] ?? ""));
check("Cache-Control no-store", (h["cache-control"] ?? "").includes("no-store"));
check("Tanpa Set-Cookie", !("set-cookie" in h));
check(
  "Robots noindex",
  (await page.locator('meta[name="robots"]').getAttribute("content"))?.includes("noindex") ?? false,
);

// Interaksi: hydrate berjalan di bawah CSP ketat?
const requestsBefore = [];
page.on("request", (r) => requestsBefore.push(r.url()));
await page.selectOption("select", "Suap");
await page.getByLabel("Apa (What)").fill("Permintaan uang pelicin Rp15 juta untuk tender");
await page.getByLabel("Siapa (Who)").fill("Pejabat bagian pengadaan Dinas X (inisial AB)");
await page.waitForTimeout(300);
const preview = await page.locator("pre").innerText();
check(
  "JS berjalan (pratinjau draf ter-update)",
  preview.includes("Jenis dugaan: Suap") && preview.includes("uang pelicin"),
);
check("Indikator kelengkapan", (await page.getByText("2/6 unsur terisi").count()) === 1);
check(
  "Mengetik tidak memicu request jaringan",
  requestsBefore.length === 0,
  `${requestsBefore.length} request`,
);

const storage = await page.evaluate(() => ({
  cookie: document.cookie,
  local: localStorage.length,
  session: sessionStorage.length,
}));
check(
  "Tanpa cookie / localStorage / sessionStorage",
  !storage.cookie && !storage.local && !storage.session,
);

// Keluar Cepat (Esc dua kali) → location.replace ke situs netral
await page.route("https://www.google.com/**", (route) => route.fulfill({ body: "keluar" }));
const historyBefore = await page.evaluate(() => history.length);
await page.keyboard.press("Escape");
await page.keyboard.press("Escape");
await page.waitForURL(/google\.com/, { timeout: 5000 }).catch(() => {});
check("Keluar Cepat (Esc×2) berpindah ke situs netral", page.url().includes("google.com"));
check(
  "Keluar Cepat tidak menambah riwayat",
  (await page.evaluate(() => history.length)) === historyBefore,
);
await page.unroute("https://www.google.com/**");

// ---------- /lapor & keamanan digital ----------
external.length = 0;
for (const path of ["/lapor", "/lapor/keamanan-digital"]) {
  const r = await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
  check(
    `${path} 200 + no-store`,
    r.status() === 200 && (r.headers()["cache-control"] ?? "").includes("no-store"),
  );
}
// Browser menyembunyikan atribut nonce dari getAttribute — baca lewat properti el.nonce
const faqJsonLd = await page
  .goto(`${BASE}/lapor`)
  .then(() => page.locator('script[type="application/ld+json"]').evaluate((el) => el.nonce));
check("JSON-LD memakai nonce", Boolean(faqJsonLd));
check("Area /lapor: 0 request pihak ketiga", external.length === 0, external.join(", "));
check(
  "Tidak ada pelanggaran CSP di konsol",
  cspErrors.length === 0,
  cspErrors.slice(0, 2).join(" | "),
);

// ---------- /cek-integritas-pemimpin ----------
await page.goto(`${BASE}/cek-integritas-pemimpin`, { waitUntil: "networkidle" });
// Hanya request yang BISA membawa data dihitung: selain GET aset statis (gambar lazy, font, chunk)
const before = [];
const isStaticAsset = (r) =>
  r.method() === "GET" &&
  !new URL(r.url()).search.replace(/^\?[\w.-]+\.png$/, "") &&
  /^\/(brand|images|_next\/static)\/|\.(png|webp|woff2|css|js)$/.test(new URL(r.url()).pathname);
page.on("request", (r) => {
  if (!isStaticAsset(r)) before.push(`${r.method()} ${r.url()}`);
});
const groups = page.locator("fieldset");
const n = await groups.count();
for (let i = 0; i < n; i++) await groups.nth(i).getByText("Ya", { exact: true }).click();
check(`Checklist: ${n} pertanyaan dapat dijawab`, n === 12);
check(
  "Checklist selesai → refleksi tampil",
  (await page.getByText("Refleksi Anda selesai").count()) === 1,
);
check(
  "Refleksi tanpa skor angka",
  (await page.getByText(/skor\s*\d|\d+\s*\/\s*100/i).count()) === 0,
);
check("Menjawab checklist tidak mengirim jawaban", before.length === 0, before.join(", "));

await browser.close();
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} pemeriksaan lulus`);
process.exit(failed ? 1 : 0);
