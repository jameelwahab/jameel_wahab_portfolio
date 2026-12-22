import type { ProjectLink } from "@/lib/types";
import { linkIcon } from "@/lib/projects";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

interface ProjectLinkIconsProps {
  links: ProjectLink[];
  className?: string;
}

/**
 * External link icons for a project card. Sits above the card's stretched
 * link (relative z-10) so each icon is independently clickable.
 */
export default function ProjectLinkIcons({ links, className }: ProjectLinkIconsProps) {
  if (links.length === 0) return null;

  return (
    <ul className={cn("relative z-10 flex items-center gap-1", className)}>
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            title={link.label}
            className="inline-flex size-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-background hover:text-accent"
          >
            <Icon name={linkIcon(link.kind)} className="size-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
