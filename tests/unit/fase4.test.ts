import { describe, expect, it } from "vitest";
import { reflect } from "@/lib/checklist-summary";
import { buildReportDraft, completeness } from "@/lib/report-draft";

describe("reflect (tanpa skor angka)", () => {
  it("belum lengkap bila ada yang belum dijawab", () => {
    expect(reflect(["ya", undefined, "ya"]).tone).toBe("belum_dijawab");
  });
  it("informasi belum cukup bila separuh atau lebih 'belum tahu'", () => {
    expect(reflect(["belum_tahu", "belum_tahu", "ya"]).tone).toBe("kurang_informasi");
  });
  it("perlu ditanya bila ada 'tidak'", () => {
    expect(reflect(["ya", "tidak", "ya"]).tone).toBe("perlu_ditanya");
  });
  it("sinyal positif bila semua 'ya'", () => {
    expect(reflect(["ya", "ya", "ya"]).tone).toBe("positif");
  });
  it("tidak pernah mengembalikan angka/skor", () => {
    const r = reflect(["ya", "ya", "tidak"]);
    expect(Object.values(r).every((v) => typeof v === "string")).toBe(true);
  });
});

describe("report-draft", () => {
  it("menghitung kelengkapan (minimal 10 karakter per unsur)", () => {
    expect(completeness({ what: "Permintaan uang pelicin", who: "AB" })).toEqual({
      filled: 1,
      total: 6,
    });
  });

  it("menyusun teks terformat & menandai unsur kosong", () => {
    const text = buildReportDraft({ jenis: "Suap", what: "  Permintaan uang  " });
    expect(text).toContain("Jenis dugaan: Suap");
    expect(text).toContain("Apa (What):\nPermintaan uang");
    expect(text).toContain("Siapa (Who):\n(belum diisi)");
  });

  it("tidak memuat field identitas pelapor", () => {
    expect(buildReportDraft({})).not.toMatch(/nama pelapor|email|telepon|nik/i);
  });
});
