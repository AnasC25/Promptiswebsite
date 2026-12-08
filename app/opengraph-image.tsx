import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Promptis — Your Digital Transformation Partner";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0c1220",
          color: "#f4f2ec",
          padding: "72px",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ fontSize: 28, letterSpacing: "-0.04em" }}>Promptis</div>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
            <div style={{ fontSize: 68, lineHeight: 1, letterSpacing: "-0.045em", fontWeight: 500 }}>
              Technology that moves your business forward.
            </div>
            <div style={{ marginTop: 28, fontSize: 24, color: "#b7c0d4" }}>
              Digital transformation partner · Casablanca
            </div>
          </div>
        </div>
        <div
          style={{
            width: 220,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            gap: 16,
          }}
        >
          <div style={{ height: 18, background: "#1d4ed8", borderRadius: 99 }} />
          <div style={{ height: 18, width: 140, background: "#243049", borderRadius: 99 }} />
          <div style={{ height: 18, width: 90, background: "#243049", borderRadius: 99 }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
