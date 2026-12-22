import Image from "next/image";
import type { ImageAsset } from "@/lib/types";
import { cn } from "@/lib/cn";

interface BrowserFrameProps {
  image?: ImageAsset;
  placeholder: string;
  className?: string;
  sizes?: string;
  /** Above-the-fold image: load eagerly with high fetch priority. */
  priority?: boolean;
}

/** Displays a web screenshot inside a minimal browser-window frame. */
export default function BrowserFrame({
  image,
  placeholder,
  className,
  sizes = "(min-width: 1024px) 480px, 100vw",
  priority = false,
}: BrowserFrameProps) {
  return (
    <div className={cn("overflow-hidden rounded-lg border border-border bg-surface", className)}>
      <div aria-hidden="true" className="flex gap-1.5 border-b border-border px-3 py-2">
        <span className="size-2 rounded-full bg-border" />
        <span className="size-2 rounded-full bg-border" />
        <span className="size-2 rounded-full bg-border" />
      </div>
      <div className="relative aspect-video bg-background">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            loading={priority ? "eager" : undefined}
            fetchPriority={priority ? "high" : undefined}
            className="object-cover object-top"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex size-full items-center justify-center font-mono text-xs text-muted"
          >
            {placeholder}
          </div>
        )}
      </div>
    </div>
  );
}
