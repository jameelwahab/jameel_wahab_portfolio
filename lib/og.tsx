import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ImageAsset } from "@/lib/types";

/**
 * Hex equivalents of the design tokens (globals.css). next/og renders with
 * inline styles, not Tailwind, so the colours are spelled out here once.
 */
export const ogColors = {
  background: "#09090b", // zinc-950
  surface: "#18181b", // zinc-900
  border: "#27272a", // zinc-800
  foreground: "#f4f4f5", // zinc-100
  muted: "#a1a1aa", // zinc-400
  accent: "#34d399", // emerald-400
};

export const OG_SIZE = { width: 1200, height: 630 };

const MIME: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
};

/**
 * Reads an image from /public as a data URI for use in an OG image.
 * Returns null for formats next/og can't render (e.g. webp) or missing files.
 * Synchronous on purpose: with Cache Components, sync I/O is treated as
 * predictable, so the image is generated at build time instead of per request.
 */
export function publicImageDataUri(src: string): string | null {
  const ext = src.split(".").pop()?.toLowerCase() ?? "";
  const mime = MIME[ext];
  if (!mime) return null;
  try {
    const data = readFileSync(join(process.cwd(), "public", src), "base64");
    return `data:${mime};base64,${data}`;
  } catch {
    return null;
  }
}

/** Picks a cover that can be shown in an OG image (raw screenshot, png/jpg). */
export function ogCover(cover?: ImageAsset): ImageAsset | undefined {
  if (!cover || cover.framed) return undefined;
  return MIME[cover.src.split(".").pop()?.toLowerCase() ?? ""] ? cover : undefined;
}
