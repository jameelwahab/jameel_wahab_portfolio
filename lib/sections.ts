import { site } from "@/data/site";

/**
 * Looks up a home-page section by its anchor id ("about", "projects", …)
 * in site.nav, so titles and numbering stay in one place.
 */
export function getSection(id: string) {
  const index = site.nav.findIndex((item) => item.href.endsWith(`#${id}`));
  if (index === -1) throw new Error(`No nav item for section "${id}" in data/site.ts`);
  return {
    id,
    title: site.nav[index].label,
    eyebrow: String(index + 1).padStart(2, "0"),
    headingId: `${id}-heading`,
  };
}
