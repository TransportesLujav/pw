import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/html/index.html", destination: "/", permanent: true },
      { source: "/html/servicio.html", destination: "/#servicios", permanent: true },
      { source: "/html/servicios.html", destination: "/#servicios", permanent: true },
      { source: "/servicio.html", destination: "/#servicios", permanent: true },
      { source: "/servicios.html", destination: "/#servicios", permanent: true },
      { source: "/servicios", destination: "/#servicios", permanent: true },
      { source: "/html/contacto.html", destination: "/#contacto", permanent: true },
      { source: "/contacto.html", destination: "/#contacto", permanent: true },
      { source: "/contacto", destination: "/#contacto", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
