import type { Metadata } from "next";
import { BlogList } from "@/components/blog-list";

export const metadata: Metadata = {
  title: "Journal | Ryzq Digital — Blog Web, SEO & Produit (Manage, Hainaut)",
  description:
    "Guides pratiques sur la création de site web dans le Hainaut, le SEO technique Next.js, les tarifs web en Belgique et l'automatisation IA. Agence digitale basée à Manage.",
  keywords: [
    "blog développement web Belgique",
    "création site web Hainaut",
    "agence web Manage",
    "SEO local Hainaut",
    "Next.js Belgique",
    "tarif site web Belgique",
    "automatisation IA PME",
  ],
  alternates: {
    canonical: "https://ryzq.dev/blog",
  },
  openGraph: {
    title: "Journal | Ryzq Digital — Manage, Hainaut",
    description:
      "Guides pratiques sur le développement Next.js, le SEO local en Belgique et la conception de produits digitaux.",
    url: "https://ryzq.dev/blog",
    siteName: "Ryzq Digital",
    locale: "fr_BE",
    type: "website",
  },
};

export default function BlogPage() {
  return <BlogList />;
}
