import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

const title = "Recolección de basura en Guadalajara para empresas | Gren";
const description =
  "Servicio privado de recolección de residuos no peligrosos en Guadalajara, Zapopan, Tlaquepaque, Tlajomulco y El Salto. Contenedores en comodato, disposición autorizada y compra de cartón, papel, chatarra y plástico que se bonifica en tu factura.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Gren" },
  description,
  applicationName: site.name,
  keywords: [
    "recolección de basura Guadalajara",
    "recolección de residuos industriales Jalisco",
    "manejo integral de residuos Guadalajara",
    "compra de cartón Guadalajara",
    "compra de chatarra Zapopan",
    "renta de contenedores de basura Guadalajara",
    "destrucción de archivo muerto Guadalajara",
    "residuos sólidos no peligrosos SEMADET",
  ],
  authors: [{ name: site.legal }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: site.url,
    siteName: `${site.name} — ${site.tagline}`,
    title,
    description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Gren — recolección de residuos en Guadalajara" }],
  },
  twitter: { card: "summary_large_image", title, description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  icons: { icon: "/img/fv.png", apple: "/img/fv.png" },
  category: "business",
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#0e5518",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={archivo.variable}>
      <body className="antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-forest focus:px-4 focus:py-2 focus:text-white"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
