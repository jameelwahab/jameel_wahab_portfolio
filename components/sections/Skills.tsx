import { skillCategories, skills } from "@/data/skills";
import { getSection } from "@/lib/sections";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Tag from "@/components/ui/Tag";
import Icon from "@/components/ui/Icon";
import FadeIn from "@/components/ui/FadeIn";

export default function Skills() {
  const section = getSection("skills");

  // Categories in display order, skipping any with no skills yet.
  const groups = skillCategories
    .map((category) => ({
      ...category,
      items: skills.filter((skill) => skill.category === category.id),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <section id={section.id} aria-labelledby={section.headingId} className="py-20 sm:py-28">
      <Container>
        <FadeIn>
          <SectionHeading id={section.headingId} eyebrow={section.eyebrow} title={section.title} />
        </FadeIn>

        <ul className="grid gap-4 sm:grid-cols-2">
          {groups.map((group, i) => (
            <FadeIn
              key={group.id}
              as="li"
              delay={i * 0.08}
              // With an odd number of cards, the last one spans both columns
              // so the grid doesn't end with a lone half-width card.
              className={i === groups.length - 1 && groups.length % 2 === 1 ? "sm:col-span-2" : undefined}
            >
              <Card className="h-full">
                <h3 className="flex items-center gap-2.5 text-sm font-medium text-foreground">
                  <span className="inline-flex size-8 items-center justify-center rounded-md border border-border bg-background text-accent">
                    <Icon name={group.icon} className="size-4" />
                  </span>
                  {group.label}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li key={skill.name}>
                      <Tag className="px-2.5 py-1 text-[13px] text-foreground/90">{skill.name}</Tag>
                    </li>
                  ))}
                </ul>
              </Card>
            </FadeIn>
          ))}
        </ul>
      </Container>
    </section>
  );
}
