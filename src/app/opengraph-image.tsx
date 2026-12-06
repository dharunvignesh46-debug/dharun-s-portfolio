import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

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
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #080D19 0%, #0F172A 55%, #131B36 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "20px",
            letterSpacing: "0.18em",
            color: "#06B6D4",
            fontWeight: 700,
          }}
        >
          PORTFOLIO • CSE (AI & ML) • EXPECTED GRADUATION 2029
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            Dharun Vignesh P S
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#CBD5E1",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            Aspiring Machine Learning Engineer • Software Developer • AI & LLM Enthusiast • Space Technology Explorer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148, 163, 184, 0.25)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94A3B8",
          }}
        >
          <span>Dr. Mahalingam College of Engineering and Technology</span>
          <span style={{ color: "#8B5CF6" }}>AI × Software × Space Tech</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
