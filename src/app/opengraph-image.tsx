import { ImageResponse } from "next/og";

export const alt = "Desahogo Pro: apoyo emocional gratis y escucha anónima en Colombia";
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
          padding: 80,
          background: "linear-gradient(135deg, #090a0f 0%, #1a1530 60%, #0f3a3a 100%)",
          color: "#f4f4f7",
        }}
      >
        <div style={{ fontSize: 34, color: "#5eead4", marginBottom: 24, display: "flex" }}>
          Desahogo Pro · Colombia
        </div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1, display: "flex" }}>
          Escucha radical sin costo
        </div>
        <div style={{ fontSize: 36, color: "#d4d4d8", marginTop: 28, display: "flex" }}>
          30 minutos de apoyo emocional anónimo y gratuito
        </div>
      </div>
    ),
    { ...size },
  );
}
