import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { ogColors as c } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon (iOS applies its own rounded mask, so no radius here). */
export default function AppleIcon() {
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
          fontSize: 92,
          fontWeight: 700,
          letterSpacing: -3,
        }}
      >
        {initials}
      </div>
    ),
    { ...size },
  );
}
