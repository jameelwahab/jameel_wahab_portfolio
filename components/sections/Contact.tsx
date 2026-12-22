import { site } from "@/data/site";
import { getSection } from "@/lib/sections";
import { isEmailConfigured } from "@/lib/contactSchema";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import FadeIn from "@/components/ui/FadeIn";
import SocialLinks from "@/components/SocialLinks";
import ContactForm from "@/components/ContactForm";

export default function Contact() {
  const section = getSection("contact");
  const { contact } = site;
  // Checked when the page is rendered (at build time for this static page):
  // without a Resend key we show a mailto link instead of a form that can't send.
  const formEnabled = isEmailConfigured();

  return (
    <section id={section.id} aria-labelledby={section.headingId} className="py-20 sm:py-28">
      <Container>
        <FadeIn>
          <SectionHeading id={section.headingId} eyebrow={section.eyebrow} title={section.title} />
        </FadeIn>

        <div className="grid gap-10 md:grid-cols-[2fr_3fr] md:gap-12">
          <FadeIn className="space-y-6">
            <p className="leading-relaxed text-muted">{contact.intro}</p>
            <div>
              <p className="font-mono text-xs text-muted">{contact.emailLabel}</p>
              <a
                href={`mailto:${site.email}`}
                className="mt-1 inline-flex items-center gap-2 break-all text-foreground transition-colors hover:text-accent"
              >
                <Icon name="email" className="size-4 shrink-0" />
                {site.email}
              </a>
            </div>
            <SocialLinks className="-ml-2.5" />
          </FadeIn>

          <FadeIn delay={0.08}>
            <Card className="h-full sm:p-8">
              {formEnabled ? (
                <ContactForm copy={contact} email={site.email} />
              ) : (
                <div className="flex h-full flex-col items-start justify-center gap-5 py-4">
                  <p className="text-muted">{contact.fallback.body}</p>
                  <Button href={`mailto:${site.email}`}>
                    <Icon name="email" className="size-4" />
                    {contact.fallback.button}
                  </Button>
                </div>
              )}
            </Card>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
