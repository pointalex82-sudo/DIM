import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "DIM — Digital Influence Marketing";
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
          backgroundColor: "#FFFFFF",
          padding: "72px",
          color: "#09090B",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "28px",
              fontWeight: 800,
              letterSpacing: "-0.04em",
            }}
          >
            <span
              style={{
                width: "22px",
                height: "22px",
                borderRadius: "9999px",
                background: "linear-gradient(135deg, #1432FF, #8F12E6, #F200A6)",
              }}
            />
            <span>DIGITAL INFLUENCE MARKETING</span>
          </div>
          <span
            style={{
              fontSize: "22px",
              fontWeight: 700,
              color: "#71717A",
            }}
          >
            DIM.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: "88px",
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: "-0.05em",
          }}
        >
          <span>CRÉER.</span>
          <span>ACQUÉRIR.</span>
          <span style={{ color: "#1432FF" }}>DOMINER.</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #E4E4E7",
            paddingTop: "24px",
            fontSize: "24px",
            fontWeight: 700,
            color: "#52525B",
          }}
        >
          <span>WEB · ADS · VENTE · COACHING IA</span>
          <span>dimagncy82@gmail.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

