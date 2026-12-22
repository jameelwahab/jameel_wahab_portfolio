import type { Project } from "@/lib/types";
import { isMobileProject } from "@/lib/projects";
import PhoneFrame from "@/components/project/PhoneFrame";
import BrowserFrame from "@/components/project/BrowserFrame";

interface ProjectMediaProps {
  project: Project;
  size: "sm" | "lg";
  priority?: boolean;
}

/** A project's cover in the frame that matches its platform. */
export default function ProjectMedia({ project, size, priority }: ProjectMediaProps) {
  if (isMobileProject(project)) {
    return (
      <PhoneFrame
        image={project.cover}
        placeholder={project.title}
        className={size === "lg" ? "w-44 sm:w-52" : "w-28"}
        sizes={size === "lg" ? "(min-width: 640px) 208px, 176px" : "112px"}
        priority={priority}
      />
    );
  }

  return (
    <BrowserFrame
      image={project.cover}
      placeholder={project.title}
      className="w-full"
      sizes={size === "lg" ? "(min-width: 768px) 480px, 100vw" : "(min-width: 1024px) 320px, 100vw"}
      priority={priority}
    />
  );
}
