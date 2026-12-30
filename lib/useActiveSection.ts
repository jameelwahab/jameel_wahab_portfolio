"use client";

import { useEffect, useState } from "react";

/** "/#projects" → "projects". */
export function sectionIdFromHref(href: string): string {
  return href.split("#")[1] ?? "";
}

/**
 * Returns the id of the section currently in view, or null (e.g. on pages that
 * don't contain these sections, or above the first one). A section is active
 * once its top passes the upper third of the viewport; at the very bottom of
 * the page the last section wins, since it may be too short to get there.
 */
export function useActiveSection(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(",");

  useEffect(() => {
    const sectionIds = key.split(",");
    let frame = 0;

    const update = () => {
      frame = 0;
      const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);
      if (sections.length === 0) return setActive(null);

      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) return setActive(sections[sections.length - 1].id);

      const line = window.innerHeight / 3;
      let current: string | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      }
      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [key]);

  return active;
}
