import Link from "next/link";
import { EVENT_MODE_LABEL, EVENT_TYPE_LABEL } from "@/lib/labels";
import type { Event } from "@/types";

const dayFmt = new Intl.DateTimeFormat("id-ID", { day: "2-digit", timeZone: "Asia/Jakarta" });
const monFmt = new Intl.DateTimeFormat("id-ID", {
  month: "short",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

export function EventCard({ event: e }: { event: Event }) {
  const d = new Date(e.startAt);
  return (
    <Link
      href={`/kegiatan/${e.slug}`}
      className="flex gap-4 rounded-lg border border-neutral-200 bg-white p-4 hover:border-red"
    >
      <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-md bg-navy py-2 text-white">
        <span className="text-2xl font-extrabold">{dayFmt.format(d)}</span>
        <span className="text-[0.7rem] uppercase">{monFmt.format(d)}</span>
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-red uppercase">{EVENT_TYPE_LABEL[e.type]}</p>
        <p className="font-bold">{e.title}</p>
        <p className="text-sm text-neutral-500">
          {e.venue ? `${e.venue.city}, ${e.venue.province}` : EVENT_MODE_LABEL[e.mode]}
        </p>
      </div>
    </Link>
  );
}
