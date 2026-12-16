import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FACC15",
          borderRadius: 8,
          border: "1px solid #EAB308",
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <rect
            x="3.5"
            y="4.5"
            width="9"
            height="6.5"
            rx="1.75"
            stroke="#0E1116"
            strokeWidth="1.9"
          />
          <rect
            x="11.5"
            y="13"
            width="9"
            height="6.5"
            rx="1.75"
            stroke="#0E1116"
            strokeWidth="1.9"
          />
          <path
            d="M12.5 7.75H16.5L7.5 16.25H11.5"
            stroke="#0E1116"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="17.25" cy="7.75" r="2.2" fill="#0369A1" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
