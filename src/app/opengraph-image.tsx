import { ImageResponse } from "next/og";
import { games } from "@/content/games";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Social share card. Drawn entirely with flexbox and gradients — satori only
 * supports a subset of CSS, and no grid, so keep this layout simple.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#140904",
          backgroundImage:
            "radial-gradient(ellipse 70% 70% at 80% 0%, #d4500f 0%, transparent 60%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 26,
              letterSpacing: 8,
              textTransform: "uppercase",
              color: "#f9a63f",
              fontWeight: 700,
            }}
          >
            Independent Game Studio
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 96,
              lineHeight: 1.05,
              fontWeight: 800,
              color: "#f8e6cc",
            }}
          >
            {site.name}
          </div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {games.map((game) => (
            <div
              key={game.slug}
              style={{
                display: "flex",
                borderRadius: 999,
                border: `3px solid ${game.accent}`,
                padding: "14px 30px",
                fontSize: 32,
                fontWeight: 700,
                color: "#f8e6cc",
              }}
            >
              {game.title}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", fontSize: 30, color: "#e8cda9" }}>
          {site.domain}
        </div>
      </div>
    ),
    size,
  );
}
