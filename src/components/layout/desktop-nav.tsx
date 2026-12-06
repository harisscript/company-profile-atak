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

const itemClass =
  "inline-flex h-10 items-center px-3 text-[0.8rem] font-semibold tracking-wide text-white/85 uppercase transition-colors hover:text-white focus-visible:text-white";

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
                    "bg-transparent hover:bg-transparent focus:bg-transparent data-open:bg-transparent",
                    isActive(item.href) && "text-white",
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
                            className="block rounded-md px-3 py-2 text-sm text-white/85 hover:bg-white/5 hover:text-gold"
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
                      isActive(item.href) &&
                        "text-white underline decoration-red decoration-2 underline-offset-[10px]",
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
