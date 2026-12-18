import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

// Share card for WhatsApp, Facebook, LinkedIn and X previews of any
// public page. Matches the v2 landing page (cream, deep green, yellow).
// English only, because crawlers fetch it without a language cookie.
// Uses the existing logo from the brand pack (public/brand/).

export const alt = "FolloUp: Never lose a WhatsApp customer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/folloup-logo-tagline.png"), "base64");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 80px",
          background: "#FBF9F1",
          color: "#0F2E22",
          fontFamily: "sans-serif",
          borderBottom: "16px solid #F4C542",
        }}
      >
        {/* 1899x600 source; keeps its ratio */}
        <img src={`data:image/png;base64,${logo}`} width={443} height={140} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -1, color: "#0B4A34" }}>
            Never lose a WhatsApp customer.
          </div>
          <div style={{ fontSize: 34, color: "#4A5F55", lineHeight: 1.3 }}>
            Every enquiry answered. Every follow-up remembered.
          </div>
          <div style={{ display: "flex", gap: 14, marginTop: 8 }}>
            <div style={{ display: "flex", background: "#0B4A34", color: "#FFFFFF", fontSize: 26, fontWeight: 700, borderRadius: 999, padding: "10px 24px" }}>
              Official WhatsApp Business API
            </div>
            <div style={{ display: "flex", background: "#E7F4EC", color: "#0B4A34", fontSize: 26, fontWeight: 700, borderRadius: 999, padding: "10px 24px" }}>
              Free plan
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
