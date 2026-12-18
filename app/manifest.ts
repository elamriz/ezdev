import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ryzq Digital — Agence Web, Mobile & SEO (Manage, Hainaut)",
    short_name: "Ryzq Digital",
    description:
      "Agence digitale basée à Manage (Hainaut) spécialisée en développement web Next.js, applications mobiles iOS/Android et SEO local en Belgique.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f7f3",
    theme_color: "#f8f7f3",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/logo.png",
        sizes: "630x325",
        type: "image/png",
      },
    ],
  };
}
