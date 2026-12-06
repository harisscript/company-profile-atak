import { describe, expect, it } from "vitest";
import { ANALYTICS_EVENT, downloadAttrs, trackAttrs } from "@/lib/analytics";

describe("atribut event Umami", () => {
  it("klik CTA form membawa id form saja", () => {
    expect(trackAttrs(ANALYTICS_EVENT.formCtaClick, { form: "volunteer" })).toEqual({
      "data-umami-event": "form_cta_click",
      "data-umami-event-form": "volunteer",
    });
  });

  it("nama properti disanitasi & nilai dibatasi panjangnya", () => {
    const a = trackAttrs(ANALYTICS_EVENT.fileDownload, { 'Fi le"><x': "a".repeat(500) });
    expect(Object.keys(a)).toEqual(["data-umami-event", "data-umami-event-filex"]);
    expect(a["data-umami-event-filex"]).toHaveLength(200);
  });

  it("unduhan mencatat path materi & jenisnya", () => {
    expect(downloadAttrs("/documents/kode-etik.pdf", "kebijakan")).toMatchObject({
      "data-umami-event": "file_download",
      "data-umami-event-file": "/documents/kode-etik.pdf",
      "data-umami-event-kind": "kebijakan",
    });
  });
});
