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
          background: "linear-gradient(135deg, #071F19 0%, #0D382B 60%, #105641 100%)",
          color: "#F6F5EF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#BDF9B5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 7H17.5L6.5 17H19"
                stroke="#071F19"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="17.5" cy="7" r="2" fill="#071F19" />
              <circle cx="6.5" cy="17" r="2" fill="#105641" />
            </svg>
          </div>
          <span style={{ fontSize: 36, fontWeight: 600, letterSpacing: "-0.03em" }}>
            {BRAND.name}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 940 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 68,
              fontWeight: 500,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            <span>More conversations.</span>
            <span style={{ color: "#BDF9B5", fontStyle: "italic", fontFamily: "serif" }}>
              More customers.
            </span>
          </div>
          <div style={{ fontSize: 26, lineHeight: 1.4, color: "#D8E1D8" }}>
            Bring WhatsApp conversations, customer relationships, sales pipelines, and calm
            automations into one intelligent emerald workspace.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(189, 249, 181, 0.25)",
            paddingTop: 26,
            fontSize: 22,
            color: "#D8E1D8",
          }}
        >
          <span>Official WhatsApp Cloud API CRM</span>
          <span style={{ color: "#BDF9B5", fontWeight: 600 }}>Plans from ₹299/mo</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
