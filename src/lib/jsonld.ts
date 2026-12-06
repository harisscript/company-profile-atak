import type { Event, Program, VideoAsset } from "@/types";
import { SITE_URL } from "./site";

/**
 * Builder JSON-LD (dokumen 05 §4.3). Murni (tanpa I/O) agar bisa diuji unit.
 * Prinsip: hanya field yang datanya NYATA ada — tidak ada nilai karangan (harga, rating, dst.).
 */

type Json = Record<string, unknown>;

const abs = (path: string) => (path.startsWith("https://") ? path : `${SITE_URL}${path}`);

export const PROVIDER: Json = { "@type": "NGO", name: "ATTACK", url: SITE_URL };

const COURSE_MODE: Record<Event["mode"], string> = {
  offline: "Onsite",
  online: "Online",
  hybrid: "Blended",
};

/** Detik → durasi ISO 8601 (mis. 125 → "PT2M5S") */
export function isoDuration(totalSec: number): string {
  const s = Math.round(totalSec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}${sec || (!h && !m) ? `${sec}S` : ""}`;
}

/**
 * `Course` untuk Integrity Class & Training. `hasCourseInstance` hanya dari kegiatan
 * mendatang yang benar-benar terjadwal; tanpa `offers` karena biaya belum ditetapkan.
 */
export function courseJsonLd(program: Program, upcoming: Event[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: program.title,
    description: program.tagline,
    url: abs(`/program/${program.slug}`),
    inLanguage: "id",
    provider: PROVIDER,
    ...(upcoming.length && {
      hasCourseInstance: upcoming.map((e) => ({
        "@type": "CourseInstance",
        name: e.title,
        courseMode: COURSE_MODE[e.mode],
        startDate: e.startAt,
        ...(e.endAt && { endDate: e.endAt }),
        ...(e.venue && {
          location: {
            "@type": "Place",
            name: e.venue.name,
            address: `${e.venue.city}, ${e.venue.province}`,
          },
        }),
        url: abs(`/kegiatan/${e.slug}`),
      })),
    }),
  };
}

/** `CreativeWork` untuk program selain kelas (KALEIDOSKOP, Media Lab) */
export function programCreativeWorkJsonLd(program: Program): Json {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: program.title,
    description: program.tagline,
    url: abs(`/program/${program.slug}`),
    inLanguage: "id",
    creator: PROVIDER,
  };
}

/** `VideoObject` — hanya dipanggil bila video profil benar-benar ada di data */
export function videoJsonLd(
  video: VideoAsset,
  { name, description }: { name: string; description: string },
): Json {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl: abs(video.poster.src),
    contentUrl: abs(video.src),
    uploadDate: video.uploadDate,
    duration: isoDuration(video.durationSec),
    inLanguage: "id",
    publisher: PROVIDER,
  };
}
