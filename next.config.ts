import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Las fotos ya vienen en WebP y se sirven desde `public/`. Dejar AVIF activo
  // hace que Next intente un segundo formato por imagen en cada build y el
  // ahorro sobre un WebP ya optimizado no lo justifica.
  images: {
    formats: ["image/webp"],
  },
};

export default nextConfig;
