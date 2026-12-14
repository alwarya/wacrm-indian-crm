import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

// Share card for WhatsApp, Facebook, LinkedIn and X previews of any
// public page. Uses the FolloUp logo with tagline from the brand pack
// (public/brand/); English only, because crawlers fetch it without a
// language cookie.

export const alt = "FolloUp: WhatsApp CRM for Indian businesses";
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
          padding: "64px 80px",
          background: "#FFFFFF",
          color: "#162D28",
          fontFamily: "sans-serif",
          borderBottom: "14px solid #00A881",
        }}
      >
        {/* 1899x600 source; 20:6.3 keeps its ratio */}
        <img src={`data:image/png;base64,${logo}`} width={570} height={180} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1, color: "#086054" }}>
            WhatsApp CRM for Indian Businesses
          </div>
          <div style={{ fontSize: 32, color: "#5A6B66", lineHeight: 1.3 }}>
            Leads, follow-ups and repeat customers in one shared inbox, on the official WhatsApp Business API.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
