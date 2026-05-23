import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 110,
          background: "#14A8B8",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#F6F7E0",
          borderRadius: "40px",
          lineHeight: 1,
        }}
      >
        ☀
      </div>
    ),
    {
      ...size,
    }
  );
}
