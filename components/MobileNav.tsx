"use client";

import HashLink from "@/components/ui/HashLink";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { NavItem } from "@/lib/types";
import { sectionIdFromHref, useActiveSection } from "@/lib/useActiveSection";

interface MobileNavProps {
  items: NavItem[];
}

/** Menu toggle + dropdown panel, shown below the md breakpoint. */
export default function MobileNav({ items }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const active = useActiveSection(items.map((item) => sectionIdFromHref(item.href)));

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    // Close if the viewport grows past md while open.
    const mq = window.matchMedia("(min-width: 768px)");
    const onResize = () => mq.matches && setOpen(false);

    window.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <div
      className="md:hidden"
      // The panel overlays the page, so close it once focus moves past it;
      // otherwise focused links would be hidden underneath.
      onBlur={(e) => {
        if (open && !e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Menu"
        onClick={() => setOpen((o) => !o)}
        className="-mr-2 inline-flex size-10 items-center justify-center rounded-md text-muted transition-colors hover:text-foreground"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
        >
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      <nav
        id={panelId}
        aria-label="Primary"
        hidden={!open}
        className="absolute inset-x-0 top-16 border-b border-border bg-background"
      >
        <ul className="mx-auto flex max-w-4xl flex-col px-5 py-3 sm:px-8">
          {items.map((item) => {
            const isActive = active !== null && sectionIdFromHref(item.href) === active;
            return (
              <li key={item.href}>
                <HashLink
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "block rounded-md px-2 py-3 text-base transition-colors hover:text-foreground",
                    isActive ? "text-foreground" : "text-muted",
                  )}
                >
                  {/* Underline sized to the label, matching the desktop nav. */}
                  <span
                    className={cn(
                      "relative after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-left after:rounded-full after:bg-accent motion-safe:after:transition-transform",
                      isActive ? "after:scale-x-100" : "after:scale-x-0",
                    )}
                  >
                    {item.label}
                  </span>
                </HashLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
