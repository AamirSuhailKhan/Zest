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
          background: "#F5F6F8",
          color: "#0E1116",
          fontFamily: "sans-serif",
          borderTop: "8px solid #FACC15",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 12,
                background: "#FACC15",
                border: "2px solid #EAB308",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 7H17.5L6.5 17H19"
                  stroke="#0E1116"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="17.5" cy="7" r="2.1" fill="#0369A1" />
                <circle cx="6.5" cy="17" r="2.1" fill="#0E1116" />
              </svg>
            </div>
            <span style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.04em" }}>
              {BRAND.name}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "#E0F2FE",
              border: "1px solid #BAE6FD",
              borderRadius: 9999,
              padding: "10px 20px",
              fontSize: 20,
              fontWeight: 600,
              color: "#0369A1",
            }}
          >
            <span>0% Meta Markup · Cloud API Direct</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 960 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              color: "#0E1116",
            }}
          >
            <span>Every WhatsApp chat,</span>
            <span>turned into closed revenue.</span>
          </div>
          <div style={{ fontSize: 25, lineHeight: 1.45, color: "#4B5563" }}>
            Shared team inbox, visual ₹ pipelines, Meta-approved campaigns, and interactive Flows
            built cleanly on your own Cloud API connection.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #E2E6ED",
            paddingTop: 26,
            fontSize: 22,
            color: "#4B5563",
          }}
        >
          <span>01 Inbox · 02 Pipelines · 03 Broadcasts &amp; Flows · 04 BYO AI &amp; MCP</span>
          <span
            style={{
              background: "#FEF9C3",
              border: "1px solid #FDE047",
              color: "#0E1116",
              padding: "8px 18px",
              borderRadius: 9999,
              fontWeight: 700,
            }}
          >
            Plans from ₹299/mo
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
