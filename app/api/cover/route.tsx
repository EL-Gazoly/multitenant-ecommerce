import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

const colors = ["#FF90E8", "#FFC900", "#90A8FF", "#23A094", "#FF6B6B", "#B8F2E6"];

// Same title always gets the same color, so a product keeps its look.
const pick = (s: string) =>
  colors[[...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % colors.length];

export function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const title = (params.get("title") || "funroad").slice(0, 80);
  const store = (params.get("store") || "").slice(0, 40);
  const w = Math.min(Number(params.get("w")) || 800, 1200);
  const h = Math.min(Number(params.get("h")) || 800, 1200);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: pick(title),
          padding: Math.round(Math.min(w, h) * 0.05),
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "6px solid #000",
            background: "rgba(255,255,255,0.35)",
            padding: Math.round(Math.min(w, h) * 0.06),
          }}
        >
          <div style={{ display: "flex", fontSize: Math.round(Math.min(w, h) * 0.07), fontWeight: 700 }}>
            {store || "funroad"}
          </div>
          <div style={{ display: "flex", fontSize: Math.round(Math.min(w, h) * 0.11), fontWeight: 700, lineHeight: 1.05 }}>
            {title}
          </div>
        </div>
      </div>
    ),
    {
      width: w,
      height: h,
      headers: { "Cache-Control": "public, max-age=31536000, immutable" },
    }
  );
}
