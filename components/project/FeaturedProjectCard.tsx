import Link from "next/link";
import type { Project } from "@/lib/types";
import { projectLabels } from "@/data/projects";
import { cn } from "@/lib/cn";
import Card from "@/components/ui/Card";
import Tag from "@/components/ui/Tag";
import Icon from "@/components/ui/Icon";
import ProjectMedia from "@/components/project/ProjectMedia";
import ProjectLinkIcons from "@/components/project/ProjectLinkIcons";

interface FeaturedProjectCardProps {
  project: Project;
  /** Put the screenshot on the left (alternate rows). */
  reverse?: boolean;
  priority?: boolean;
}

/** Large two-column card for featured projects. The whole card links to the detail page. */
export default function FeaturedProjectCard({ project, reverse, priority }: FeaturedProjectCardProps) {
  return (
    <Card
      as="article"
      interactive
      padded={false}
      className="group relative grid overflow-hidden md:grid-cols-2"
    >
      <div className="flex flex-col p-6 sm:p-8">
        <p className="font-mono text-xs text-accent">{projectLabels.featured}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 leading-relaxed text-muted">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li key={tech}>
              <Tag>{tech}</Tag>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <span
            aria-hidden="true"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent"
          >
            {projectLabels.viewDetails}
            <Icon
              name="arrow-right"
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </span>
          <ProjectLinkIcons links={project.links} className="-mr-2" />
        </div>
      </div>

      <div
        className={cn(
          "flex h-72 items-end justify-center overflow-hidden border-t border-border bg-background px-6 pt-8 sm:h-80 md:h-auto md:min-h-80 md:border-t-0",
          reverse ? "md:order-first md:border-r" : "md:border-l",
        )}
      >
        <div className="translate-y-10 transition-transform duration-300 group-hover:translate-y-7">
          <ProjectMedia project={project} size="lg" priority={priority} />
        </div>
      </div>
    </Card>
  );
}
