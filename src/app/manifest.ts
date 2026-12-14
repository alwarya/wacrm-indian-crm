import type { MetadataRoute } from "next";

// Install / "Add to Home screen" details. Icons are the FolloUp logo pack
// (public/brand/); the maskable one keeps the mark inside the safe zone.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FolloUp: WhatsApp CRM",
    short_name: "FolloUp",
    description: "WhatsApp CRM for Indian businesses: leads, follow-ups and repeat customers in one shared inbox.",
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#00A881",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/brand/icon-maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/brand/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
