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
          background: "#C83E0E",
          borderRadius: 7,
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
        >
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
    ),
    { ...size },
  );
}
