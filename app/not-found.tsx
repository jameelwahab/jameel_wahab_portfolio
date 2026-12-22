import type { Metadata } from "next";
import { site } from "@/data/site";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: site.notFound.title,
  robots: { index: false },
};

/**
 * Shown for unmatched URLs and whenever a page calls notFound()
 * (e.g. an unknown project slug). Renders inside the root layout.
 */
export default function NotFound() {
  const copy = site.notFound;

  return (
    <section
      aria-labelledby="not-found-heading"
      className="flex min-h-[70vh] items-center py-20 motion-safe:animate-fade-up"
    >
      <Container>
        <p className="font-mono text-sm text-accent">
          <span aria-hidden="true">{"// "}</span>
          error {copy.code}
        </p>
        <h1
          id="not-found-heading"
          className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl"
        >
          {copy.title}
        </h1>
        <p className="mt-4 max-w-md leading-relaxed text-muted">{copy.body}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/">
            <Icon name="arrow-left" className="size-4" />
            {copy.homeLabel}
          </Button>
          <Button href="/#projects" variant="secondary">
            {copy.projectsLabel}
          </Button>
        </div>
      </Container>
    </section>
  );
}
