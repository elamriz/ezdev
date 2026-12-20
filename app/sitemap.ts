import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-data";
import { SITE_ORIGIN } from "@/lib/site-url.mjs";

const staticPaths = [
  "/",
  "/creation-site-web-hainaut",
  "/creation-ecommerce-shopify-belgique",
  "/developpement-application-mobile-belgique",
  "/referencement-seo-belgique",
  "/blog",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = staticPaths.map((path) => ({ url: `${SITE_ORIGIN}${path}` }));
  const blogPages = blogPosts.map((post) => ({
    url: `${SITE_ORIGIN}/blog/${post.slug}`,
    lastModified: post.updatedAt ?? post.date,
  }));

  return [...staticPages, ...blogPages];
}
