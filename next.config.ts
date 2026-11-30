import type { NextConfig } from "next";

// Export estático: sirve igual en Netlify o Vercel (carpeta `out/`).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
