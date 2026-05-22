import BusinessCardClient from "./business-card-client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Carte de Visite Digitale | Zakariyae El Amri | RYZQ Digital",
  description: "Carte de visite digitale interactive et prête à imprimer de Zakariyae El Amri, Fondateur de RYZQ Digital. Agence Web & Mobile en Belgique.",
  alternates: {
    canonical: "https://ryzq.digital/business-card",
  },
  openGraph: {
    title: "Carte de Visite Digitale | Zakariyae El Amri | RYZQ Digital",
    description: "Carte de visite digitale interactive et prête à imprimer de Zakariyae El Amri, Fondateur de RYZQ Digital. Agence Web & Mobile en Belgique.",
    url: "https://ryzq.digital/business-card",
    siteName: "RYZQ Digital",
    images: [
      {
        url: "https://ryzq.digital/logo.png",
        width: 1200,
        height: 630,
        alt: "RYZQ Digital Business Card",
      },
    ],
    locale: "fr_BE",
    type: "website",
  },
};

export default function Page() {
  return <BusinessCardClient />;
}
