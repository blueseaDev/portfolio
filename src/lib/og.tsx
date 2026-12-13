import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

/** Shared social-card layout used by the site-wide and per-project OG images. */
export function renderOgImage({
  eyebrow,
  title,
  subtitle,
  accent = "#e60000",
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  accent?: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#131313",
          color: "#f0f0e9",
          backgroundImage: `radial-gradient(circle at 85% 0%, ${accent}33, transparent 55%), linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: "100% 100%, 64px 64px, 64px 64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 999,
              background: "#f0f0e9",
              color: "#131313",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            {site.initials}
          </div>
          <div style={{ fontSize: 26, color: "#a6a9a1" }}>{site.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: accent,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: -3,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          <div style={{ marginTop: 26, fontSize: 30, color: "#a6a9a1", maxWidth: 940, lineHeight: 1.35 }}>
            {subtitle}
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
