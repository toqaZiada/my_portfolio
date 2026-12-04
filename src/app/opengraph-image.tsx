import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} | ${profile.role}`;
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
          justifyContent: "center",
          padding: "80px",
          background: "radial-gradient(circle at 80% 20%, #2a1b5c 0%, #05060a 55%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#67e8f9", letterSpacing: 4, textTransform: "uppercase" }}>
          {profile.role}
        </div>
        <div style={{ fontSize: 88, fontWeight: 700, marginTop: 20 }}>{profile.name}</div>
        <div style={{ fontSize: 30, color: "#a1a1aa", marginTop: 24, maxWidth: 900 }}>
          Machine Learning · Deep Learning · Explainable AI · Big Data
        </div>
        <div style={{ fontSize: 24, color: "#c4b5fd", marginTop: 48 }}>Zewail City · CSAI</div>
      </div>
    ),
    size,
  );
}
