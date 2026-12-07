"use client";

import Link from "next/link";
import { ChevronRight, Menu } from "lucide-react";
import { useState } from "react";
import { Icon } from "@/components/brand/icon";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { FeatureCard } from "@/types";

/** Menu mobile: 8 item berikon sesuai mockup Brand Identity + CTA Gabung Aktivitas */
export function MobileNav({ items }: { items: FeatureCard[] }) {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon-lg"
          className="text-white hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Buka menu"
        >
          <Menu className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="tone-navy w-[88vw] max-w-sm border-white/10 bg-navy p-0 text-white"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <nav
          aria-label="Navigasi mobile"
          className="flex h-full flex-col gap-2 overflow-y-auto p-5 pt-14"
        >
          {items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-lg border border-white/10 bg-navy-800 px-4 py-3 text-sm font-semibold tracking-wide uppercase hover:border-gold/60"
            >
              <Icon name={item.icon} className="size-5 text-gold" />
              <span className="flex-1">{item.title}</span>
              <ChevronRight aria-hidden="true" className="size-4 text-white/50" />
            </Link>
          ))}
          <Button asChild variant="brand" size="cta" className="mt-3 w-full">
            <Link href="/gabung" onClick={() => setOpen(false)}>
              Gabung Aktivitas
            </Link>
          </Button>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
