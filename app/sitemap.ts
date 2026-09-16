import type { MetadataRoute } from "next";
import { sitio } from "@/contenido/sitio";
import { municipios } from "@/contenido/municipios";

export default function sitemap(): MetadataRoute.Sitemap {
  const ahora = new Date();

  return [
    { url: sitio.url, lastModified: ahora, changeFrequency: "monthly", priority: 1 },
    // Las páginas de municipio son la vía por la que llega la búsqueda local,
    // así que pesan más que las legales.
    ...municipios.map((m) => ({
      url: `${sitio.url}/${m.slug}`,
      lastModified: ahora,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${sitio.url}/aviso-de-privacidad`,
      lastModified: ahora,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    {
      url: `${sitio.url}/terminos-y-condiciones`,
      lastModified: ahora,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
  ];
}
