import type { Metadata } from "next";
import { SeoLandingPage, SeoLandingData } from "@/components/seo-landing-page";

export const metadata: Metadata = {
  title:
    "Référencement Naturel (SEO) & Performance Web en Belgique | Ryzq Digital",
  description:
    "Audit SEO technique, optimisation Core Web Vitals, données structurées JSON-LD et SEO local dans le Hainaut et en Belgique pour dominer Google.",
  keywords: [
    "référencement SEO Belgique",
    "SEO local Hainaut",
    "audit SEO technique Next.js",
    "consultant SEO Manage",
    "Core Web Vitals optimisation",
    "visibilité Google PME Wallonie",
  ],
  alternates: {
    canonical: "https://ryzq.dev/referencement-seo-belgique",
  },
  openGraph: {
    title: "Référencement Naturel (SEO) en Belgique | Ryzq Digital",
    description:
      "Boostez votre visibilité sur Google en Belgique grâce au SEO technique, à la performance web et au contenu local ciblé.",
    url: "https://ryzq.dev/referencement-seo-belgique",
    locale: "fr_BE",
    type: "website",
  },
};

const data: SeoLandingData = {
  slug: "referencement-seo-belgique",
  eyebrow: "SEO TECHNIQUE · SEO LOCAL · PERFORMANCE",
  h1: "Référencement Google (SEO) technique & local pour entreprises belges",
  lead: "Attirez des clients qualifiés sans dépendre uniquement de la publicité payante grâce à une architecture web rapide, sémantique et pensée pour le marché belge.",
  serviceName: "Référencement naturel SEO technique et local",
  areaServed: ["Manage", "Hainaut", "Wallonie", "Bruxelles", "Belgique"],
  highlights: [
    {
      title: "Core Web Vitals 95–100%",
      desc: "Optimisation LCP, CLS, polices et images AVIF/WebP pour répondre aux exigences de vitesse de Google.",
    },
    {
      title: "Données structurées JSON-LD",
      desc: "Implémentation de schémas LocalBusiness, Service, FAQPage et BlogPosting pour maximiser vos résultats enrichis.",
    },
    {
      title: "Résultats mesurables",
      desc: "Jusqu'à +180% de trafic organique constaté sur nos déploiements locaux (cas client COSTI ELEC en Belgique).",
    },
  ],
  deliverablesTitle: "Notre méthodologie SEO complète",
  deliverables: [
    "Audit technique complet & Search Console",
    "Recherche de mots-clés locaux à forte intention",
    "Optimisation des balises Title, Hn & méta-descriptions",
    "Maillage interne & pages piliers ciblées",
    "Plan de redirections 301 lors des refontes",
    "Suivi de positionnement & rapport clair",
  ],
  timeline: "Premiers effets techniques sous 2 à 6 semaines",
  budget: "À partir de 500 € HTVA (audit & optimisation)",
  zonesTitle: "Ciblage local & national",
  zonesDesc:
    "Nous positionnons vos services sur des requêtes locales précises dans le Hainaut et en Wallonie, ainsi que sur des requêtes nationales en Belgique.",
  zones: [
    "Manage",
    "La Louvière",
    "Mons",
    "Charleroi",
    "Nivelles",
    "Namur",
    "Liège",
    "Bruxelles",
  ],
  faqs: [
    {
      question: "Combien de temps faut-il pour voir des résultats en SEO ?",
      answer:
        "Les corrections techniques et d'indexation agissent en quelques semaines, tandis que le positionnement durable sur des mots-clés concurrentiels se consolide sur 2 à 4 mois.",
    },
    {
      question: "Travaillez-vous aussi sur Google Business Profile ?",
      answer:
        "Oui, nous alignons votre site web, vos pages locales et votre fiche Google Business Profile pour capter les appels et demandes sur Google Maps.",
    },
  ],
  relatedPosts: [
    {
      slug: "optimiser-seo-nextjs",
      title: "Comment optimiser son SEO technique avec Next.js",
    },
    {
      slug: "refonte-site-web-sans-perdre-seo",
      title:
        "Refonte de site web : comment moderniser votre site sans perdre votre référencement ?",
    },
    {
      slug: "creation-site-web-hainaut-manage-pme",
      title:
        "Création de site web dans le Hainaut (Manage, La Louvière, Mons, Charleroi)",
    },
  ],
};

export default function ReferencementSeoPage() {
  return <SeoLandingPage data={data} />;
}
