import { site } from "@/data/site";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          {site.name} · {site.title}
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono">
          {site.socials.map((social) => {
            const external = social.href.startsWith("http");
            return (
              <li key={social.href}>
                <a
                  href={social.href}
                  className="transition-colors hover:text-accent"
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {social.label}
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </footer>
  );
}
