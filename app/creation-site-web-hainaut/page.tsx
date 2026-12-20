import type { Metadata } from "next";
import { SeoLandingPage, SeoLandingData } from "@/components/seo-landing-page";

export const metadata: Metadata = {
  title: "Création de site web dans le Hainaut | Ryzq Digital",
  description:
    "Sites vitrines et e-commerce pour les indépendants et PME du Hainaut. Agence web basée à Manage. Site vitrine à partir de 500 € HTVA.",
  keywords: [
    "création site web Hainaut",
    "agence web Manage",
    "création site internet La Louvière",
    "développeur web Mons",
    "agence web Charleroi",
    "site vitrine PME Belgique",
    "Next.js Hainaut",
  ],
  alternates: {
    canonical: "/creation-site-web-hainaut",
  },
  openGraph: {
    title: "Création de Site Web dans le Hainaut | Ryzq Digital",
    description:
      "Sites vitrines, e-commerce et plateformes Next.js rapides conçus à Manage pour les PME et indépendants du Hainaut.",
    url: "/creation-site-web-hainaut",
    locale: "fr_BE",
    type: "website",
  },
};

const data: SeoLandingData = {
  slug: "creation-site-web-hainaut",
  eyebrow: "MANAGE · LA LOUVIÈRE · MONS · CHARLEROI",
  h1: "Création de site web dans le Hainaut pour indépendants et PME",
  lead: "Basée à Manage (7170), Ryzq Digital conçoit des sites vitrines, e-commerce et plateformes sur mesure en Next.js pour les indépendants et PME du Hainaut et de Wallonie.",
  serviceName: "Création de site web dans le Hainaut",
  areaServed: [
    "Manage",
    "La Louvière",
    "Mons",
    "Charleroi",
    "Nivelles",
    "Binche",
    "Soignies",
    "Hainaut",
    "Wallonie",
  ],
  highlights: [
    {
      title: "Vitesse & Core Web Vitals",
      desc: "Développement Next.js ultra-rapide sur mobile pour réduire le taux de rebond et favoriser votre classement Google.",
    },
    {
      title: "SEO local structuré",
      desc: "Balisage Schema.org, titres sémantiques et optimisation de votre visibilité sur les recherches locales du Hainaut.",
    },
    {
      title: "Interlocuteur direct à Manage",
      desc: "Pas de sous-traitance ni d'intermédiaire : vous échangez directement avec la personne qui conçoit votre site.",
    },
  ],
  deliverablesTitle: "Ce qui est inclus dans chaque projet",
  deliverables: [
    "Design éditorial sur mesure mobile-first",
    "Développement Next.js & TypeScript",
    "SEO technique & données structurées JSON-LD",
    "Intégration WhatsApp & formulaires de devis",
    "Configuration nom de domaine & hébergement",
    "Propriété 100% du code source",
  ],
  timeline: "2 à 4 semaines pour un site vitrine",
  budget: "À partir de 500 € HTVA selon périmètre",
  zonesTitle: "Proximité dans tout le Hainaut",
  zonesDesc:
    "Rendez-vous possibles en présentiel dans la région du Centre, à Mons, Charleroi ou Nivelles, et suivi fluide en visio partout en Belgique.",
  zones: [
    "Manage",
    "La Louvière",
    "Binche",
    "Soignies",
    "Mons",
    "Charleroi",
    "Nivelles",
    "Brabant Wallon",
  ],
  faqs: [
    {
      question: "Pourquoi choisir Next.js plutôt qu'un WordPress classique ?",
      answer:
        "Next.js offre des temps de chargement nettement plus rapides, aucune faille de plugins tiers à maintenir chaque semaine et un contrôle total sur le SEO technique.",
    },
    {
      question: "Est-ce que je reste propriétaire de mon site et de mon domaine ?",
      answer:
        "Oui, à 100%. Le nom de domaine, l'hébergement et le dépôt de code source sont à votre nom dès la livraison.",
    },
    {
      question: "Pouvez-vous reprendre et moderniser un site existant sans perdre mon SEO ?",
      answer:
        "Oui, nous mettons en place un plan complet de redirections 301 et préservons vos URLs stratégiques pour maintenir puis améliorer votre trafic Google.",
    },
  ],
  project: {
    name: "CTI ELEC",
    description:
      "Pour cet électricien bruxellois, nous avons créé un site avec un module de demande de devis, des pages de services et des pages dédiées aux communes desservies.",
    url: "https://www.cti-elec.be/",
  },
  relatedPosts: [
    {
      slug: "creation-site-web-hainaut-manage-pme",
      title:
        "Création de site web dans le Hainaut (Manage, La Louvière, Mons, Charleroi) : le guide 2026",
    },
    {
      slug: "combien-coute-site-web-belgique-2026",
      title:
        "Combien coûte un site web ou une application mobile en Belgique en 2026 ?",
    },
    {
      slug: "refonte-site-web-sans-perdre-seo",
      title:
        "Refonte de site web : comment moderniser votre site sans perdre votre référencement ?",
    },
  ],
};

export default function CreationSiteWebHainautPage() {
  return <SeoLandingPage data={data} />;
}
