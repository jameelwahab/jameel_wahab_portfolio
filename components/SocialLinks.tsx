import { site } from "@/data/site";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

interface SocialLinksProps {
  className?: string;
}

/** Icon links to the profiles in site.ts. */
export default function SocialLinks({ className }: SocialLinksProps) {
  return (
    <ul className={cn("flex items-center gap-1", className)}>
      {site.socials.map((social) => {
        const external = social.href.startsWith("http");
        return (
          <li key={social.href}>
            <a
              href={social.href}
              aria-label={social.label}
              title={social.label}
              className="inline-flex size-10 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-accent"
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <Icon name={social.icon} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
