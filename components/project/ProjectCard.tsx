import Link from "next/link";
import type { Project } from "@/lib/types";
import Card from "@/components/ui/Card";
import Tag from "@/components/ui/Tag";
import ProjectMedia from "@/components/project/ProjectMedia";
import ProjectLinkIcons from "@/components/project/ProjectLinkIcons";

const MAX_TAGS = 4;

/** Compact card for the projects grid. The whole card links to the detail page. */
export default function ProjectCard({ project }: { project: Project }) {
  const tags = project.stack.slice(0, MAX_TAGS);
  const extra = project.stack.length - tags.length;

  return (
    <Card as="article" interactive padded={false} className="group relative flex h-full flex-col">
      <div className="flex h-56 items-end justify-center overflow-hidden rounded-t-lg border-b border-border bg-background px-6 pt-6">
        <div className="translate-y-6 transition-transform duration-300 group-hover:translate-y-4">
          <ProjectMedia project={project} size="sm" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-foreground">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.tagline}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((tech) => (
            <li key={tech}>
              <Tag>{tech}</Tag>
            </li>
          ))}
          {extra > 0 && (
            <li>
              <Tag>+{extra}</Tag>
            </li>
          )}
        </ul>

        <ProjectLinkIcons links={project.links} className="-mb-2 -ml-2 mt-auto pt-3" />
      </div>
    </Card>
  );
}
