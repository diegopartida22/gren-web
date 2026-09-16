import { sitio, municipios, preguntas } from "@/contenido/sitio";

/**
 * Datos estructurados de LocalBusiness y FAQPage.
 *
 * Van en la portada porque es la página que Google usa como ficha del negocio.
 * El bloque de preguntas repite el texto que ya se ve en pantalla a propósito:
 * Google marca como engañoso el FAQ estructurado que no existe en la página.
 */
export default function DatosEstructurados() {
  const datos = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${sitio.url}/#negocio`,
        name: sitio.nombre,
        legalName: sitio.razonSocial,
        slogan: sitio.lema,
        description: sitio.descripcion,
        url: sitio.url,
        telephone: "+523320148531",
        email: sitio.correo,
        image: `${sitio.url}/img/hero.webp`,
        address: {
          "@type": "PostalAddress",
          streetAddress: sitio.domicilio.calle,
          addressLocality: sitio.domicilio.ciudad,
          addressRegion: sitio.domicilio.estado,
          postalCode: sitio.domicilio.cp,
          addressCountry: "MX",
        },
        areaServed: municipios.map((m) => ({
          "@type": "City",
          name: m.nombre,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${sitio.url}/#preguntas`,
        mainEntity: preguntas.map((f) => ({
          "@type": "Question",
          name: f.p,
          acceptedAnswer: { "@type": "Answer", text: f.r },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(datos) }}
    />
  );
}
