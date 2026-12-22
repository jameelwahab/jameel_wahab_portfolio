import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { ogColors as c } from "@/lib/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: the site owner's initials on the dark background, accent-coloured. */
export default function Icon() {
  const initials = site.name
    .split(/\s+/)
    .map((part) => part[0]?.toUpperCase())
    .join("")
    .slice(0, 2);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: c.background,
          color: c.accent,
          borderRadius: 14,
          fontSize: 34,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        {initials}
      </div>
    ),
    { ...size },
  );
}
