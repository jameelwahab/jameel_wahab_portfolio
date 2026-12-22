import { experience, experienceLabels } from "@/data/experience";
import { getSection } from "@/lib/sections";
import { formatMonth } from "@/lib/format";
import { cn } from "@/lib/cn";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import FadeIn from "@/components/ui/FadeIn";

export default function Experience() {
  const section = getSection("experience");

  return (
    <section id={section.id} aria-labelledby={section.headingId} className="py-20 sm:py-28">
      <Container>
        <FadeIn>
          <SectionHeading id={section.headingId} eyebrow={section.eyebrow} title={section.title} />
        </FadeIn>

        {/* Vertical timeline: the left border is the line, each item has a dot on it. */}
        <ol className="relative ml-1.5 space-y-12 border-l border-border">
          {experience.map((job, i) => {
            const current = job.end === null;
            return (
              <FadeIn key={`${job.company}-${job.start}`} as="li" delay={i * 0.08} className="relative pl-8 sm:pl-10">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[7px] top-1 size-3.5 rounded-full border-2 border-background",
                    current ? "bg-accent ring-4 ring-accent/15" : "bg-border",
                  )}
                />

                <p className="font-mono text-xs text-muted">
                  <time dateTime={job.start}>{formatMonth(job.start)}</time>
                  {" — "}
                  {job.end ? <time dateTime={job.end}>{formatMonth(job.end)}</time> : experienceLabels.present}
                  {job.location && <span> · {job.location}</span>}
                </p>

                <h3 className="mt-2 text-lg font-semibold text-foreground">{job.role}</h3>
                <p className="mt-0.5 text-muted">
                  {job.companyUrl ? (
                    <a
                      href={job.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline"
                    >
                      {job.company}
                    </a>
                  ) : (
                    <span className={current ? "text-accent" : undefined}>{job.company}</span>
                  )}
                  {job.type && <span className="text-sm"> · {job.type}</span>}
                </p>

                {job.summary && <p className="mt-3 max-w-2xl leading-relaxed text-muted">{job.summary}</p>}

                {job.highlights.length > 0 && (
                  <ul className="mt-4 max-w-2xl space-y-2 leading-relaxed text-muted">
                    {job.highlights.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span aria-hidden="true" className="text-accent">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {job.stack && job.stack.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {job.stack.map((tech) => (
                      <li key={tech}>
                        <Tag>{tech}</Tag>
                      </li>
                    ))}
                  </ul>
                )}
              </FadeIn>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
