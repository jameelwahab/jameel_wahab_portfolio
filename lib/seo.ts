import type { Metadata } from "next";
import { site } from "@/data/site";

/**
 * The site's absolute base URL, without a trailing slash.
 * Order: NEXT_PUBLIC_SITE_URL env → site.url in data/site.ts →
 * Vercel's production domain (set automatically on Vercel) → localhost.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL || site.url;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

/** Absolute URL for a site path, e.g. absoluteUrl("/projects/cabi"). */
export function absoluteUrl(path = "/"): string {
  return `${getSiteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Full page title as it appears in the browser, for OG/Twitter (which don't use the title template). */
export const defaultTitle = `${site.name} — ${site.title}`;

/**
 * Open Graph + Twitter fields for a page. Images are intentionally omitted so
 * the colocated opengraph-image file is used (Twitter falls back to it).
 */
export function socialMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type,
      locale: "en_US",
      siteName: site.name,
      url: path,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
