import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Semantic element to render; use "article" for standalone items, "li" inside lists. */
  as?: "div" | "article" | "li";
  /** Adds a subtle hover state, for cards that are (or contain) a link. */
  interactive?: boolean;
  /** Default inner padding. Set false for edge-to-edge media layouts. */
  padded?: boolean;
}

export default function Card({
  children,
  className,
  as: Element = "div",
  interactive = false,
  padded = true,
}: CardProps) {
  return (
    <Element
      className={cn(
        "rounded-lg border border-border bg-surface",
        padded && "p-5 sm:p-6",
        interactive && "transition-colors hover:border-muted/60",
        className,
      )}
    >
      {children}
    </Element>
  );
}
