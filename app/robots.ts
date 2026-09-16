import type { MetadataRoute } from "next";
import { sitio } from "@/contenido/sitio";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // La ruta del formulario no tiene nada que indexar y sólo acepta POST.
      disallow: "/api/",
    },
    sitemap: `${sitio.url}/sitemap.xml`,
  };
}
