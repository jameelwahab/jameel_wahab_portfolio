import type { Project } from "@/lib/types";
import { isMobileProject } from "@/lib/projects";
import PhoneFrame from "@/components/project/PhoneFrame";
import BrowserFrame from "@/components/project/BrowserFrame";

/**
 * Screenshot gallery for the detail page. Mobile screenshots scroll
 * horizontally in phone frames; web screenshots stack in browser frames.
 */
export default function ProjectGallery({ project }: { project: Project }) {
  const images = project.gallery ?? [];
  if (images.length === 0) return null;

  if (isMobileProject(project)) {
    return (
      <ul
        tabIndex={0}
        aria-label={`${project.title} screenshots`}
        className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8"
      >
        {images.map((image) => (
          <li key={image.src} className="snap-start">
            <PhoneFrame image={image} placeholder="" className="w-48 sm:w-56" sizes="(min-width: 640px) 224px, 192px" />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {images.map((image) => (
        <li key={image.src}>
          <BrowserFrame image={image} placeholder="" />
        </li>
      ))}
    </ul>
  );
}
