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
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 7H17.5L6.5 17H19"
            stroke="#0E1116"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="17.5" cy="7" r="2.2" fill="#0369A1" />
          <circle cx="6.5" cy="17" r="2.2" fill="#0E1116" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
