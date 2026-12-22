import Image from "next/image";
import type { ImageAsset } from "@/lib/types";
import { cn } from "@/lib/cn";

interface PhoneFrameProps {
  image?: ImageAsset;
  /** Shown on the "screen" when there's no screenshot yet. */
  placeholder: string;
  /** Width utility, e.g. "w-40"; height follows the phone aspect ratio. */
  className?: string;
  /** next/image `sizes` hint for the screen width. */
  sizes?: string;
  /** Above-the-fold image: load eagerly with high fetch priority. */
  priority?: boolean;
}

/**
 * Displays a mobile screenshot inside a phone-shaped frame. Images marked
 * `framed` (they already include a device mockup) are shown as-is at the
 * same width, so they line up with framed screenshots in a gallery.
 */
export default function PhoneFrame({
  image,
  placeholder,
  className,
  sizes = "240px",
  priority = false,
}: PhoneFrameProps) {
  if (image?.framed) {
    return (
      <div className={cn("shrink-0 overflow-hidden rounded-2xl border border-border", className)}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          loading={priority ? "eager" : undefined}
          fetchPriority={priority ? "high" : undefined}
          className="h-auto w-full"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "shrink-0 rounded-[2.25rem] border border-border bg-surface p-2 shadow-2xl shadow-black/40",
        className,
      )}
    >
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.75rem] bg-background">
        {/* Dynamic-island style notch */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-2 z-10 h-[5%] max-h-5 w-1/3 -translate-x-1/2 rounded-full bg-surface"
        />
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
            className="flex size-full items-center justify-center p-4 text-center font-mono text-xs text-muted"
          >
            {placeholder}
          </div>
        )}
      </div>
    </div>
  );
}
