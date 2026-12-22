import Image from "next/image";
import { site } from "@/data/site";
import { getSection } from "@/lib/sections";
import { publicFileExists } from "@/lib/assets";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0]?.toUpperCase())
    .join("")
    .slice(0, 2);
}

export default function About() {
  const section = getSection("about");
  const hasPhoto = publicFileExists(site.photo.src);

  return (
    <section id={section.id} aria-labelledby={section.headingId} className="py-20 sm:py-28">
      <Container>
        <SectionHeading id={section.headingId} eyebrow={section.eyebrow} title={section.title} />

        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:gap-16">
          <div className="max-w-2xl space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {site.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="relative order-first size-40 overflow-hidden rounded-full border border-border bg-surface sm:size-48 md:order-none md:size-56">
            {hasPhoto ? (
              <Image
                src={site.photo.src}
                alt={site.photo.alt}
                fill
                sizes="(min-width: 768px) 224px, (min-width: 640px) 192px, 160px"
                // Visible on first load on phones, where it is the largest element (LCP).
                loading="eager"
                fetchPriority="high"
                className="scale-[1.08] object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex size-full items-center justify-center font-mono text-4xl text-muted"
              >
                {initials(site.name)}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
