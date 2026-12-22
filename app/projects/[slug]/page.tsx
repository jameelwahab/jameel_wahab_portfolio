import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { projects, projectLabels } from "@/data/projects";
import { site } from "@/data/site";
import { getProjectBySlug } from "@/lib/projects";
import { socialMetadata } from "@/lib/seo";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import ProjectDetail from "@/components/project/ProjectDetail";
import ProjectDetailSkeleton from "@/components/project/ProjectDetailSkeleton";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: site.notFound.title, robots: { index: false } };
  const path = `/projects/${project.slug}`;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: path },
    // Image comes from the colocated opengraph-image.tsx.
    ...socialMetadata({
      title: `${project.title} · ${site.name}`,
      description: project.summary,
      path,
      type: "article",
    }),
  };
}

/**
 * The page itself is a shared shell (frame + back link). The URL-specific
 * content reads `params` inside <Suspense>, so one prefetched shell serves
 * every project link. See Next.js "instant navigations".
 */
export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <article className="pb-20 pt-10 sm:pb-28 sm:pt-14">
      <Container>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          <Icon name="arrow-left" className="size-4" />
          {projectLabels.backToProjects}
        </Link>

        <Suspense fallback={<ProjectDetailSkeleton />}>
          <ProjectDetail params={params} />
        </Suspense>
      </Container>
    </article>
  );
}
