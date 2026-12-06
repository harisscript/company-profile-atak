import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getStore } from "@/lib/content/store";
import { courseJsonLd, isoDuration, programCreativeWorkJsonLd, videoJsonLd } from "@/lib/jsonld";
import type { Event, VideoAsset } from "@/types";

const programs = getStore().programs;
const kelas = programs.find((p) => p.slug === "integrity-class")!;

const event = {
  title: "Integrity Class Angkatan 1",
  slug: "integrity-class-1",
  mode: "hybrid",
  startAt: "2027-02-01T09:00:00+07:00",
  venue: { name: "Aula", city: "Jakarta Selatan", province: "DKI Jakarta" },
} as Event;

describe("isoDuration", () => {
  it("mengonversi detik ke ISO 8601", () => {
    expect(isoDuration(125)).toBe("PT2M5S");
    expect(isoDuration(3600)).toBe("PT1H");
    expect(isoDuration(0)).toBe("PT0S");
  });
});

describe("JSON-LD Course", () => {
  it("tanpa kegiatan: tidak ada hasCourseInstance & tidak ada offers karangan", () => {
    const ld = courseJsonLd(kelas, []);
    expect(ld["@type"]).toBe("Course");
    expect(ld.provider).toMatchObject({ "@type": "NGO", name: "ATTACK" });
    expect(ld).not.toHaveProperty("hasCourseInstance");
    expect(ld).not.toHaveProperty("offers");
  });
  it("kegiatan mendatang menjadi CourseInstance", () => {
    const ld = courseJsonLd(kelas, [event]);
    expect(ld.hasCourseInstance).toEqual([
      expect.objectContaining({
        "@type": "CourseInstance",
        courseMode: "Blended",
        startDate: event.startAt,
        location: expect.objectContaining({ name: "Aula" }),
      }),
    ]);
  });
  it("program lain memakai CreativeWork", () => {
    const other = programs.find((p) => p.slug !== "integrity-class")!;
    expect(programCreativeWorkJsonLd(other)["@type"]).toBe("CreativeWork");
  });
});

describe("JSON-LD VideoObject", () => {
  it("memuat field wajib Google dengan URL absolut", () => {
    const video: VideoAsset = {
      src: "/videos/profil.mp4",
      type: "video/mp4",
      poster: { src: "/images/poster.jpg", alt: "", width: 1280, height: 720 },
      durationSec: 90,
      uploadDate: "2027-01-10",
    };
    const ld = videoJsonLd(video, { name: "Video profil ATTACK", description: "Profil" });
    expect(ld).toMatchObject({
      "@type": "VideoObject",
      uploadDate: "2027-01-10",
      duration: "PT1M30S",
    });
    expect(String(ld.thumbnailUrl)).toMatch(/^https:\/\/.+\/images\/poster\.jpg$/);
    expect(String(ld.contentUrl)).toMatch(/^https:\/\/.+\/videos\/profil\.mp4$/);
  });
});

describe("OG image per halaman", () => {
  it("halaman ber-opengraph-image.tsx memberi ownOgImage: true (agar tidak tertimpa OG default)", () => {
    const appDir = path.resolve("src/app");
    const pages = readdirSync(appDir, { recursive: true, encoding: "utf8" })
      .filter((f) => f.endsWith("opengraph-image.tsx"))
      .map((f) => path.join(appDir, path.dirname(f), "page.tsx"))
      .filter((p) => existsSync(p));
    expect(pages.length).toBeGreaterThanOrEqual(8);
    for (const p of pages) expect(readFileSync(p, "utf8"), p).toMatch(/ownOgImage:\s*true/);
  });
});
