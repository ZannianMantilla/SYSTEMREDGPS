import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exportación 100 % estática (carpeta out/): se sirve en cualquier hosting sin Node ni PHP.
  output: "export",
  // /nosotros/ -> out/nosotros/index.html (funciona en Apache/LiteSpeed sin reglas extra)
  trailingSlash: true,
  // GitHub Pages sirve el sitio en /SYSTEMREDGPS/; en el dominio propio queda vacío.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
