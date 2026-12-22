import { site } from "@/data/site";
import { skills } from "@/data/skills";
import { experience } from "@/data/experience";
import { absoluteUrl, getSiteUrl } from "@/lib/seo";

/**
 * schema.org Person structured data, so search engines can show a richer
 * result for the site owner. Built entirely from /data.
 */
export default function PersonJsonLd() {
  const currentJob = experience.find((job) => job.end === null);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.title,
    description: site.seo.description,
    url: getSiteUrl(),
    image: absoluteUrl(site.photo.src),
    email: `mailto:${site.email}`,
    ...(site.location && { homeLocation: { "@type": "Place", name: site.location } }),
    sameAs: site.socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
    knowsAbout: skills.map((skill) => skill.name),
    ...(currentJob && {
      worksFor: {
        "@type": "Organization",
        name: currentJob.company,
        ...(currentJob.companyUrl && { url: currentJob.companyUrl }),
      },
    }),
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can't close the script tag (per Next.js JSON-LD guide).
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}
