import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/** Centers content at the site's max width with responsive side padding. */
export default function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-4xl px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}
