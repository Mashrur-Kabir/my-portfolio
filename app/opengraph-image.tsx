import { ImageResponse } from "next/og";

export const alt = "Md. Mashrur Kabir — Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0f0e0c",
        color: "#f2ede2",
        padding: 72,
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 28,
          color: "#9c9485",
          letterSpacing: 4,
        }}
      >
        PORTFOLIO · DHAKA, BANGLADESH
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 112,
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          Mashrur Kabir
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 44,
            color: "#ff6a3d",
            marginTop: 24,
          }}
        >
          Full-stack developer · Next.js · Node.js · AI
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 26, color: "#9c9485" }}>
        B.Sc. CIS (AI in IoT) · CGPA 3.97
      </div>
    </div>,
    size,
  );
}
