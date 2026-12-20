import { SITE_ORIGIN, SITE_URL } from "@/lib/site-url.mjs";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import Script from "next/script";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: "Ryzq Digital | Agence Web, Mobile & Produit — Manage, Hainaut",
  description:
    "Agence digitale basée à Manage (Hainaut, Belgique) spécialisée en développement web Next.js, applications mobiles iOS/Android, design UI/UX et SEO local. Réponse sous 24h.",
  keywords: [
    "agence web Hainaut",
    "création site web Manage",
    "création e-commerce Shopify Belgique",
    "développeur web La Louvière",
    "agence digitale Wallonie",
    "développement web Belgique",
    "application mobile Hainaut",
    "Next.js Belgique",
    "SEO Hainaut",
    "agence web Mons",
    "agence web Charleroi",
    "développeur fullstack Belgique",
    "UI/UX design Belgique",
  ],
  authors: [{ name: "Zakariyae El Amri", url: SITE_URL }],
  openGraph: {
    title: "Ryzq Digital | Agence Web & Mobile — Manage, Hainaut",
    description:
      "Nous imaginons, bâtissons et propulsons vos produits numériques depuis Manage (Hainaut). Développement web, apps mobiles, UI/UX et SEO partout en Belgique.",
    url: SITE_URL,
    siteName: "Ryzq Digital",
    locale: "fr_BE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ryzq Digital | Agence Web & Mobile — Hainaut, Belgique",
    description:
      "Agence digitale basée à Manage (Hainaut) : plateformes web Next.js, applications mobiles et SEO.",
  },
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-CNBXGY54EF"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-CNBXGY54EF');
          `}
        </Script>
      </head>
      <body
        suppressHydrationWarning
        className={`${plusJakartaSans.variable} ${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col bg-background text-foreground transition-colors duration-300`}
      >
        <Providers>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
