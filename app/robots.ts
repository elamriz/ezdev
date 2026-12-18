import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/private/", "/api/", "/business-card"],
      },
    ],
    sitemap: "https://ryzq.dev/sitemap.xml",
    host: "https://ryzq.dev",
  };
}
