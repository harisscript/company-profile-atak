/**
 * npm run validate:content — validasi seluruh src/data (Zod + integritas + file aset di /public).
 * Dijalankan di CI dan di stage build Docker. Exit code 1 bila ada error.
 */
import { existsSync } from "node:fs";
import path from "node:path";
import { loadStore } from "../src/lib/content/load";
import { checkIntegrity } from "../src/lib/content/integrity";

const PUBLIC_DIR = path.join(process.cwd(), "public");

function collectLocalAssets(value: unknown, out: Set<string>) {
  if (typeof value === "string") {
    if (/^\/(brand|images|documents|videos)\//.test(value)) out.add(value);
    return;
  }
  if (Array.isArray(value)) value.forEach((v) => collectLocalAssets(v, out));
  else if (value && typeof value === "object")
    Object.values(value).forEach((v) => collectLocalAssets(v, out));
}

function main() {
  let store;
  try {
    store = loadStore();
  } catch (err) {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  }

  const { warnings } = checkIntegrity(store);
  const missing: string[] = [];
  const assets = new Set<string>();
  collectLocalAssets(store, assets);
  for (const a of assets) {
    if (!existsSync(path.join(PUBLIC_DIR, a))) missing.push(a);
  }

  warnings.forEach((w) => console.warn(`⚠ ${w}`));
  if (missing.length) {
    console.error(`✖ File aset tidak ditemukan di /public:\n- ${missing.join("\n- ")}`);
    process.exit(1);
  }
  console.log(
    `✔ Konten valid — ${store.programs.length} program, ${store.contents.length} konten, ${store.campaigns.length} kampanye, ${assets.size} aset lokal.`,
  );
}

main();
