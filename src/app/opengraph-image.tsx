import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const alt = "Anvaddya Orbit — From Curiosity to Capability. From Capability to Evidence.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const flameData = readFileSync(join(process.cwd(), "public", "logo-flame.png"));
  const dataUri = `data:image/png;base64,${flameData.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FCFBF8",
          color: "#2B1810",
          padding: "72px 80px",
          fontFamily: "serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 80,
            top: 95,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dataUri} alt="" width={240} height={434} />
        </div>
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 5, textTransform: "uppercase", color: "#F45A0A", fontFamily: "sans-serif", fontWeight: 700 }}>
          Anvaddya Orbit · School Innovation Ecosystem
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 72, lineHeight: 1.05, maxWidth: 780 }}>
          <span>From Curiosity to Capability.</span>
          <span style={{ color: "#F45A0A", fontStyle: "italic" }}>From Capability to Evidence.</span>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#6A625C", fontFamily: "sans-serif" }}>
          Applied STEM, robotics, IoT, AI and research for Classes 1–12
        </div>
      </div>
    ),
    size,
  );
}
