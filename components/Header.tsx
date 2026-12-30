import Link from "next/link";
import { site } from "@/data/site";
import Container from "@/components/ui/Container";
import MobileNav from "@/components/MobileNav";
import DesktopNav from "@/components/DesktopNav";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="header-brand font-mono text-sm font-medium text-foreground transition-colors hover:text-accent"
        >
          {site.name}
        </Link>

        <DesktopNav items={site.nav} />

        <MobileNav items={site.nav} />
      </Container>
    </header>
  );
}
