import type { Metadata, Viewport } from "next";
import { Archivo, Bricolage_Grotesque } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
});

// Bricolage Grotesque es variable en ancho y en tamaño óptico. El eje de ancho
// no es decorativo: la entrada del titular lo abre de 78 a 100, así que la
// tipografía misma es parte del movimiento.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
  variable: "--font-bricolage",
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
  themeColor: "#16150f",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // `suppressHydrationWarning`: el script del <head> marca <html> con la clase
    // `js` antes de que React hidrate, y esa diferencia es intencional.
    <html
      lang="es-MX"
      className={`${archivo.variable} ${bricolage.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marca que JS está vivo antes de pintar, para que los estados de
            partida de las animaciones sólo se apliquen cuando alguien los vaya
            a poder animar. Sin JS, la página se ve completa. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-verde focus:px-4 focus:py-2 focus:font-semibold focus:text-tinta"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
