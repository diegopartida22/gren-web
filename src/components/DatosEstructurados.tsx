import { preguntas, servicios } from "@/lib/contenido";
import { materiales, site, zonas } from "@/lib/site";

/**
 * Datos estructurados schema.org. Cubre tres cosas que el sitio actual no tiene:
 * negocio local con zonas de servicio, catálogo de servicios y FAQ enriquecida.
 */
export default function DatosEstructurados() {
  const grafo = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "Organization"],
        "@id": `${site.url}/#negocio`,
        name: site.name,
        legalName: site.legal,
        slogan: site.tagline,
        url: site.url,
        logo: { "@type": "ImageObject", url: `${site.url}/img/logo.png`, width: 297, height: 125 },
        image: `${site.url}/img/contenedor.webp`,
        description:
          "Servicio privado de recolección, transporte y valorización de residuos sólidos no peligrosos para empresas, comercios, escuelas y fraccionamientos en el área metropolitana de Guadalajara.",
        telephone: site.phone.e164,
        email: site.email,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.state,
          postalCode: site.address.zip,
          addressCountry: site.address.country,
        },
        areaServed: zonas.map((z) => ({
          "@type": "City",
          name: z.nombre,
          containedInPlace: { "@type": "State", name: "Jalisco" },
        })),
        knowsLanguage: "es-MX",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "18:00",
          },
          { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "14:00" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Manejo integral de residuos",
          itemListElement: servicios.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.t, description: s.d, serviceType: "Manejo de residuos" },
          })),
        },
        makesOffer: materiales.map((m) => ({
          "@type": "Offer",
          name: `Compra de ${m.nombre.toLowerCase()}`,
          description: m.detalle,
          businessFunction: "http://purl.org/goodrelations/v1#Buy",
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#sitio`,
        url: site.url,
        name: `${site.name} — ${site.tagline}`,
        inLanguage: "es-MX",
        publisher: { "@id": `${site.url}/#negocio` },
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#preguntas`,
        mainEntity: preguntas.map((p) => ({
          "@type": "Question",
          name: p.q,
          acceptedAnswer: { "@type": "Answer", text: p.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(grafo).replace(/</g, "\\u003c") }}
    />
  );
}
