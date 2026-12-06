import { describe, expect, it } from "vitest";
import { extractToc } from "@/components/shared/markdown";
import {
  collectTags,
  PAGE_SIZE,
  parseExplorerState,
  queryDocs,
  serializeExplorerState,
  type ExplorerDoc,
  type ExplorerState,
} from "@/lib/content-query";
import { todayISO } from "@/lib/events";

/** Data uji — bukan konten situs */
function doc(i: number, patch: Partial<ExplorerDoc> = {}): ExplorerDoc {
  return {
    id: `content-uji-${i}`,
    slug: `uji-${i}`,
    section: "artikel",
    category: "edukasi",
    title: `Artikel uji ${i}`,
    themes: [],
    tags: [],
    publishedAt: `2026-0${(i % 9) + 1}-01`,
    abstract: "Abstrak",
    hasFile: false,
    authors: [],
    year: 2026,
    ...patch,
  };
}

const base: ExplorerState = { q: "", urut: "terbaru", hal: 1 };

describe("queryDocs", () => {
  const docs = [
    doc(1, { title: "Konflik kepentingan dalam pengadaan barang", category: "explainer" }),
    doc(2, { title: "Apa itu gratifikasi?", themes: ["science"] }),
    doc(3, { title: "Membaca LHKPN pejabat", year: 2027, publishedAt: "2027-01-05" }),
  ];

  it("pencarian toleran typo ringan", () => {
    const r = queryDocs(docs, { ...base, q: "pengadan" });
    expect(r.items.map((d) => d.id)).toEqual(["content-uji-1"]);
  });

  it("filter kategori, tema, dan tahun", () => {
    expect(queryDocs(docs, { ...base, kategori: "explainer" }).total).toBe(1);
    expect(queryDocs(docs, { ...base, tema: "science" }).items[0]!.id).toBe("content-uji-2");
    expect(queryDocs(docs, { ...base, tahun: 2027 }).items[0]!.id).toBe("content-uji-3");
  });

  it("urut terbaru & judul", () => {
    expect(queryDocs(docs, base).items[0]!.id).toBe("content-uji-3");
    expect(queryDocs(docs, { ...base, urut: "judul" }).items[0]!.title).toBe(
      "Apa itu gratifikasi?",
    );
  });

  it("paginasi & halaman di luar rentang dijepit ke halaman terakhir", () => {
    const many = Array.from({ length: PAGE_SIZE + 2 }, (_, i) => doc(i));
    expect(queryDocs(many, base).items).toHaveLength(PAGE_SIZE);
    const last = queryDocs(many, { ...base, hal: 99 });
    expect(last.page).toBe(2);
    expect(last.items).toHaveLength(2);
  });
});

describe("state URL", () => {
  const allowed = { categories: ["edukasi", "explainer"], themes: ["science"] };

  it("mengabaikan nilai tidak valid", () => {
    const s = parseExplorerState(
      new URLSearchParams("kategori=hack&tema=x&tahun=abc&urut=zzz&hal=-1"),
      allowed,
    );
    expect(s).toEqual({
      q: "",
      kategori: undefined,
      tema: undefined,
      tahun: undefined,
      urut: "terbaru",
      hal: 1,
    });
  });

  it("round-trip parse ↔ serialize", () => {
    const qs = "?q=lhkpn&kategori=explainer&tema=science&tahun=2026&urut=judul&hal=2";
    const s = parseExplorerState(new URLSearchParams(qs), allowed);
    expect(serializeExplorerState(s)).toBe(qs);
    expect(serializeExplorerState(base)).toBe("");
  });
});

describe("utilitas", () => {
  it("extractToc mengambil heading level-2", () => {
    expect(extractToc("# Judul\n## Latar Belakang\nteks\n## Temuan & Data\n### sub")).toEqual([
      { text: "Latar Belakang", id: "latar-belakang" },
      { text: "Temuan & Data", id: "temuan-data" },
    ]);
  });

  it("todayISO memakai zona Asia/Jakarta", () => {
    expect(todayISO(new Date("2026-12-06T18:30:00Z"))).toBe("2026-12-07");
  });
});

describe("filter tag", () => {
  const docs = [
    doc(1, { tags: ["gratifikasi", "asn"] }),
    doc(2, { tags: ["asn"] }),
    doc(3, { tags: ["pengadaan"] }),
  ];

  it("collectTags: urut frekuensi lalu alfabet", () => {
    expect(collectTags(docs)).toEqual(["asn", "gratifikasi", "pengadaan"]);
  });

  it("queryDocs menyaring berdasarkan tag", () => {
    expect(queryDocs(docs, { ...base, tag: "asn" }).total).toBe(2);
  });

  it("tag di URL hanya diterima bila memang dipakai konten", () => {
    const allowed = { categories: [], themes: [], tags: collectTags(docs) };
    expect(parseExplorerState(new URLSearchParams("tag=asn"), allowed).tag).toBe("asn");
    expect(parseExplorerState(new URLSearchParams("tag=<script>"), allowed).tag).toBeUndefined();
    expect(serializeExplorerState({ ...base, tag: "asn" })).toBe("?tag=asn");
  });
});
