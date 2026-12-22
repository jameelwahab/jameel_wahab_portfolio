import { projects, projectFilters, projectLabels } from "@/data/projects";
import { getCategories } from "@/lib/projects";
import { getSection } from "@/lib/sections";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/project/ProjectCard";
import FeaturedProjectCard from "@/components/project/FeaturedProjectCard";
import ProjectFilter, { type FilterItem } from "@/components/project/ProjectFilter";

export default function Projects() {
  const section = getSection("projects");

  let featuredIndex = 0;
  const items: FilterItem[] = projects.map((project) => {
    const node = project.featured ? (
      <FeaturedProjectCard project={project} reverse={featuredIndex++ % 2 === 1} />
    ) : (
      <ProjectCard project={project} />
    );
    return {
      key: project.slug,
      categories: getCategories(project),
      featured: project.featured,
      node,
    };
  });

  return (
    <section id={section.id} aria-labelledby={section.headingId} className="py-20 sm:py-28">
      <Container>
        <SectionHeading id={section.headingId} eyebrow={section.eyebrow} title={section.title} />
        <ProjectFilter
          filters={projectFilters}
          items={items}
          label={projectLabels.filterLabel}
          resultsLabel={projectLabels.filterResults}
        />
      </Container>
    </section>
  );
}
