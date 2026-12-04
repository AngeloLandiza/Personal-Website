import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "edge";
export const alt = `${site.shortName} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#1c1915",
          backgroundImage:
            "radial-gradient(circle at 88% 12%, rgba(240, 180, 94, 0.22) 0%, rgba(240, 180, 94, 0) 46%)",
          color: "#f0e8d9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: "0.08em", color: "#b3a78f" }}>
          {site.tagline.toUpperCase()} · {site.location.toUpperCase()}
        </div>
        <div style={{ marginTop: 28, fontSize: 82, fontWeight: 600, letterSpacing: "-0.03em" }}>
          {site.name}
        </div>
        <div style={{ marginTop: 28, fontSize: 32, lineHeight: 1.4, color: "#b3a78f", maxWidth: 940 }}>
          Software that maps a room, steers a robot, and holds up in production.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 44,
            padding: "12px 26px",
            borderRadius: 9999,
            backgroundColor: "#b4bf8a",
            color: "#1c1915",
            fontSize: 26,
            fontWeight: 600,
            alignSelf: "flex-start",
          }}
        >
          alandiza.tech
        </div>
      </div>
    ),
    { ...size },
  );
}
