"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { BoardMemberView } from "@/types";
import { asset } from "@/lib/site";

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

/** Kartu pengurus + dialog bio. Foto & afiliasi hanya bila consent mencakupnya (dokumen 03 §3.3). */
export function PersonCard({ view }: { view: BoardMemberView }) {
  const { person: p, membership: m } = view;
  const fullName = [p.honorificPrefix, p.fullName, p.honorificSuffix].filter(Boolean).join(" ");
  const showPhoto = p.photo && p.consent.scope.includes("photo");
  const showAffiliation = p.affiliation?.showPublicly && p.consent.scope.includes("affiliation");

  return (
    <Dialog>
      <DialogTrigger className="group w-full rounded-lg border border-neutral-200 bg-white p-4 text-left hover:border-red focus-visible:border-red">
        <div className="aspect-[4/5] overflow-hidden rounded-md bg-navy">
          {showPhoto ? (
            // eslint-disable-next-line @next/next/no-img-element -- foto lokal sudah dioptimasi sebelum commit
            <img src={asset(p.photo!.src)} alt={p.photo!.alt} className="size-full object-cover" />
          ) : (
            <span className="flex size-full items-center justify-center text-3xl font-extrabold text-gold">
              {initials(p.fullName)}
            </span>
          )}
        </div>
        <p className="mt-3 font-bold">{fullName}</p>
        <p className="text-sm text-red">{m.position}</p>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogTitle>{fullName}</DialogTitle>
        <DialogDescription>
          {m.position}
          {showAffiliation && ` · ${p.affiliation!.institution}`}
        </DialogDescription>
        {p.consent.scope.includes("bio") && <p className="text-sm">{p.shortBio}</p>}
        {p.expertise?.length ? (
          <p className="text-sm">
            <span className="font-semibold">Keahlian:</span> {p.expertise.join(", ")}
          </p>
        ) : null}
        {p.conflictOfInterestDisclosure && (
          <p className="rounded-md bg-neutral-50 p-3 text-xs">
            <span className="font-semibold">Pernyataan konflik kepentingan:</span>{" "}
            {p.conflictOfInterestDisclosure}
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
