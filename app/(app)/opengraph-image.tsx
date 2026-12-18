import { ImageResponse } from "next/og";

export const alt = "funroad: digital goods from independent creators";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F4F4F0", padding: 40 }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#FF90E8",
            border: "8px solid #000",
            padding: 56,
            boxShadow: "16px 16px 0 #000",
          }}
        >
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700 }}>funroad</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", fontSize: 68, fontWeight: 700, lineHeight: 1.05 }}>
              Digital goods, straight from the people who make them.
            </div>
            <div style={{ display: "flex", fontSize: 32 }}>Open your own store in minutes.</div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
