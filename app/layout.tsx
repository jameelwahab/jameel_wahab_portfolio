import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@/data/site";
import { defaultTitle, getSiteUrl, socialMetadata } from "@/lib/seo";
import SkipLink from "@/components/SkipLink";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: defaultTitle,
    template: `%s · ${site.name}`,
  },
  description: site.seo.description,
  keywords: site.seo.keywords,
  authors: [{ name: site.name, url: getSiteUrl() }],
  creator: site.name,
  robots: { index: true, follow: true },
  // Open Graph + Twitter defaults; the image comes from app/opengraph-image.tsx.
  ...socialMetadata({ title: defaultTitle, description: site.seo.description, path: "/" }),
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#09090b", // zinc-950, matches the background token
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla's
          cz-shortcut-listen) inject attributes on <body> before React loads.
          This only ignores attribute mismatches on <body> itself, not its children. */}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <SkipLink />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
