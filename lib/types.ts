// Shared content types. All site content in /data is typed against these.

// ---- Project ----

export type Platform = "web" | "ios" | "android" | "cross-platform";

export interface ImageAsset {
  /** Path under /public, e.g. /images/projects/<slug>/cover.png */
  src: string;
  /** Required for accessibility. */
  alt: string;
  width: number;
  height: number;
  /**
   * The image already contains a device mockup (e.g. App Store marketing
   * screenshots), so it's shown as-is instead of inside a PhoneFrame.
   */
  framed?: boolean;
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "live" | "repo" | "app-store" | "play-store" | "case-study" | "other";
}

export interface ProjectSection {
  /** e.g. "Overview", "Features", "My role" */
  heading: string;
  /** Paragraphs. */
  body: string[];
  /** Optional bullet list rendered after the paragraphs. */
  bullets?: string[];
}

export interface Project {
  /** URL segment, must be unique. */
  slug: string;
  title: string;
  /** One line, shown on the card. */
  tagline: string;
  /** 1–2 sentences: card text and meta description. */
  summary: string;
  year?: number;
  /** e.g. "React Native Developer · Team project" */
  role: string;
  platforms: Platform[];
  /** Rendered as Tags. */
  stack: string[];
  /** Controls homepage visibility/order. */
  featured: boolean;
  /** Optional until screenshots exist; cards render without an image. */
  cover?: ImageAsset;
  links: ProjectLink[];
  // ---- detail page ----
  /** Short bullets shown near the top of the detail page. */
  highlights?: string[];
  sections: ProjectSection[];
  gallery?: ImageAsset[];
}

// ---- Skill ----

export type SkillCategory = "frontend" | "mobile" | "backend" | "tools" | "additional";

export interface Skill {
  name: string;
  category: SkillCategory;
}

// ---- Experience ----

export interface Experience {
  company: string;
  companyUrl?: string;
  role: string;
  type?: "full-time" | "contract" | "freelance" | "internship";
  /** e.g. "Remote", "Lahore, Pakistan" */
  location?: string;
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM", or null for Present. */
  end: string | null;
  summary?: string;
  highlights: string[];
  stack?: string[];
}

// ---- Site ----

export type SocialIcon = "github" | "linkedin" | "x" | "email";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIcon;
}

export interface NavItem {
  label: string;
  /** Section anchor on the home page, e.g. "/#projects". */
  href: string;
}

/** All user-facing text for the Contact section. */
export interface ContactCopy {
  intro: string;
  emailLabel: string;
  fields: { name: string; email: string; message: string };
  placeholders: { name: string; email: string; message: string };
  submit: string;
  sending: string;
  success: { title: string; body: string; again: string };
  error: string;
  /** Shown instead of the form when no RESEND_API_KEY is configured. */
  fallback: { body: string; button: string };
}

export interface SiteConfig {
  name: string;
  /** Navbar section links, in display order. Labels double as section titles. */
  nav: NavItem[];
  hero: {
    primaryCta: NavItem;
    resumeLabel: string;
  };
  /** About photo under /public. Falls back to an initials placeholder if the file is missing. */
  photo: { src: string; alt: string };
  contact: ContactCopy;
  /** Text for the 404 page. */
  notFound: {
    code: string;
    title: string;
    body: string;
    homeLabel: string;
    projectsLabel: string;
  };
  /** e.g. "React Native Developer" */
  title: string;
  /** Hero line. */
  tagline: string;
  /** About section paragraphs. */
  bio: string[];
  location?: string;
  email: string;
  /** Path under /public or absolute URL. */
  resumeUrl: string;
  socials: SocialLink[];
  /**
   * Canonical base URL, used for metadata, sitemap and OG images.
   * Empty string = auto-detect (Vercel production URL, else localhost).
   */
  url: string;
  seo: {
    /** ~150–160 characters; used for search results and link previews. */
    description: string;
    keywords: string[];
  };
}
