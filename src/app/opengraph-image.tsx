import { ImageResponse } from "next/og";

export const alt = "Gren — recolección de basura para empresas en Guadalajara";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#08310f",
          color: "#ffffff",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, letterSpacing: -0.5 }}>
          <div style={{ width: 20, height: 20, background: "#11bc00" }} />
          <div style={{ fontWeight: 700 }}>Gren</div>
          <div style={{ opacity: 0.55 }}>Hablamos verde</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 82, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2.5 }}>
          <div>Recolección de basura</div>
          <div>para empresas en</div>
          <div style={{ color: "#11bc00" }}>Guadalajara</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 26 }}>
          <div style={{ display: "flex", opacity: 0.7, maxWidth: 640, lineHeight: 1.4 }}>
            Te compramos cartón, papel, chatarra y plástico, y se descuenta de tu factura.
          </div>
          <div style={{ display: "flex", fontWeight: 700 }}>(33) 2014 8531</div>
        </div>
      </div>
    ),
    size
  );
}
