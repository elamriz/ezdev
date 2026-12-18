import type { Metadata } from "next";
import { SeoLandingPage, SeoLandingData } from "@/components/seo-landing-page";

export const metadata: Metadata = {
  title:
    "Développement d'Applications Mobiles iOS & Android en Belgique | Ryzq Digital",
  description:
    "Conception d'applications mobiles iOS, Android, marketplaces et SaaS sur mesure en Belgique. Accompagnement complet depuis Manage (Hainaut).",
  keywords: [
    "développement application mobile Belgique",
    "création app iOS Android Hainaut",
    "développeur mobile Wallonie",
    "application sur mesure Belgique",
    "PWA Belgique",
    "MVP startup Belgique",
  ],
  alternates: {
    canonical: "https://ryzq.dev/developpement-application-mobile-belgique",
  },
  openGraph: {
    title: "Développement d'Applications Mobiles en Belgique | Ryzq Digital",
    description:
      "Apps iOS & Android, marketplaces et Progressive Web Apps conçues de A à Z pour vos utilisateurs en Belgique.",
    url: "https://ryzq.dev/developpement-application-mobile-belgique",
    locale: "fr_BE",
    type: "website",
  },
};

const data: SeoLandingData = {
  slug: "developpement-application-mobile-belgique",
  eyebrow: "IOS · ANDROID · PWA · SAAS",
  h1: "Développement d'applications mobiles iOS & Android sur mesure en Belgique",
  lead: "De l'idée au lancement sur l'App Store et Google Play, nous concevons des applications mobiles fluides, scalables et prêtes à être adoptées.",
  serviceName: "Développement d'applications mobiles iOS et Android",
  areaServed: ["Hainaut", "Wallonie", "Bruxelles", "Flandre", "Belgique"],
  highlights: [
    {
      title: "Expérience native fluide",
      desc: "Interfaces soignées, temps réel, notifications push et parcours pensés pour la rétention dès la première ouverture.",
    },
    {
      title: "Architecture API & Cloud",
      desc: "Backends sécurisés, paiements intégrés (Stripe, Apple Pay, Bancontact) et conformité RGPD européenne.",
    },
    {
      title: "Approche pragmatique (MVP)",
      desc: "Priorisation des fonctionnalités clés pour mettre un premier produit entre les mains de vos utilisateurs rapidement.",
    },
  ],
  deliverablesTitle: "Ce que nous construisons ensemble",
  deliverables: [
    "Prototypage UI/UX des écrans clés",
    "Application iOS & Android ou PWA",
    "Authentification, base de données & API",
    "Notifications push & messagerie temps réel",
    "Préparation fiches App Store & Google Play",
    "Suivi technique et évolutions continues",
  ],
  timeline: "6 à 12 semaines selon le périmètre",
  budget: "À partir de 1 000 € HTVA selon les fonctionnalités",
  zonesTitle: "Pour startups & PME belges",
  zonesDesc:
    "Nous accompagnons des porteurs de projets et entreprises basés dans le Hainaut, en Wallonie, à Bruxelles et à l'international.",
  zones: ["Manage", "Hainaut", "Wallonie", "Bruxelles", "Belgique", "Remote"],
  faqs: [
    {
      question: "Faut-il choisir une PWA ou une application native iOS & Android ?",
      answer:
        "Une PWA suffit souvent pour un outil B2B ou de réservation rapide à budget maîtrisé, tandis qu'une app mobile dédiée s'impose pour la présence App Store/Google Play, le GPS continu ou les interactions riches.",
    },
    {
      question: "Gérez-vous la publication sur l'App Store et le Play Store ?",
      answer:
        "Oui, nous vous accompagnons sur la création des comptes développeurs Apple/Google, les captures d'écran et la soumission jusqu'à validation.",
    },
  ],
  relatedPosts: [
    {
      slug: "progressive-web-apps-2026",
      title: "Progressive Web Apps : L'avenir du mobile en 2026",
    },
    {
      slug: "saas-scalable-nextjs-15",
      title:
        "Développer un SaaS scalable avec Next.js : architecture & bonnes pratiques",
    },
  ],
};

export default function DevAppMobilePage() {
  return <SeoLandingPage data={data} />;
}
