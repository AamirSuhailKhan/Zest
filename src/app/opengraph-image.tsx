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
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <rect x="3.5" y="4.5" width="9" height="6.5" rx="1.75" stroke="#0E1116" strokeWidth="1.9" />
                <rect x="11.5" y="13" width="9" height="6.5" rx="1.75" stroke="#0E1116" strokeWidth="1.9" />
                <path d="M12.5 7.75H16.5L7.5 16.25H11.5" stroke="#0E1116" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="17.25" cy="7.75" r="2.2" fill="#0369A1" />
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
              background: "#E0F2FE",
              border: "1px solid #BAE6FD",
              borderRadius: 9999,
              padding: "10px 20px",
              fontSize: 20,
              fontWeight: 600,
              color: "#0369A1",
            }}
          >
            <span>WhatsApp CRM · Shared Inbox &amp; Pipelines</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 960 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
              color: "#0E1116",
            }}
          >
            <span>From first hello</span>
            <span>to closed deal.</span>
          </div>
          <div style={{ fontSize: 26, lineHeight: 1.4, color: "#4B5563" }}>
            Manage WhatsApp conversations, organize your customers, track sales, and automate
            follow-ups — all from one workspace.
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
          <span>01 Connect · 02 Organize · 03 Convert · 04 Automate</span>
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
            Plans from ₹499/mo · 0% Meta markup
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
