import { projects } from "@/data/projects";
import type { Platform, Project, ProjectLink } from "@/lib/types";
import type { IconName } from "@/components/ui/Icon";

export type ProjectCategory = "mobile" | "web";

const MOBILE_PLATFORMS: Platform[] = ["ios", "android", "cross-platform"];

/** Filter categories a project belongs to, derived from its platforms. */
export function getCategories(project: Project): ProjectCategory[] {
  const categories: ProjectCategory[] = [];
  if (project.platforms.some((p) => MOBILE_PLATFORMS.includes(p))) categories.push("mobile");
  if (project.platforms.includes("web")) categories.push("web");
  return categories;
}

/** Mobile projects show screenshots in a phone frame; web projects in a browser frame. */
export function isMobileProject(project: Project): boolean {
  return getCategories(project).includes("mobile");
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Previous/next project in display order, wrapping around. */
export function getAdjacentProjects(slug: string): { previous: Project; next: Project } | null {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1 || projects.length < 2) return null;
  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}

export function linkIcon(kind: ProjectLink["kind"]): IconName {
  switch (kind) {
    case "repo":
      return "github";
    case "live":
      return "globe";
    case "app-store":
    case "play-store":
      return "phone";
    default:
      return "external";
  }
}
