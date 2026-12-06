import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RisingArrow } from "@/components/brand/rising-arrow";
import { Button } from "@/components/ui/button";
import { getOrganization } from "@/lib/content";

/** Band ajakan sebelum footer — tidak dipakai di area /lapor */
export async function JoinCtaBand() {
  const org = await getOrganization();
  return (
    <section
      aria-labelledby="cta-gabung"
      className="tone-navy relative overflow-hidden bg-navy text-white"
    >
      <RisingArrow
        animate={false}
        className="absolute -right-24 -bottom-24 size-[28rem] opacity-40"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="max-w-2xl space-y-3">
          <h2 id="cta-gabung" className="text-2xl font-extrabold uppercase md:text-3xl">
            {org.brandCore.closingLine}
          </h2>
          <p className="text-neutral-300">
            Jadilah bagian dari gerakan yang menaikkan standar integritas kepemimpinan publik.
          </p>
        </div>
        <Button asChild variant="brand" size="cta">
          <Link href="/gabung">
            Gabung Gerakan
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
