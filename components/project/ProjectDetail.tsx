import Link from "next/link";
import { notFound } from "next/navigation";
import { platformLabels, projectLabels } from "@/data/projects";
import { getAdjacentProjects, getProjectBySlug, linkIcon } from "@/lib/projects";
import Button from "@/components/ui/Button";
import Tag from "@/components/ui/Tag";
import Icon from "@/components/ui/Icon";
import ProjectMedia from "@/components/project/ProjectMedia";
import ProjectGallery from "@/components/project/ProjectGallery";

interface ProjectDetailProps {
  /** The route params promise, awaited here (inside Suspense) rather than in the page. */
  params: Promise<{ slug: string }>;
}

/**
 * Everything on the project page that depends on the URL. Rendered inside a
 * <Suspense> boundary so the page's shared shell can be prefetched once and
 * reused for every project link (instant navigation).
 */
export default async function ProjectDetail({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const adjacent = getAdjacentProjects(slug);
  const meta = [
    { label: projectLabels.role, value: project.role },
    project.year ? { label: projectLabels.year, value: String(project.year) } : null,
    {
      label: projectLabels.platforms,
      value: project.platforms.map((p) => platformLabels[p]).join(", "),
    },
  ].filter((item) => item !== null);

  return (
    <>
      {/* Header */}
      <header className="mt-10 grid items-center gap-12 md:grid-cols-[1fr_auto]">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{project.tagline}</p>

          <dl className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-3">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-xs text-muted">{item.label}</dt>
                <dd className="mt-1 text-sm text-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>

          {project.links.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-3">
              {project.links.map((link, i) => (
                <li key={link.href}>
                  <Button href={link.href} variant={i === 0 ? "primary" : "secondary"} external>
                    <Icon name={linkIcon(link.kind)} className="size-4" />
                    {link.label}
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex justify-center md:justify-end">
          <ProjectMedia project={project} size="lg" priority />
        </div>
      </header>

      <div className="mt-16 grid gap-12 border-t border-border pt-12 md:grid-cols-[1fr_16rem] md:gap-16">
        {/* Body */}
        <div className="max-w-2xl space-y-12">
          {project.highlights && project.highlights.length > 0 && (
            <section aria-labelledby="highlights-heading">
              <h2 id="highlights-heading" className="text-xl font-semibold text-foreground">
                {projectLabels.highlights}
              </h2>
              <ul className="mt-4 space-y-2 text-muted">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="text-accent">
                      —
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.sections.map((section, i) => (
            <section key={section.heading} aria-labelledby={`section-${i}`}>
              <h2 id={`section-${i}`} className="text-xl font-semibold text-foreground">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 leading-relaxed text-muted">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 leading-relaxed text-muted">
                  {section.bullets.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="text-accent">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Sidebar */}
        <aside aria-labelledby="stack-heading">
          <h2 id="stack-heading" className="font-mono text-xs text-muted">
            {projectLabels.stack}
          </h2>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {project.gallery && project.gallery.length > 0 && (
        <section aria-labelledby="gallery-heading" className="mt-16">
          <h2 id="gallery-heading" className="mb-6 text-xl font-semibold text-foreground">
            {projectLabels.gallery}
          </h2>
          <ProjectGallery project={project} />
        </section>
      )}

      {adjacent && (
        <nav
          aria-label="Project navigation"
          className="mt-20 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${adjacent.previous.slug}`}
            className="group rounded-lg border border-border p-4 transition-colors hover:border-muted/60"
          >
            <span className="flex items-center gap-2 font-mono text-xs text-muted">
              <Icon name="arrow-left" className="size-3.5" />
              {projectLabels.previous}
            </span>
            <span className="mt-1 block font-medium text-foreground group-hover:text-accent">
              {adjacent.previous.title}
            </span>
          </Link>
          <Link
            href={`/projects/${adjacent.next.slug}`}
            className="group rounded-lg border border-border p-4 text-right transition-colors hover:border-muted/60"
          >
            <span className="flex items-center justify-end gap-2 font-mono text-xs text-muted">
              {projectLabels.next}
              <Icon name="arrow-right" className="size-3.5" />
            </span>
            <span className="mt-1 block font-medium text-foreground group-hover:text-accent">
              {adjacent.next.title}
            </span>
          </Link>
        </nav>
      )}
    </>
  );
}
