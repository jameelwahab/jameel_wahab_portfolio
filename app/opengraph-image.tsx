import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { OG_SIZE, ogColors as c, publicImageDataUri } from "@/lib/og";

export const alt = `${site.name} — ${site.title}`;
export const size = OG_SIZE;
export const contentType = "image/png";

/** Default link-preview image for the site (Open Graph + Twitter). */
export default function Image() {
  const photo = publicImageDataUri(site.photo.src);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "80px 96px",
          background: c.background,
          color: c.foreground,
          backgroundImage: `radial-gradient(circle at 85% 20%, rgba(52, 211, 153, 0.12), transparent 45%)`,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 700 }}>
          <div style={{ display: "flex", fontSize: 28, color: c.accent, fontFamily: "monospace" }}>
            {site.title}
          </div>
          <div style={{ display: "flex", marginTop: 16, fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>
            {site.name}
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 30, lineHeight: 1.4, color: c.muted }}>
            {site.tagline}
          </div>
          {site.location && (
            <div style={{ display: "flex", marginTop: 40, fontSize: 24, color: c.muted }}>
              {site.location}
            </div>
          )}
        </div>

        {photo && (
          <div
            style={{
              display: "flex",
              width: 300,
              height: 300,
              borderRadius: 9999,
              overflow: "hidden",
              border: `2px solid ${c.border}`,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Slightly oversized so the photo's own background corners are cropped out. */}
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            <img src={photo} width={324} height={324} style={{ objectFit: "cover" }} />
          </div>
        )}
      </div>
    ),
    { ...size },
  );
}
