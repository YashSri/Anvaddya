import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Apple touch icon — Anvaddya flame mark rendered as PNG. */
export default function AppleIcon() {
  const flameData = readFileSync(join(process.cwd(), "public", "logo-flame.png"));
  const base64 = flameData.toString("base64");
  const dataUri = `data:image/png;base64,${base64}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FCFBF8",
        }}
      >
        <img src={dataUri} alt="" width={90} height={150} />
      </div>
    ),
    size,
  );
}
