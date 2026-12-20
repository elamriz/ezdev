import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/lib/site-url.mjs";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ["*", "OAI-SearchBot"],
        allow: "/",
        disallow: ["/private/", "/api/", "/business-card"],
      },
    ],
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
  };
}
