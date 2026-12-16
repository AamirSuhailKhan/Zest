import { ImageResponse } from "next/og";
import { BRAND } from "@/lib/brand";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background: "#FAF9F5",
          color: "#141413",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#C83E0E",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path
                d="M5.5 6.75H16.25C17.2 6.75 17.65 7.9 16.95 8.55L7.05 15.45C6.35 16.1 6.8 17.25 7.75 17.25H18.5"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="18.25" cy="6.75" r="1.85" fill="#FFFFFF" />
            </svg>
          </div>
          <span style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.03em" }}>
            {BRAND.name}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 900 }}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#141413",
            }}
          >
            Every WhatsApp conversation, turned into organized growth.
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#52504C",
            }}
          >
            Shared team inbox, visual sales pipeline, campaign broadcasts, and calm workflow automation.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #E5E0D8",
            paddingTop: 28,
            fontSize: 22,
            color: "#52504C",
          }}
        >
          <span>Official WhatsApp Cloud API CRM</span>
          <span style={{ color: "#C83E0E", fontWeight: 600 }}>Plans from ₹299/mo</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
