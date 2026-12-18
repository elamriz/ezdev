import { ImageResponse } from "next/og";

export const alt =
  "Ryzq Digital — Agence Web, Mobile & Produit (Manage, Hainaut)";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f8f7f3",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          color: "#191815",
          border: "16px solid #efede5",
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
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            RYZQ DIGITAL
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#fcfbf8",
              border: "1px solid #e2dfd4",
              borderRadius: "999px",
              padding: "10px 20px",
              fontSize: 18,
              fontWeight: 700,
              color: "#66635a",
            }}
          >
            MANAGE · HAINAUT · BELGIQUE
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            <span>Sites web Next.js, apps mobiles</span>
            <span style={{ color: "#4338ca" }}>& SEO local qui convertissent.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: "#66635a",
              lineHeight: 1.4,
            }}
          >
            Agence digitale indépendante basée à Manage (Hainaut). Réponse
            sous 24h · Code 100% propriétaire.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #e2dfd4",
            paddingTop: "24px",
            fontSize: 20,
            color: "#66635a",
            fontWeight: 600,
          }}
        >
          <span>ryzq.dev</span>
          <span>hello@ryzq.dev · +32 470 88 60 24</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
