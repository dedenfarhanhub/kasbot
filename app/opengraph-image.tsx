import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/seo";

export const runtime = "edge";
export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 64,
          background: "linear-gradient(135deg, #FAFAF9 0%, #DCFCE7 50%, #FEF3C7 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 12,
              background: "#16A34A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            K
          </div>
          <span style={{ fontSize: 48, fontWeight: 700, color: "#0F172A" }}>
            KasBot
          </span>
        </div>
        <p
          style={{
            fontSize: 40,
            fontWeight: 700,
            color: "#0F172A",
            lineHeight: 1.2,
            maxWidth: 900,
          }}
        >
          Kasbon Warung Jadi Rapih Lewat WhatsApp
        </p>
        <p style={{ fontSize: 24, color: "#57534E", marginTop: 16 }}>
          {siteConfig.tagline}
        </p>
      </div>
    ),
    { ...size }
  );
}
