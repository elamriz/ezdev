import HomeClient from "./home-client";

export default function Home() {
  const professionalServiceJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://ryzq.dev/#organization",
    name: "Ryzq Digital",
    description:
      "Agence digitale basée à Manage (Hainaut) spécialisée en développement web Next.js, applications mobiles, design UI/UX et SEO local en Belgique",
    url: "https://ryzq.dev",
    logo: "https://ryzq.dev/logo.png",
    image: "https://ryzq.dev/profile-zakariyae.jpg",
    telephone: "+32470886024",
    email: "hello@ryzq.dev",
    founder: {
      "@type": "Person",
      name: "Zakariyae El Amri",
      image: "https://ryzq.dev/profile-zakariyae.jpg",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Manage",
      postalCode: "7170",
      addressRegion: "Hainaut",
      addressCountry: "BE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 50.4742,
      longitude: 4.2367,
    },
    areaServed: [
      { "@type": "City", name: "Manage" },
      { "@type": "City", name: "La Louvière" },
      { "@type": "City", name: "Mons" },
      { "@type": "City", name: "Charleroi" },
      { "@type": "City", name: "Nivelles" },
      { "@type": "AdministrativeArea", name: "Hainaut" },
      { "@type": "AdministrativeArea", name: "Wallonie" },
      { "@type": "City", name: "Bruxelles" },
      { "@type": "Country", name: "Belgique" },
    ],
    priceRange: "€€",
    openingHours: "Mo-Fr 09:00-18:00",
    sameAs: ["https://ryzq.dev", "https://github.com/elamriz"],
    serviceType: [
      "Création de site web",
      "Création de boutique e-commerce & Shopify",
      "Développement Next.js",
      "Application Mobile iOS & Android",
      "UI/UX Design",
      "SEO Local",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services digitaux Ryzq Digital",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Création de site web & SaaS Next.js",
            url: "https://ryzq.dev/creation-site-web-hainaut",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Création de boutique e-commerce & Shopify",
            url: "https://ryzq.dev/creation-ecommerce-shopify-belgique",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Développement d'applications mobiles iOS & Android",
            url: "https://ryzq.dev/developpement-application-mobile-belgique",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Référencement naturel (SEO) technique & local",
            url: "https://ryzq.dev/referencement-seo-belgique",
          },
        },
      ],
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://ryzq.dev/#website",
    url: "https://ryzq.dev",
    name: "Ryzq Digital",
    inLanguage: ["fr-BE", "en"],
    publisher: {
      "@id": "https://ryzq.dev/#organization",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Quels types de projets réalisez-vous ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Nous concevons des sites vitrines orientés conversion, des boutiques e-commerce (Shopify ou sur mesure avec Bancontact), des applications web SaaS (Next.js) ainsi que des applications mobiles iOS et Android.",
        },
      },
      {
        "@type": "Question",
        name: "Quels sont vos tarifs ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Les sites vitrines démarrent à partir de 500 € HTVA, et les projets plus complexes (e-commerce / Shopify, SaaS, applications web ou mobiles) à partir de 1 000 € HTVA selon le périmètre.",
        },
      },
      {
        "@type": "Question",
        name: "Quels sont vos délais moyens ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Un site vitrine ou une landing page soignée prend généralement 2 à 4 semaines. Une application web ou mobile complète demande entre 6 semaines et 3 mois selon le périmètre.",
        },
      },
      {
        "@type": "Question",
        name: "Travaillez-vous uniquement avec de grandes entreprises ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Non. Nous accompagnons aussi bien des indépendants et PME belges que des porteurs de projets SaaS et startups en phase de lancement.",
        },
      },
      {
        "@type": "Question",
        name: "Comment se déroule la collaboration au quotidien ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Tout commence par un appel de cadrage gratuit, suivi d'une proposition claire. Pendant la réalisation, vous suivez chaque avancée sur un lien de pré-production et échangez directement sur WhatsApp ou par visio.",
        },
      },
      {
        "@type": "Question",
        name: "Proposez-vous une maintenance après livraison ?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oui. Nous proposons des forfaits d'accompagnement pour gérer les mises à jour techniques, la sécurité, les évolutions fonctionnelles et l'optimisation SEO continue.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(professionalServiceJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomeClient />
    </>
  );
}
