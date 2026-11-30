import type { NextConfig } from "next";

// Exportación estática: el resultado de `next build` (carpeta out/) se puede publicar en
// Cloudflare Pages o en cualquier alojamiento estático. Las redirecciones de las URL antiguas
// viven en public/_redirects (Cloudflare) y vercel.json (vistas previas en Vercel).
const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  turbopack: { root: __dirname }
};
export default nextConfig;
