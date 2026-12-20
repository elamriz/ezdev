"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "fr" | "en";

export type ProjectCategory = "web" | "app" | "ai" | "marketplace";

export type ProjectScreenshot = {
    src: string;
    label: string;
    caption: string;
};

export type ProjectItem = {
    slug: string;
    name: string;
    desc: string;
    typeLabel: string;
    scopeLabel: string;
    category: ProjectCategory;
    tags: string[];
    status: "delivered" | "in-progress";
    results?: string;
    demoUrl: string;
    image: string;
    year: string;
    client: string;
    overview: string;
    architecture: string;
    highlights: string[];
    screenshots: ProjectScreenshot[];
};

type Translations = {
    menu: {
        home: string;
        services: string;
        projects: string;
        local: string;
        blog: string;
        card: string;
        contact: string;
    };
    hero: {
        kicker: string;
        titleStart: string;
        titleHighlight: string;
        titleEnd: string;
        description: string;
        ctaPrimary: string;
        ctaSecondary: string;
        trustLine: string;
    };
    proofBar: {
        stat: string;
        label: string;
        detail: string;
    }[];
    services: {
        kicker: string;
        title: string;
        subtitle: string;
        items: {
            title: string;
            desc: string;
            highlights: string[];
            link?: { href: string; label: string };
        }[];
    };
    projects: {
        kicker: string;
        title: string;
        subtitle: string;
        viewDemo: string;
        viewDetails: string;
        inProgress: string;
        delivered: string;
        moreBlog: string;
        modal: {
            screenshotsTab: string;
            liveDemoTab: string;
            openLive: string;
            desktopView: string;
            mobileView: string;
            overviewTitle: string;
            highlightsTitle: string;
            architectureTitle: string;
            clientLabel: string;
            yearLabel: string;
            similarCta: string;
            liveHint: string;
            closeLabel: string;
        };
        items: ProjectItem[];
    };
    studio: {
        kicker: string;
        title: string;
        subtitle: string;
        founderRole: string;
        availability: string;
        intro: string;
        commitments: {
            title: string;
            desc: string;
        }[];
        formatsTitle: string;
        formats: {
            label: string;
            timeline: string;
        }[];
        infoTitle: string;
        locationLabel: string;
        locationValue: string;
        languagesLabel: string;
        languagesValue: string;
        cta: string;
    };
    journal: {
        kicker: string;
        title: string;
        subtitle: string;
        viewAll: string;
    };
    faq: {
        kicker: string;
        title: string;
        subtitle: string;
        items: {
            question: string;
            answer: string;
        }[];
    };
    ctaBanner: {
        kicker: string;
        title: string;
        desc: string;
        whatsapp: string;
        email: string;
        note: string;
    };
    blog: {
        kicker: string;
        title: string;
        subtitle: string;
        backToHome: string;
        backToBlog: string;
        readMore: string;
        articlesCount: string;
        featuredGuides: string;
        otherArticles: string;
        searchResults: string;
        updatedOn: string;
        searchPlaceholder: string;
        allCategories: string;
        noResults: string;
        faqTitle: string;
        relatedTitle: string;
        authorLocation: string;
    };
    businessCard: {
        title: string;
        subtitle: string;
        front: string;
        back: string;
        printBtn: string;
        backHome: string;
    };
    footer: {
        summary: string;
        navTitle: string;
        studioTitle: string;
        contactTitle: string;
        hours: string;
        location: string;
        copyright: string;
        sitemap: string;
        businessCard: string;
    };
    brandInfo: {
        phonetic: string;
        meaning: string;
    };
};

