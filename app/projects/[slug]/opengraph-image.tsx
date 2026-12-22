import { ImageResponse } from "next/og";
import { projects, platformLabels } from "@/data/projects";
import { site } from "@/data/site";
import { getProjectBySlug } from "@/lib/projects";
import { OG_SIZE, ogColors as c, ogCover, publicImageDataUri } from "@/lib/og";

// Static alt (Next.js reads it as a constant); the image itself shows the project title.
export const alt = `Project case study by ${site.name}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

/** Per-project link-preview image: title, tagline, stack, and the cover screenshot in a phone frame. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const cover = ogCover(project?.cover);
  const screenshot = cover ? publicImageDataUri(cover.src) : null;

  const title = project?.title ?? site.name;
  const tagline = project?.tagline ?? site.title;
  const stack = project?.stack.slice(0, 5) ?? [];
  const platforms = project?.platforms.map((p) => platformLabels[p]).join(" · ");

  // Phone screen size, keeping the screenshot's aspect ratio.
  const screenWidth = 250;
  const screenHeight = cover ? Math.round((screenWidth * cover.height) / cover.width) : 540;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: c.background,
          color: c.foreground,
          backgroundImage: `radial-gradient(circle at 80% 30%, rgba(52, 211, 153, 0.12), transparent 50%)`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "72px 0 72px 88px",
            width: 760,
          }}
        >
          <div style={{ display: "flex", fontSize: 24, color: c.accent, fontFamily: "monospace" }}>
            {`${site.name} · Project`}
          </div>
          <div style={{ display: "flex", marginTop: 16, fontSize: 72, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            {title}
          </div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 30, lineHeight: 1.35, color: c.muted }}>
            {tagline}
          </div>
          {stack.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 36 }}>
              {stack.map((tech) => (
                <div
                  key={tech}
                  style={{
                    display: "flex",
                    padding: "6px 14px",
                    fontSize: 20,
                    fontFamily: "monospace",
                    color: c.muted,
                    background: c.surface,
                    border: `1px solid ${c.border}`,
                    borderRadius: 8,
                  }}
                >
                  {tech}
                </div>
              ))}
            </div>
          )}
          {platforms && (
            <div style={{ display: "flex", marginTop: 28, fontSize: 22, color: c.muted }}>{platforms}</div>
          )}
        </div>

        {/* Phone frame, bleeding off the bottom edge */}
        <div style={{ display: "flex", flex: 1, justifyContent: "center", paddingTop: 70 }}>
          <div
            style={{
              display: "flex",
              padding: 12,
              background: c.surface,
              border: `2px solid ${c.border}`,
              borderRadius: 48,
              height: screenHeight + 24,
            }}
          >
            <div
              style={{
                display: "flex",
                width: screenWidth,
                height: screenHeight,
                borderRadius: 36,
                overflow: "hidden",
                background: c.background,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {screenshot ? (
                // eslint-disable-next-line jsx-a11y/alt-text
                <img src={screenshot} width={screenWidth} height={screenHeight} />
              ) : (
                <div style={{ display: "flex", fontSize: 22, color: c.muted, fontFamily: "monospace" }}>{title}</div>
              )}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
