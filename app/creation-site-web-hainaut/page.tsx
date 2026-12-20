import type { Metadata } from "next";
import { SeoLandingPage, SeoLandingData } from "@/components/seo-landing-page";

export const metadata: Metadata = {
  title: "Création de site web à Charleroi et dans le Hainaut | Ryzq Digital",
  description:
    "Ryzq Digital, agence web basée à Manage, crée des sites pour les PME de Charleroi et du Hainaut. Site vitrine dès 500 € HTVA, délai indicatif de 2 à 4 semaines.",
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
    title: "Création de site web à Charleroi et dans le Hainaut | Ryzq Digital",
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
  h1: "Création de site web à Charleroi et dans le Hainaut",
  lead: "Ryzq Digital est une agence web basée à Manage qui crée des sites pour les indépendants et les PME de Charleroi et du Hainaut. Un site vitrine démarre à 500 € HTVA, avec un délai indicatif de 2 à 4 semaines selon le projet.",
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
      question: "Où faire créer un site web à Charleroi ?",
      answer:
        "Ryzq Digital accompagne les indépendants et les PME de Charleroi depuis Manage. Nous réalisons des sites vitrines et des boutiques en ligne. Les rendez-vous peuvent se faire à Charleroi ou en visioconférence, et vous échangez directement avec la personne qui développe votre site.",
    },
    {
      question: "Combien coûte un site vitrine à Charleroi chez Ryzq Digital ?",
      answer:
        "Le tarif commence à 500 € HTVA pour un site vitrine. Le devis précise le nombre de pages, le design mobile, le référencement technique, les options de contact et les coûts éventuels d’hébergement ou de maintenance. Pour une boutique en ligne, le tarif de départ est de 1 000 € HTVA.",
    },
    {
      question: "Comment comparer les agences web à Charleroi avec un budget serré ?",
      answer:
        "Comparez des devis avec le même nombre de pages et les mêmes fonctionnalités. Vérifiez qui fournit les textes et les photos, ce qui est prévu pour le référencement, le coût annuel de l’hébergement et de la maintenance, et à qui appartiendront le code et le nom de domaine. Demandez aussi à voir un site client en ligne sur téléphone.",
    },
    {
      question: "Est-ce que je reste propriétaire de mon site et de mon domaine ?",
      answer:
        "Oui, à 100%. Le nom de domaine, l'hébergement et le dépôt de code source sont à votre nom dès la livraison.",
    },
    {
      question: "Pouvez-vous reprendre et moderniser un site existant sans perdre mon SEO ?",
      answer:
        "Nous recensons les pages qui attirent du trafic, conservons leurs URL lorsque c’est possible et redirigeons les adresses qui changent. Après la mise en ligne, nous vérifions l’exploration et l’indexation dans Search Console.",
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
