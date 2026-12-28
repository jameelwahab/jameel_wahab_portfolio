import { site } from "@/data/site";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SocialLinks from "@/components/SocialLinks";

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pb-16 pt-16 sm:pb-20 sm:pt-24">
      <Container>
        <p className="font-mono text-sm text-accent motion-safe:animate-fade-up">{site.title}</p>

        <h1
          id="hero-heading"
          className="hero-name mt-3 text-4xl font-semibold tracking-tight text-foreground motion-safe:animate-fade-up motion-safe:[animation-delay:80ms] sm:text-5xl"
        >
          {site.name}
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted motion-safe:animate-fade-up motion-safe:[animation-delay:160ms] sm:text-lg">
          {site.tagline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 motion-safe:animate-fade-up motion-safe:[animation-delay:240ms]">
          <Button href={site.hero.primaryCta.href}>{site.hero.primaryCta.label}</Button>
          <Button href={site.resumeUrl} variant="secondary" external>
            {site.hero.resumeLabel}
          </Button>
        </div>

        <SocialLinks className="-ml-2.5 mt-8 motion-safe:animate-fade-up motion-safe:[animation-delay:320ms]" />
      </Container>
    </section>
  );
}
