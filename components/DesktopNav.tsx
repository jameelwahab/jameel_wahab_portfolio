"use client";

import HashLink from "@/components/ui/HashLink";
import { cn } from "@/lib/cn";
import type { NavItem } from "@/lib/types";
import { sectionIdFromHref, useActiveSection } from "@/lib/useActiveSection";

interface DesktopNavProps {
  items: NavItem[];
}

/** Section links shown from the md breakpoint, with an underline on the section in view. */
export default function DesktopNav({ items }: DesktopNavProps) {
  const active = useActiveSection(items.map((item) => sectionIdFromHref(item.href)));

  return (
    <nav aria-label="Primary" className="hidden md:block">
      <ul className="flex items-center gap-1">
        {items.map((item) => {
          const isActive = active !== null && sectionIdFromHref(item.href) === active;
          return (
            <li key={item.href}>
              <HashLink
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm transition-colors hover:text-foreground",
                  "after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:origin-center after:rounded-full after:bg-accent motion-safe:after:transition-transform",
                  isActive ? "text-foreground after:scale-x-100" : "text-muted after:scale-x-0",
                )}
              >
                {item.label}
              </HashLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
