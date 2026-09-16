import { ImageResponse } from "next/og";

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
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#FFFFFF",
          backgroundImage:
            "linear-gradient(90deg, rgba(10,10,10,0.06) 1px, transparent 1px), linear-gradient(rgba(10,10,10,0.06) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 20,
            letterSpacing: 6,
            fontWeight: 600,
            color: "#6B7D3C",
            textTransform: "uppercase",
          }}
        >
          Systems &bull; Intelligence &bull; Execution
        </div>
        <div
          style={{
            marginTop: 28,
            maxWidth: 980,
            fontSize: 74,
            fontWeight: 700,
            letterSpacing: 2,
            color: "#0A0A0A",
            lineHeight: 1.05,
          }}
        >
          RAPTOR TECHNOLOGIES
        </div>
        <div
          style={{
            marginTop: 32,
            maxWidth: 820,
            fontSize: 28,
            color: "#6B6B6B",
          }}
        >
          Intelligent systems built to perform across industries.
        </div>
      </div>
    ),
    { ...size }
  );
}
