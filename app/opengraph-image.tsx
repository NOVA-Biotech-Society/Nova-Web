import { ImageResponse } from "next/og";

export const alt = "Nova — Assistance au mouvement pour la prière";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #fbfdfe 0%, #eef6f9 56%, #ffffff 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 34,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#2c6f8e",
            fontWeight: 700,
          }}
        >
          Nova
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 68,
            lineHeight: 1.05,
            color: "#101820",
            fontWeight: 700,
            maxWidth: 900,
          }}
        >
          Accompagner les mouvements de la prière avec stabilité et dignité.
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 30,
            color: "#627889",
            maxWidth: 880,
          }}
        >
          Prototype d’assistance au mouvement — en développement.
        </div>
      </div>
    ),
    size,
  );
}
