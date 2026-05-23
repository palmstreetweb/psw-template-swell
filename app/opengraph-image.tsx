import { ImageResponse } from "next/og";
import fs from "fs";
import path from "path";

export const alt = "SWELL Surf School | Pismo Beach, CA";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";
export const runtime = "nodejs";

export default async function Image() {
  let heroSrc = "";
  try {
    const heroPath = path.join(process.cwd(), "public/images/hero.jpg");
    const heroBuffer = fs.readFileSync(heroPath);
    const heroBase64 = heroBuffer.toString("base64");
    heroSrc = `data:image/jpeg;base64,${heroBase64}`;
  } catch (error) {
    console.error("Failed to read hero image for OG representation:", error);
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          backgroundColor: "#0D2B30",
        }}
      >
        {/* Background photo */}
        {heroSrc && (
          <img
            src={heroSrc}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
            alt=""
          />
        )}
        
        {/* Dark overlay scrim */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(13, 43, 48, 0.7)",
            display: "flex",
          }}
        />

        {/* Content Overlay */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px",
            textAlign: "center",
          }}
        >
          {/* Wave/Sun Brand Icon */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "24px",
              border: "4px solid #14A8B8",
              borderRadius: "40px",
              width: "90px",
              height: "90px",
              backgroundColor: "rgba(20, 168, 184, 0.25)",
            }}
          >
            <span style={{ fontSize: "44px", color: "#14A8B8", lineHeight: "1" }}>☀</span>
          </div>

          <h1
            style={{
              fontSize: "90px",
              fontWeight: 900,
              textTransform: "uppercase",
              color: "#F6F7E0",
              margin: 0,
              letterSpacing: "-0.04em",
              fontFamily: "sans-serif",
            }}
          >
            SWELL
          </h1>
          
          <p
            style={{
              fontSize: "26px",
              fontWeight: 400,
              color: "#14A8B8",
              marginTop: "20px",
              textTransform: "uppercase",
              letterSpacing: "0.18em",
              fontFamily: "monospace",
            }}
          >
            SURF SCHOOL &bull; PISMO BEACH, CA
          </p>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
