import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  title: string;
  /** Small mono label above the title, e.g. "01". */
  eyebrow?: string;
  description?: string;
  /** id for the <h2>, so a <section aria-labelledby> can reference it. */
  id?: string;
  className?: string;
}

export default function SectionHeading({
  title,
  eyebrow,
  description,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-10 sm:mb-12", className)}>
      {eyebrow && <p className="mb-2 font-mono text-sm text-accent">{eyebrow}</p>}
      <h2 id={id} className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>
      {description && <p className="mt-3 max-w-2xl text-muted">{description}</p>}
    </div>
  );
}
