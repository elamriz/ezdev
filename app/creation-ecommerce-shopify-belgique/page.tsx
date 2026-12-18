import type { Metadata } from "next";
import { SeoLandingPage, SeoLandingData } from "@/components/seo-landing-page";

export const metadata: Metadata = {
  title:
    "Création de Site E-commerce & Boutique Shopify en Belgique | Ryzq Digital",
  description:
    "Agence e-commerce et Shopify basée à Manage (Hainaut). Boutiques en ligne rapides, paiement Bancontact & Stripe, gestion de stock et SEO produits partout en Belgique.",
  keywords: [
    "création site e-commerce Belgique",
    "agence Shopify Belgique",
    "création boutique Shopify Hainaut",
    "e-commerce Bancontact Stripe",
    "développeur Shopify Manage",
    "boutique en ligne Wallonie",
    "Shopify headless Next.js",
  ],
  alternates: {
    canonical: "https://ryzq.dev/creation-ecommerce-shopify-belgique",
  },
  openGraph: {
    title: "Création E-commerce & Boutique Shopify en Belgique | Ryzq Digital",
    description:
      "Lancez une boutique en ligne performante sur Shopify ou Next.js avec Bancontact, Stripe, livraison automatisée et SEO produits.",
    url: "https://ryzq.dev/creation-ecommerce-shopify-belgique",
    locale: "fr_BE",
    type: "website",
  },
};

const data: SeoLandingData = {
  slug: "creation-ecommerce-shopify-belgique",
  eyebrow: "SHOPIFY · E-COMMERCE SUR MESURE · BANCONTACT",
  h1: "Création de boutique e-commerce & Shopify pensée pour vendre en Belgique",
  lead: "De la boutique Shopify clé en main à l'e-commerce headless sous Next.js, nous concevons des boutiques rapides, faciles à gérer et optimisées pour le paiement belge.",
  serviceName: "Création de site e-commerce et boutique Shopify",
  areaServed: [
    "Manage",
    "Hainaut",
    "Wallonie",
    "Bruxelles",
    "Flandre",
    "Belgique",
  ],
  highlights: [
    {
      title: "Shopify ou sur mesure",
      desc: "Configuration avancée de thèmes Shopify sur mesure ou développement headless Next.js pour une liberté totale de design et de vitesse.",
    },
    {
      title: "Paiements & logistique belges",
      desc: "Intégration native de Bancontact, Apple Pay, Stripe, bpost, Mondial Relay et facturation conforme dès le lancement.",
    },
    {
      title: "SEO fiches produits & conversion",
      desc: "Structure des collections, données structurées produits, tunnel d'achat sans friction et relances paniers abandonnés.",
    },
  ],
  deliverablesTitle: "Inclus dans votre boutique en ligne",
  deliverables: [
    "Design sur mesure orienté fiche produit",
    "Configuration Shopify ou Next.js Commerce",
    "Paiements Bancontact, Carte, Apple Pay & Stripe",
    "Modes de livraison (bpost, Mondial Relay, retrait)",
    "SEO collections, produits & Google Shopping",
    "Formation à la gestion des stocks et commandes",
  ],
  timeline: "3 à 6 semaines selon la taille du catalogue",
  budget: "À partir de 1 000 € HTVA selon le catalogue",
  zonesTitle: "Pour commerçants et marques belges",
  zonesDesc:
    "Nous accompagnons les commerces locaux du Hainaut qui passent en ligne comme les marques e-commerce actives partout en Belgique et en Europe.",
  zones: [
    "Manage",
    "La Louvière",
    "Mons",
    "Charleroi",
    "Nivelles",
    "Wallonie",
    "Bruxelles",
    "Belgique",
  ],
  faqs: [
    {
      question: "Faut-il choisir Shopify ou un e-commerce sur mesure ?",
      answer:
        "Shopify est idéal pour 85% des marques et commerçants qui veulent gérer catalogue, stocks et promotions simplement avec un écosystème fiable. Le sur mesure (Next.js + Stripe) devient pertinent pour des configurations B2B complexes ou des marketplaces.",
    },
    {
      question: "Est-ce que Bancontact et bpost fonctionnent dès la mise en ligne ?",
      answer:
        "Oui, nous configurons intégralement Bancontact, Apple Pay, cartes bancaires ainsi que vos grilles tarifaires et étiquettes bpost ou Mondial Relay.",
    },
    {
      question: "Serai-je autonome pour ajouter de nouveaux produits ?",
      answer:
        "Complètement. Nous livrons un back-office clair accompagné d'une session de prise en main pour gérer vos produits, codes promo et commandes en toute autonomie.",
    },
  ],
  relatedPosts: [
    {
      slug: "ecommerce-belgique-2026",
      title: "E-commerce en Belgique : Tendances et stratégies 2026",
    },
    {
      slug: "combien-coute-site-web-belgique-2026",
      title:
        "Combien coûte un site web ou une application mobile en Belgique en 2026 ?",
    },
  ],
};

export default function CreationEcommerceShopifyPage() {
  return <SeoLandingPage data={data} />;
}
