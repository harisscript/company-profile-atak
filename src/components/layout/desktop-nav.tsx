"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

// Garis merah di bawah item: tumbuh dari kiri saat hover/fokus, penuh saat aktif.
const itemClass = cn(
  "relative inline-flex h-10 items-center px-3 text-[0.8rem] font-semibold tracking-wide text-white/75 uppercase transition-colors duration-200",
  "bg-transparent hover:bg-transparent focus:bg-transparent hover:text-white focus-visible:text-white",
  "after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-red",
  "after:transition-transform after:duration-300 after:ease-out motion-reduce:after:transition-none",
  "hover:after:scale-x-100 focus-visible:after:scale-x-100",
);
const itemActiveClass = "text-white after:scale-x-100";

// Item dropdown: aksen batang emas di kiri yang muncul saat hover/fokus/aktif.
const childClass = cn(
  "relative block rounded-md py-2.5 pr-3 pl-5 text-sm text-white/75 transition-colors duration-200",
  "hover:bg-white/[0.06] hover:text-white focus:bg-white/[0.06] focus:text-white",
  "before:absolute before:top-2 before:bottom-2 before:left-2 before:w-0.5 before:origin-center before:scale-y-0 before:rounded-full before:bg-gold",
  "before:transition-transform before:duration-200 motion-reduce:before:transition-none",
  "hover:before:scale-y-100 focus:before:scale-y-100",
);
const childActiveClass = "bg-white/[0.04] text-gold before:scale-y-100 hover:text-gold focus:text-gold";

export function DesktopNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <NavigationMenu viewport={false} aria-label="Navigasi utama" className="hidden lg:flex">
      <NavigationMenuList className="gap-0">
        {items
          .filter((i) => !i.isCta)
          .map((item) =>
            item.children?.length ? (
              <NavigationMenuItem key={item.id}>
                <NavigationMenuTrigger
                  className={cn(
                    itemClass,
                    // Netralkan varian bg-muted bawaan shadcn saat dropdown terbuka
                    // — muted = putih di header navy, teks jadi tak terbaca.
                    "data-open:bg-transparent data-open:hover:bg-transparent data-open:focus:bg-transparent",
                    "data-popup-open:bg-transparent data-popup-open:hover:bg-transparent",
                    "data-open:text-white data-open:after:scale-x-100",
                    (isActive(item.href) || item.children.some((c) => isActive(c.href))) &&
                      itemActiveClass,
                  )}
                >
                  {item.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent className="bg-navy-800! ring-white/10!">
                  <ul className="grid w-64 gap-1 p-2">
                    {item.children.map((child) => (
                      <li key={child.id}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={child.href}
                            aria-current={isActive(child.href) ? "page" : undefined}
                            className={cn(childClass, isActive(child.href) && childActiveClass)}
                          >
                            {child.label}
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            ) : (
              <NavigationMenuItem key={item.id}>
                <NavigationMenuLink asChild>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      itemClass,
                      isActive(item.href) && itemActiveClass,
                    )}
                  >
                    {item.label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ),
          )}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
