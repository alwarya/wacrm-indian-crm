import { ImageResponse } from "next/og";

// Share card for WhatsApp, Facebook, LinkedIn and X previews of any
// public page. Brand colours from the FolloUp palette; English only,
// because crawlers fetch it without a language cookie.

export const alt = "FolloUp: WhatsApp CRM for Indian businesses";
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
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#F2F7F5",
          color: "#162D28",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 16,
              background: "#0A5C42",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div style={{ fontSize: 48, fontWeight: 700, color: "#0A5C42" }}>FolloUp</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1 }}>
            WhatsApp CRM for Indian Businesses
          </div>
          <div style={{ fontSize: 34, color: "#5A6B66", lineHeight: 1.3 }}>
            Leads, follow-ups and repeat customers in one shared inbox, on the official WhatsApp Business API.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "#0A5C42" }}>folloup.in</div>
      </div>
    ),
    { ...size },
  );
}
