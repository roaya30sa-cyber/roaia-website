import { ImageResponse } from "next/og";

// Prerender to a static PNG at build time (required for `output: export`).
export const dynamic = "force-static";
export const alt = "Roaia Business Solutions — Strategic Partner for Sustainable Growth";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background:
            "radial-gradient(120% 90% at 75% 0%, #15243f 0%, #0a1428 55%, #060b18 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top row: logo mark + name */}
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <div
            style={{
              width: "88px",
              height: "88px",
              borderRadius: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #e8c97e 0%, #ca8a04 100%)",
              color: "#0a1428",
              fontSize: "56px",
              fontWeight: 800,
            }}
          >
            R
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "40px", fontWeight: 800, letterSpacing: "0.04em" }}>
              ROAIA
            </div>
            <div style={{ fontSize: "22px", color: "#e8c97e", letterSpacing: "0.18em" }}>
              BUSINESS SOLUTIONS
            </div>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "62px", fontWeight: 800, lineHeight: 1.08, maxWidth: "900px" }}>
            Your strategic partner for sustainable growth
          </div>
          <div style={{ fontSize: "30px", color: "rgba(255,255,255,0.72)", maxWidth: "880px" }}>
            Tenders · Finance · ISO · Strategy · Digital Transformation
          </div>
        </div>

        {/* Footer row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(232,201,126,0.35)",
            paddingTop: "28px",
            fontSize: "26px",
            color: "rgba(255,255,255,0.8)",
          }}
        >
          <span>www.roaia.org</span>
          <span style={{ color: "#e8c97e" }}>Saudi Arabia · Egypt</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
