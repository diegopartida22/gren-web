import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Sans } from "next/font/google";
import { sitio } from "@/contenido/sitio";
import Encabezado from "@/componentes/Encabezado";
import PieDePagina from "@/componentes/PieDePagina";
import Animaciones from "@/componentes/Animaciones";
import "./globals.css";

// Instrument Sans en títulos e Inter en cuerpo: la primera tiene remates un
// poco más redondeados y da el tono amable; la segunda es la más legible de
// las dos en párrafos largos. Ambas se auto-hospedan, así que no hay petición
// a Google desde el navegador del visitante.
const titulo = Instrument_Sans({
  subsets: ["latin"],
  variable: "--fuente-titulo",
  display: "swap",
});

const cuerpo = Inter({
  subsets: ["latin"],
  variable: "--fuente-cuerpo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(sitio.url),
  title: {
    default: "Gren — Recolección de residuos para empresas en Guadalajara",
    template: "%s | Gren",
  },
  description: sitio.descripcion,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: sitio.nombre,
    title: "Gren — Recolección de residuos para empresas en Guadalajara",
    description: sitio.descripcion,
    url: "/",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${titulo.variable} ${cuerpo.variable}`}>
      <head>
        {/*
          Marca el documento como "animable" antes del primer pintado. Va aquí
          y no en un efecto de React porque un efecto corre después de pintar:
          el contenido se vería un instante y luego desaparecería para entrar.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("anim")`,
          }}
        />
      </head>
      <body>
        <a
          href="#contenido"
          // Este brinca y mueve el foco; no tiene que pasear por la página.
          data-salto-directo
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-verde focus:px-4 focus:py-2 focus:text-white"
        >
          Saltar al contenido
        </a>
        <Encabezado />
        <main id="contenido">{children}</main>
        <PieDePagina />
        <Animaciones />
      </body>
    </html>
  );
}
