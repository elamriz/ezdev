import HomeClient from "./home-client";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://ryzq.dev",
    name: "Ryzq Digital",
    description:
      "Agence digitale basée à Manage (Hainaut) spécialisé en développement web Next.js, applications mobiles, design UI/UX et SEO local en Belgique",
    url: "https://ryzq.dev",
    telephone: "+32470886024",
    email: "hello@ryzq.dev",
    founder: {
      "@type": "Person",
      name: "Zakariyae El Amri",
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
      { "@type": "AdministrativeArea", name: "Hainaut" },
      { "@type": "AdministrativeArea", name: "Wallonie" },
      { "@type": "City", name: "Bruxelles" },
      { "@type": "Country", name: "Belgique" },
    ],
    priceRange: "€€",
    openingHours: "Mo-Fr 09:00-18:00",
    sameAs: ["https://ryzq.dev"],
    serviceType: [
      "Développement Web",
      "Application Mobile",
      "UI/UX Design",
      "SEO Local",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}
