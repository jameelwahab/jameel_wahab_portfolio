import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import PersonJsonLd from "@/components/PersonJsonLd";

export const metadata: Metadata = {
  // Set here (not in the layout) so project pages don't inherit "/" as canonical.
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <PersonJsonLd />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
    </>
  );
}
