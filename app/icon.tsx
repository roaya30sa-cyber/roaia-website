import { ImageResponse } from "next/og";

// Prerender to a static PNG at build time (required for `output: export`).
export const dynamic = "force-static";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "14px",
          background: "linear-gradient(135deg, #e8c97e 0%, #ca8a04 100%)",
          color: "#0a1428",
          fontSize: "42px",
          fontWeight: 800,
          fontFamily: "sans-serif",
        }}
      >
        R
      </div>
    ),
    { ...size },
  );
}