const translations: Record<Language, Translations> = {
    fr: {
        menu: {
            home: "Accueil",
            services: "Expertise",
            projects: "Projets",
            local: "À propos",
            blog: "Journal",
            card: "Carte",
            contact: "Contact",
        },
        hero: {
            kicker: "AGENCE WEB & MOBILE • MANAGE, HAINAUT",
            titleStart: "Nous imaginons, bâtissons et ",
            titleHighlight: "propulsons",
            titleEnd: " vos produits numériques",
            description:
                "Ryzq Digital est une agence digitale indépendante basée à Manage (Hainaut). Nous concevons des sites vitrines, boutiques e-commerce & Shopify, plateformes Next.js et apps mobiles pensés pour convertir partout en Belgique.",
            ctaPrimary: "Démarrer un projet",
            ctaSecondary: "Voir les réalisations",
            trustLine: "Réponse sous 24h · Code 100% propriétaire · Belgique & Remote",
        },
        proofBar: [
            {
                stat: "+180%",
                label: "de trafic organique",
                detail: "Mesuré sur COSTI ELEC grâce au SEO local et Next.js.",
            },
            {
                stat: "2–4 sem.",
                label: "pour lancer votre site",
                detail: "Du premier appel jusqu'à la mise en production clé en main.",
            },
            {
                stat: "100%",
                label: "propriétaire du code",
                detail: "Dépôt Git, domaine et données restent entièrement à vous.",
            },
        ],
        services: {
            kicker: "CE QUE NOUS FAISONS",
            title: "Quatre expertises, un même niveau d'exigence",
            subtitle:
                "De l'identité visuelle jusqu'au déploiement en production, nous accompagnons des fondateurs et PME belges sur toute la chaîne produit.",
            items: [
                {
                    title: "Web, E-commerce & Shopify",
                    desc: "Sites vitrines, boutiques Shopify ou sur mesure (Bancontact, Stripe) et plateformes Next.js pensées pour vendre.",
                    highlights: ["Shopify", "Next.js", "Bancontact"],
                    link: {
                        href: "/creation-site-web-hainaut",
                        label: "Création de site web dans le Hainaut",
                    },
                },
                {
                    title: "Applications Mobiles",
                    desc: "Applications iOS et Android fluides et soignées, de la marketplace grand public aux outils du quotidien.",
                    highlights: ["iOS", "Android", "Temps réel"],
                },
                {
                    title: "Design System & UI/UX",
                    desc: "Interfaces lisibles, hiérarchie éditoriale forte et systèmes de composants cohérents pour marquer les esprits.",
                    highlights: ["Figma", "Prototypage", "Identité"],
                },
                {
                    title: "SEO Local & IA Appliquée",
                    desc: "Visibilité organique en Belgique, automatisations intelligentes et intégration de workflows IA utiles à votre métier.",
                    highlights: ["SEO Belge", "LLM & Agents", "Analytics"],
                },
            ],
        },
        projects: {
            kicker: "RÉALISATIONS",
            title: "Trois réalisations en ligne, cliquables et mesurables",
            subtitle:
                "Cliquez sur un projet pour explorer ses captures d'écran, tester la démo interactive ou consulter les détails de conception et de SEO.",
            viewDemo: "Site en direct",
            viewDetails: "Captures & détails",
            inProgress: "En cours",
            delivered: "En ligne",
            moreBlog: "Lire nos retours d'expérience",
            modal: {
                screenshotsTab: "Captures d'écran",
                liveDemoTab: "Démo interactive",
                openLive: "Ouvrir le site",
                desktopView: "Desktop",
                mobileView: "Mobile",
                overviewTitle: "Objectif & contexte",
                highlightsTitle: "Ce qui a été conçu",
                architectureTitle: "Ingénierie & SEO",
                clientLabel: "Client",
                yearLabel: "Année",
                similarCta: "Un projet similaire ?",
                liveHint: "Aperçu en direct du site déployé. Utilisez le bouton à droite pour l'ouvrir en plein écran.",
                closeLabel: "Fermer",
            },
            items: [
                {
                    slug: "veyro",
                    name: "Veyro",
                    desc: "Marketplace belge de comparaison et réservation de véhicules auprès d'agences locales (Bruxelles, Anvers, Liège).",
                    typeLabel: "Marketplace & SaaS",
                    scopeLabel: "Produit interne",
                    category: "marketplace",
                    tags: ["Next.js", "TypeScript", "FR / NL / EN", "Marketplace"],
                    status: "delivered",
                    results: "Comparateur local BE",
                    demoUrl: "https://veyro-xi.vercel.app/",
                    image: "/projects/veyro-hero.jpg",
                    year: "2026",
                    client: "Ryzq Digital (Produit interne)",
                    overview:
                        "Veyro connecte les conducteurs en Belgique avec des loueurs indépendants locaux. L'objectif était de remplacer les formulaires vieillissants des agences de proximité par une interface claire, rapide et multilingue (FR / NL / EN).",
                    architecture:
                        "Conçue sous Next.js App Router avec filtrage instantané multi-critères (ville, dates, catégorie de véhicule), gestion des favoris, sélecteur de langue natif et cartes véhicules optimisées pour le mobile.",
                    highlights: [
                        "Moteur de recherche par lieu de départ, dates et catégories (Citadines, SUV, Sportives, Électriques, Vans)",
                        "Fiches véhicules détaillées avec tarif journalier transparent, boîte, carburant et agence locale",
                        "Interface trilingue FR / NL / EN adaptée au marché belge",
                        "Espaces dédiés Explorer, Agences locales, Mes réservations et Devenir partenaire",
                    ],
                    screenshots: [
                        {
                            src: "/projects/veyro-hero.jpg",
                            label: "Accueil & Recherche",
                            caption: "Hero éditorial avec barre de recherche par ville et dates + premiers véhicules locaux.",
                        },
                        {
                            src: "/projects/veyro-catalog.jpg",
                            label: "Catalogue & Filtres",
                            caption: "Grille de véhicules filtrable avec agences belges, tarifs journaliers et favoris.",
                        },
                    ],
                },
                {
                    slug: "cti-elec",
                    name: "CTI ELEC",
                    desc: "Site haute conversion et stratégie SEO locale complète pour un électricien agréé à Bruxelles (dépannage 24/7, RGIE, bornes EV).",
                    typeLabel: "Site Web & SEO",
                    scopeLabel: "Client",
                    category: "web",
                    tags: ["Next.js", "SEO Local", "JSON-LD", "Conversion"],
                    status: "delivered",
                    results: "SEO Bruxelles",
                    demoUrl: "https://www.cti-elec.be/",
                    image: "/projects/cti-hero.jpg",
                    year: "2026",
                    client: "CTI ELEC — Bruxelles",
                    overview:
                        "CTI ELEC avait besoin d'une présence digitale capable de rassurer instantanément un particulier ou un professionnel en urgence électrique tout en positionnant l'entreprise sur les recherches locales bruxelloises.",
                    architecture:
                        "Architecture Next.js ultra-rapide orientée SEO local : maillage géographique sur les 19 communes de Bruxelles, Brabant Wallon et périphérie, données structurées LocalBusiness, module de pré-qualification dès le Hero et suivi Search Console.",
                    highlights: [
                        "Widget de devis express interactif dès le premier écran (Maison, Appartement, Autre)",
                        "Carrousel de réalisations récentes (Tableau KNX, Galerie d'Art au Sablon, Cabinet médical)",
                        "Cartes services interactives couvrant Urgence 24/7 (< 30 min), Conformité RGIE et bornes EV",
                        "SEO local complet : ciblage des 19 communes bruxelloises, FAQ structurée et contact WhatsApp direct",
                    ],
                    screenshots: [
                        {
                            src: "/projects/cti-hero.jpg",
                            label: "Hero & Devis Express",
                            caption: "Premier écran avec pré-qualification du bien, preuves sociales et accès WhatsApp immédiat.",
                        },
                        {
                            src: "/projects/cti-services.jpg",
                            label: "Réalisations & Services",
                            caption: "Galerie de chantiers bruxellois et grille de services interactifs (Urgence 24/7, RGIE, KNX).",
                        },
                    ],
                },
                {
                    slug: "costi-elec",
                    name: "COSTI ELEC",
                    desc: "Site vitrine optimisé SEO local et tunnel de devis express 7j/7 pour un électricien belge, ayant généré +180% de trafic organique.",
                    typeLabel: "Site Web & SEO",
                    scopeLabel: "Client",
                    category: "web",
                    tags: ["Next.js", "SEO Local", "Conversion", "Core Web Vitals"],
                    status: "delivered",
                    results: "+180% trafic organique",
                    demoUrl: "https://costi.vercel.app/",
                    image: "/projects/costi-hero.jpg",
                    year: "2025",
                    client: "COSTI ELEC — Belgique",
                    overview:
                        "Refonte complète de la présence en ligne pour transformer les recherches locales (« électricien Bruxelles », « mise en conformité RGIE », « borne de recharge ») en demandes de devis qualifiées via WhatsApp et formulaire.",
                    architecture:
                        "Pages services optimisées par intention de recherche, temps de chargement instantané, preuves sociales chiffrées (500+ projets, 4.9/5) et intégration d'un parcours de devis express en 3 clics.",
                    highlights: [
                        "Croissance de +180% du trafic organique grâce au SEO technique et local",
                        "Tunnel « Devis express » interactif intégré directement dans le Hero",
                        "Bandeau de travaux récents géolocalisés (Uccle, Dilbeek, Ixelles, Waterloo, Woluwe, Zaventem)",
                        "Grille Bento des services clés : Conformité RGIE, Bornes EV, Tableaux électriques et Sécurité",
                    ],
                    screenshots: [
                        {
                            src: "/projects/costi-hero.jpg",
                            label: "Hero & Parcours Devis",
                            caption: "Mise en avant de la réactivité 7j/7, avis 4.9/5 et sélecteur de devis express.",
                        },
                        {
                            src: "/projects/costi-services.jpg",
                            label: "Zones & Bento Services",
                            caption: "Travaux géolocalisés en Belgique et présentation structurée des services RGIE & bornes EV.",
                        },
                    ],
                },
            ],
        },
        studio: {
            kicker: "À PROPOS",
            title: "Un interlocuteur unique, du premier échange à la mise en ligne",
            subtitle:
                "Pas de commerciaux ni de sous-traitance opaque. Vous travaillez directement avec le fondateur sur un produit pensé pour durer.",
            founderRole: "Fondateur & Product Engineer",
            availability: "Disponible",
            intro:
                "Basé à Manage dans le Hainaut, j'accompagne des fondateurs, indépendants et PME dans la création d'outils web et mobiles rapides, lisibles et rentables.",
            commitments: [
                {
                    title: "Accès direct & réactivité",
                    desc: "Échanges directs sur WhatsApp ou visio et liens de pré-production accessibles à chaque étape.",
                },
                {
                    title: "100% propriétaire de votre code",
                    desc: "Dépôt Git, nom de domaine, hébergement : rien n'est verrouillé chez nous.",
                },
                {
                    title: "Soigné jusque dans les détails",
                    desc: "Vitesse d'affichage, SEO technique propre et design adapté au mobile dès le premier jour.",
                },
            ],
            formatsTitle: "Formats, tarifs (HTVA) & délais",
            formats: [
                { label: "Site vitrine & SEO", timeline: "dès 500 € HTVA · 2–4 sem." },
                { label: "E-commerce & Shopify", timeline: "dès 1 000 € HTVA · 3–6 sem." },
                { label: "Plateforme Web / SaaS", timeline: "dès 1 000 € HTVA · 4–10 sem." },
                { label: "App Mobile iOS & Android", timeline: "dès 1 000 € HTVA · 6–12 sem." },
            ],
            infoTitle: "En pratique",
            locationLabel: "Localisation",
            locationValue: "Manage (Hainaut) · Belgique & Remote",
            languagesLabel: "Langues",
            languagesValue: "Français · Anglais",
            cta: "Parler de votre projet",
        },
        journal: {
            kicker: "JOURNAL TECHNIQUE",
            title: "Réflexions sur le produit, le code et le SEO",
            subtitle: "Nos derniers articles sur l'architecture Next.js, l'IA appliquée et le design system.",
            viewAll: "Tous les articles",
        },
        faq: {
            kicker: "QUESTIONS FRÉQUENTES",
            title: "Tout ce qu'il faut savoir avant de démarrer",
            subtitle: "Des réponses directes sur nos délais, notre fonctionnement et l'accompagnement post-lancement.",
            items: [
                {
                    question: "Quels types de projets réalisez-vous ?",
                    answer: "Nous concevons des sites vitrines orientés conversion, des boutiques e-commerce (Shopify ou sur mesure avec Bancontact), des applications web SaaS (Next.js) ainsi que des applications mobiles iOS et Android.",
                },
                {
                    question: "Quels sont vos tarifs ?",
                    answer: "Les sites vitrines démarrent à partir de 500 € HTVA, et les projets plus complexes (e-commerce / Shopify, SaaS, applications web ou mobiles) à partir de 1 000 € HTVA selon le périmètre. Chaque devis est transparent et détaillé avant le démarrage.",
                },
                {
                    question: "Quels sont vos délais moyens ?",
                    answer: "Un site vitrine ou une landing page soignée prend généralement 2 à 4 semaines. Une application web ou mobile complète demande entre 6 semaines et 3 mois selon le périmètre.",
                },
                {
                    question: "Travaillez-vous uniquement avec de grandes entreprises ?",
                    answer: "Non. Nous accompagnons aussi bien des indépendants et PME belges (comme des artisans ou cabinets locaux) que des porteurs de projets SaaS et startups en phase de lancement.",
                },
                {
                    question: "Comment se déroule la collaboration au quotidien ?",
                    answer: "Tout commence par un appel de cadrage gratuit, suivi d'une proposition claire. Pendant la réalisation, vous suivez chaque avancée sur un lien de pré-production et échangez directement sur WhatsApp ou par visio.",
                },
                {
                    question: "Proposez-vous une maintenance après livraison ?",
                    answer: "Oui. Nous proposons des forfaits d'accompagnement pour gérer les mises à jour techniques, la sécurité, les évolutions fonctionnelles et l'optimisation SEO continue.",
                },
            ],
        },
        ctaBanner: {
            kicker: "PARLONS DE VOTRE PROJET",
            title: "Une idée à concrétiser ou un produit à faire grandir ?",
            desc: "Échangeons autour d'un café dans le Hainaut ou en visio. Réponse garantie sous 24 heures ouvrées.",
            whatsapp: "Discuter sur WhatsApp",
            email: "Envoyer un email",
            note: "Réponse sous 24h • Manage, Hainaut (Belgique)",
        },
        blog: {
            kicker: "JOURNAL",
            title: "Notes d'ingénierie, SEO et croissance",
            subtitle: "Guides pratiques, architecture Next.js, coûts transparents et stratégies digitales pour les entreprises du Hainaut et de Belgique.",
            backToHome: "Retour à l'accueil",
            backToBlog: "Retour au journal",
            readMore: "Lire l'article",
            articlesCount: "articles publiés",
            featuredGuides: "Guides à la une",
            otherArticles: "Autres articles",
            searchResults: "Articles correspondants",
            updatedOn: "Mis à jour le",
            searchPlaceholder: "Rechercher un sujet (SEO, Next.js, tarif, Hainaut, IA...)",
            allCategories: "Tous",
            noResults: "Aucun article ne correspond à votre recherche.",
            faqTitle: "Questions fréquentes sur ce sujet",
            relatedTitle: "À lire également",
            authorLocation: "Par Zakariyae El Amri · Manage (Hainaut)",
        },
        businessCard: {
            title: "Carte de visite",
            subtitle: "Recto • Verso — Prête pour l'impression",
            front: "Recto",
            back: "Verso",
            printBtn: "Imprimer / Enregistrer en PDF",
            backHome: "Retour à l'accueil",
        },
        footer: {
            summary:
                "Agence web, mobile et produit indépendante basée à Manage (Hainaut). Du prototype au référencement.",
            navTitle: "Navigation",
            studioTitle: "Agence",
            contactTitle: "Contact",
            hours: "Lun – Ven, 09:00 – 18:00",
            location: "Manage (Hainaut), Belgique",
            copyright: "© 2024–2026 Ryzq Digital. Tous droits réservés.",
            sitemap: "Plan du site",
            businessCard: "Carte de visite",
        },
        brandInfo: {
            phonetic: "/rizq/",
            meaning:
                "Rizq (رِزْق) désigne la provision, la subsistance et tout ce qui est accordé de bénéfique. Cela incarne la valeur durable et l'abondance que nous voulons apporter à chaque projet.",
        },
    },
    en: {
        menu: {
            home: "Home",
            services: "Expertise",
            projects: "Work",
            local: "About",
            blog: "Journal",
            card: "Card",
            contact: "Contact",
        },
        hero: {
            kicker: "WEB & MOBILE AGENCY • MANAGE, HAINAUT",
            titleStart: "We design, engineer and ",
            titleHighlight: "scale",
            titleEnd: " memorable digital products",
            description:
                "Ryzq Digital is an independent digital agency based in Manage (Hainaut, Belgium). We craft showcase sites, Shopify & custom e-commerce stores, Next.js platforms, and mobile apps across Belgium.",
            ctaPrimary: "Start a project",
            ctaSecondary: "Explore our work",
            trustLine: "Reply within 24h · 100% code ownership · Belgium & Remote",
        },
        proofBar: [
            {
                stat: "+180%",
                label: "organic search traffic",
                detail: "Achieved on COSTI ELEC through Next.js & local SEO.",
            },
            {
                stat: "2–4 wks",
                label: "to launch your site",
                detail: "From discovery call to live production deployment.",
            },
            {
                stat: "100%",
                label: "code ownership",
                detail: "Git repository, domain, and data remain fully yours.",
            },
        ],
        services: {
            kicker: "WHAT WE DO",
            title: "Four disciplines, one standard of craft",
            subtitle:
                "From brand interface design to production deployment, we partner with Belgian founders and SMEs across the full product lifecycle.",
            items: [
                {
                    title: "Web, E-commerce & Shopify",
                    desc: "High-converting marketing sites, Shopify or custom stores (Bancontact, Stripe), and fast Next.js web applications.",
                    highlights: ["Shopify", "Next.js", "Bancontact"],
                    link: {
                        href: "/creation-site-web-hainaut",
                        label: "Website design in Hainaut (in French)",
                    },
                },
                {
                    title: "Mobile Applications",
                    desc: "Smooth, thoughtful iOS and Android apps built for consumer marketplaces and daily utility.",
                    highlights: ["iOS", "Android", "Real-time"],
                },
                {
                    title: "Design Systems & UI/UX",
                    desc: "Clean editorial hierarchy, interactive prototypes, and reusable design systems that feel effortless.",
                    highlights: ["Figma", "Prototyping", "Identity"],
                },
                {
                    title: "Local SEO & Applied AI",
                    desc: "Organic search visibility in Belgium paired with practical AI workflows tailored to your business.",
                    highlights: ["Belgian SEO", "LLM & Agents", "Analytics"],
                },
            ],
        },
        projects: {
            kicker: "SELECTED WORK",
            title: "Three live products, ready to explore",
            subtitle:
                "Click any project to inspect screenshots, try the interactive live preview, or read through the build and SEO details.",
            viewDemo: "Live site",
            viewDetails: "Screenshots & details",
            inProgress: "In Progress",
            delivered: "Live",
            moreBlog: "Read our engineering notes",
            modal: {
                screenshotsTab: "Screenshots",
                liveDemoTab: "Interactive demo",
                openLive: "Open live site",
                desktopView: "Desktop",
                mobileView: "Mobile",
                overviewTitle: "Goal & context",
                highlightsTitle: "What we built",
                architectureTitle: "Engineering & SEO",
                clientLabel: "Client",
                yearLabel: "Year",
                similarCta: "Need something similar?",
                liveHint: "Live interactive preview of the deployed site. Open in a new tab for full-screen navigation.",
                closeLabel: "Close",
            },
            items: [
                {
                    slug: "veyro",
                    name: "Veyro",
                    desc: "Belgian car rental marketplace comparing local independent agencies across Brussels, Antwerp, and Liège.",
                    typeLabel: "Marketplace & SaaS",
                    scopeLabel: "In-house",
                    category: "marketplace",
                    tags: ["Next.js", "TypeScript", "FR / NL / EN", "Marketplace"],
                    status: "delivered",
                    results: "Belgian Rental Hub",
                    demoUrl: "https://veyro-xi.vercel.app/",
                    image: "/projects/veyro-hero.jpg",
                    year: "2026",
                    client: "Ryzq Digital (In-house product)",
                    overview:
                        "Veyro connects drivers across Belgium with trusted local car rental agencies through a clean, fast, trilingual (FR / NL / EN) comparison interface.",
                    architecture:
                        "Built on Next.js App Router with instant multi-criteria filtering (city, dates, vehicle class), saved favorites, and responsive mobile-first booking cards.",
                    highlights: [
                        "Search bar by departure city, rental dates, and vehicle categories (Compact, SUV, Sport, EV, Vans)",
                        "Clear vehicle cards showing daily EUR pricing, transmission, fuel type, seats, and local agency",
                        "Full FR / NL / EN language switcher tailored to the Belgian market",
                        "Dedicated flows for Explore, Partner Agencies, My Bookings, and Become a Partner",
                    ],
                    screenshots: [
                        {
                            src: "/projects/veyro-hero.jpg",
                            label: "Home & Search",
                            caption: "Editorial hero with city/date search bar and top local vehicle listings.",
                        },
                        {
                            src: "/projects/veyro-catalog.jpg",
                            label: "Catalog & Filters",
                            caption: "Filterable Belgian vehicle grid with agency details, daily rates, and favorites.",
                        },
                    ],
                },
                {
                    slug: "cti-elec",
                    name: "CTI ELEC",
                    desc: "High-converting website and full local SEO architecture for an accredited Brussels electrical contractor (24/7 emergency, RGIE, EV chargers).",
                    typeLabel: "Web & SEO",
                    scopeLabel: "Client",
                    category: "web",
                    tags: ["Next.js", "Local SEO", "JSON-LD", "Conversion"],
                    status: "delivered",
                    results: "Brussels SEO",
                    demoUrl: "https://www.cti-elec.be/",
                    image: "/projects/cti-hero.jpg",
                    year: "2026",
                    client: "CTI ELEC — Brussels",
                    overview:
                        "CTI ELEC needed a digital presence built to reassure homeowners and businesses facing urgent electrical needs while ranking across local Brussels searches.",
                    architecture:
                        "High-speed Next.js build structured for Belgian local SEO: coverage across all 19 Brussels municipalities and Walloon Brabant, LocalBusiness schema, interactive hero intake, and Search Console optimization.",
                    highlights: [
                        "Interactive hero quote starter (House, Apartment, Other) with instant WhatsApp routing",
                        "Horizontal showcase of completed installations (KNX panels, Art Gallery, Medical Practice)",
                        "Interactive service cards for 24/7 Emergency (< 30 min), RGIE compliance, and EV chargers",
                        "Targeted local SEO across 19 Brussels districts, structured FAQ, and trust metrics",
                    ],
                    screenshots: [
                        {
                            src: "/projects/cti-hero.jpg",
                            label: "Hero & Quick Quote",
                            caption: "Above-the-fold property selector, trust indicators, and instant WhatsApp quote flow.",
                        },
                        {
                            src: "/projects/cti-services.jpg",
                            label: "Work & Services",
                            caption: "Project showcase strip and interactive service cards (24/7 Emergency, RGIE, KNX).",
                        },
                    ],
                },
                {
                    slug: "costi-elec",
                    name: "COSTI ELEC",
                    desc: "Local-SEO showcase website and 7/7 express quote funnel for a Belgian electrician, achieving +180% organic traffic growth.",
                    typeLabel: "Web & SEO",
                    scopeLabel: "Client",
                    category: "web",
                    tags: ["Next.js", "Local SEO", "Conversion", "Core Web Vitals"],
                    status: "delivered",
                    results: "+180% organic traffic",
                    demoUrl: "https://costi.vercel.app/",
                    image: "/projects/costi-hero.jpg",
                    year: "2025",
                    client: "COSTI ELEC — Belgium",
                    overview:
                        "Complete digital overhaul designed to convert local Belgian searches (RGIE inspection, EV charger installation, emergency electrical repair) into qualified WhatsApp and form leads.",
                    architecture:
                        "Intent-driven service pages, instant mobile page loads, prominent social proof (500+ projects, 4.9/5 rating), and a 3-step express quote selector in the hero.",
                    highlights: [
                        "+180% organic search traffic growth powered by technical and local SEO",
                        "Interactive Express Quote widget right in the hero section",
                        "Geolocated recent projects strip (Uccle, Dilbeek, Ixelles, Waterloo, Woluwe, Zaventem)",
                        "Clean service bento grid covering RGIE compliance, EV chargers, panels, and security",
                    ],
                    screenshots: [
                        {
                            src: "/projects/costi-hero.jpg",
                            label: "Hero & Express Quote",
                            caption: "High-trust hero featuring 7/7 availability, 4.9/5 reviews, and express quote funnel.",
                        },
                        {
                            src: "/projects/costi-services.jpg",
                            label: "Areas & Service Bento",
                            caption: "Geolocated Belgian installations and structured RGIE / EV service overview.",
                        },
                    ],
                },
            ],
        },
        studio: {
            kicker: "ABOUT",
            title: "One direct partner, from first call to launch",
            subtitle:
                "No account managers or hidden outsourcing. You work directly with the founder on a product built to last.",
            founderRole: "Founder & Product Engineer",
            availability: "Available",
            intro:
                "Based in Manage (Hainaut), I help founders, independents, and SMEs launch fast, clear, and high-converting web and mobile products.",
            commitments: [
                {
                    title: "Direct access & fast replies",
                    desc: "Talk directly via WhatsApp or video call, with live staging links at every milestone.",
                },
                {
                    title: "100% ownership of your code",
                    desc: "Git repository, domain, and hosting remain yours — zero vendor lock-in.",
                },
                {
                    title: "Crafted down to the details",
                    desc: "Fast page loads, clean technical SEO, and mobile-first polish built in from day one.",
                },
            ],
            formatsTitle: "Formats, pricing (excl. VAT) & timelines",
            formats: [
                { label: "Marketing site & SEO", timeline: "from €500 · 2–4 wks" },
                { label: "E-commerce & Shopify", timeline: "from €1,000 · 3–6 wks" },
                { label: "Web Platform / SaaS", timeline: "from €1,000 · 4–10 wks" },
                { label: "iOS & Android Mobile App", timeline: "from €1,000 · 6–12 wks" },
            ],
            infoTitle: "Practical details",
            locationLabel: "Location",
            locationValue: "Manage (Hainaut) · Belgium & Remote",
            languagesLabel: "Languages",
            languagesValue: "French · English",
            cta: "Discuss your project",
        },
        journal: {
            kicker: "JOURNAL",
            title: "Notes on product, engineering & SEO",
            subtitle: "Latest articles on Next.js architecture, applied AI, and modern design systems.",
            viewAll: "All articles",
        },
        faq: {
            kicker: "FAQ",
            title: "Clear answers before we kick off",
            subtitle: "Everything you need to know about timelines, collaboration, and ongoing support.",
            items: [
                {
                    question: "What types of projects do you build?",
                    answer: "We design conversion-focused websites, Shopify and custom e-commerce stores (with Bancontact & Stripe), SaaS web applications (Next.js), and iOS & Android mobile apps.",
                },
                {
                    question: "What are your rates?",
                    answer: "Standard marketing websites start at €500 excl. VAT, while more complex projects (e-commerce / Shopify, SaaS, web or mobile apps) start at €1,000 excl. VAT depending on scope. Every quote is fixed and transparent before kickoff.",
                },
                {
                    question: "What are your typical timelines?",
                    answer: "A showcase website usually ships in 2 to 4 weeks, while a full web or mobile product takes 6 weeks to 3 months depending on scope.",
                },
                {
                    question: "Do you only work with large companies?",
                    answer: "Not at all. We work with local Belgian SMEs and independent professionals just as often as startups and SaaS founders.",
                },
                {
                    question: "How does day-to-day collaboration work?",
                    answer: "We start with a free discovery call and a clear scope. During the build, you test progress continuously on a staging link and communicate directly via WhatsApp or video.",
                },
                {
                    question: "Do you provide maintenance after launch?",
                    answer: "Yes, we offer flexible retainer plans covering security updates, hosting monitoring, feature iterations, and ongoing SEO improvements.",
                },
            ],
        },
        ctaBanner: {
            kicker: "LET'S BUILD TOGETHER",
            title: "Have a project in mind or a product to level up?",
            desc: "Let's grab a coffee in Hainaut or jump on a quick call. Guaranteed reply within 24 business hours.",
            whatsapp: "Chat on WhatsApp",
            email: "Send an email",
            note: "Reply within 24h • Manage, Hainaut (Belgium)",
        },
        blog: {
            kicker: "JOURNAL",
            title: "Notes on engineering, SEO & growth",
            subtitle: "Practical guides, Next.js architecture, transparent pricing, and digital strategies for businesses in Hainaut and Belgium.",
            backToHome: "Back to home",
            backToBlog: "Back to journal",
            readMore: "Read article",
            articlesCount: "published articles",
            featuredGuides: "Featured guides",
            otherArticles: "More articles",
            searchResults: "Matching articles",
            updatedOn: "Updated on",
            searchPlaceholder: "Search topics (SEO, Next.js, pricing, Hainaut, AI...)",
            allCategories: "All",
            noResults: "No articles match your search.",
            faqTitle: "Frequently asked questions",
            relatedTitle: "Related articles",
            authorLocation: "By Zakariyae El Amri · Manage (Hainaut)",
        },
        businessCard: {
            title: "Business Card",
            subtitle: "Front • Back — Print Ready",
            front: "Front",
            back: "Back",
            printBtn: "Print / Save as PDF",
            backHome: "Back to home",
        },
        footer: {
            summary:
                "Independent web, mobile & product agency based in Manage (Hainaut). From discovery sprint to search growth.",
            navTitle: "Navigation",
            studioTitle: "Agency",
            contactTitle: "Contact",
            hours: "Mon – Fri, 09:00 – 18:00",
            location: "Manage (Hainaut), Belgium",
            copyright: "© 2024–2026 Ryzq Digital. All rights reserved.",
            sitemap: "Sitemap",
            businessCard: "Business Card",
        },
        brandInfo: {
            phonetic: "/rizq/",
            meaning:
                "Rizq (رِزْق) refers to provision, sustenance, and all beneficial blessings granted. It represents the lasting value and abundance we aim to bring to every project.",
        },
    },
};

type LanguageContextType = {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: Translations;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguageState] = useState<Language>("fr");

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        try {
            window.localStorage.setItem("ryzq-lang", lang);
        } catch {
            // ignore storage errors
        }
    };

    useEffect(() => {
        const timer = window.setTimeout(() => {
            try {
                const saved = window.localStorage.getItem("ryzq-lang");
                if (saved === "fr" || saved === "en") {
                    setLanguageState(saved);
                    return;
                }
            } catch {
                // ignore storage errors
            }
            const browserLang = navigator.language.split("-")[0];
            if (browserLang === "en") {
                setLanguageState("en");
            }
        }, 0);
        return () => window.clearTimeout(timer);
    }, []);

    const value = {
        language,
        setLanguage,
        t: translations[language],
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
