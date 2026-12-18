"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "fr" | "en";

export type ProjectCategory = "web" | "app" | "ai" | "marketplace";

export type ProjectItem = {
    name: string;
    desc: string;
    typeLabel: string;
    scopeLabel: string;
    category: ProjectCategory;
    tags: string[];
    status: "delivered" | "in-progress";
    results?: string;
    demoUrl?: string;
    image: string;
};

type ProcessSlide = {
    kicker: string;
    title: string;
    desc: string;
    cta: string;
    tabLabel: string;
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
        capabilities: string[];
    };
    trust: {
        projects: string;
        response: string;
        location: string;
    };
    method: {
        slides: ProcessSlide[];
    };
    services: {
        kicker: string;
        title: string;
        subtitle: string;
        items: {
            title: string;
            desc: string;
            highlights: string[];
        }[];
    };
    projects: {
        kicker: string;
        title: string;
        subtitle: string;
        viewDemo: string;
        inProgress: string;
        delivered: string;
        moreBlog: string;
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
            local: "Studio",
            blog: "Journal",
            card: "Carte",
            contact: "Contact",
        },
        hero: {
            kicker: "STUDIO DIGITAL & PRODUIT • HAINAUT",
            titleStart: "Nous imaginons, bâtissons et ",
            titleHighlight: "propulsons",
            titleEnd: " vos produits numériques",
            description:
                "Ryzq Digital est un studio indépendant basé à Manage (Hainaut). Nous concevons des applications web Next.js, des apps mobiles iOS & Android et des interfaces pensées pour convertir partout en Belgique.",
            ctaPrimary: "Démarrer un projet",
            ctaSecondary: "Voir les réalisations",
            capabilities: [
                "Next.js & React",
                "Apps iOS & Android",
                "SaaS sur mesure",
                "UI/UX Design",
                "IA Générative",
                "E-commerce",
                "SEO Technique",
                "Branding",
            ],
        },
        trust: {
            projects: "5+ produits lancés",
            response: "Réponse sous 24h",
            location: "Basé à Manage (Hainaut)",
        },
        method: {
            slides: [
                {
                    kicker: "01 · Comment on démarre",
                    title: "Un cadrage rapide. Une feuille de route nette.",
                    desc: "Avant d'écrire la moindre ligne de code, nous clarifions vos objectifs, vos utilisateurs et l'architecture technique. En quelques jours, vous avez un périmètre précis, un prototype interactif et un budget transparent.",
                    cta: "Planifier un appel",
                    tabLabel: "Cadrage",
                },
                {
                    kicker: "02 · Comment on construit",
                    title: "Des itérations courtes, visibles chaque semaine.",
                    desc: "Nous développons avec des stacks éprouvées (Next.js, TypeScript, React Native) et vous donnez votre retour en continu sur un environnement de pré-production dédié. Zéro effet tunnel.",
                    cta: "Voir nos projets",
                    tabLabel: "Production",
                },
                {
                    kicker: "03 · Comment ça performe",
                    title: "Pensé pour la vitesse, le SEO et l'adoption réelle.",
                    desc: "Un beau produit ne suffit pas s'il reste invisible. Chaque livraison intègre l'optimisation Core Web Vitals, le balisage SEO structuré et les fondations analytiques pour mesurer votre croissance.",
                    cta: "Discuter croissance",
                    tabLabel: "Croissance",
                },
            ],
        },
        services: {
            kicker: "CE QUE NOUS FAISONS",
            title: "Quatre expertises, un même niveau d'exigence",
            subtitle:
                "De l'identité visuelle jusqu'au déploiement en production, nous accompagnons des fondateurs et PME belges sur toute la chaîne produit.",
            items: [
                {
                    title: "Plateformes Web & SaaS",
                    desc: "Sites vitrines à forte conversion, plateformes métier et applications Next.js rapides, accessibles et faciles à faire évoluer.",
                    highlights: ["Next.js", "TypeScript", "API & Cloud"],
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
            title: "Des produits conçus pour générer un impact concret",
            subtitle:
                "Une sélection de plateformes livrées pour nos clients et de produits développés au sein du studio.",
            viewDemo: "Voir la démo",
            inProgress: "En cours",
            delivered: "Livré",
            moreBlog: "Lire nos retours d'expérience",
            items: [
                {
                    name: "COSTI ELEC",
                    desc: "Site vitrine optimisé pour la conversion et le référencement local d'un électricien professionnel en Belgique.",
                    typeLabel: "Site Web & SEO",
                    scopeLabel: "Client",
                    category: "web",
                    tags: ["Next.js", "SEO Local", "Conversion"],
                    status: "delivered",
                    results: "+180% trafic organique",
                    demoUrl: "https://costi.vercel.app",
                    image: "/projects/costi-real.png",
                },
                {
                    name: "Carivo",
                    desc: "Marketplace automobile européenne intégrant une recherche sémantique assistée par IA pour trouver le véhicule idéal.",
                    typeLabel: "Plateforme IA",
                    scopeLabel: "Produit Studio",
                    category: "ai",
                    tags: ["Marketplace", "Recherche IA", "Web App"],
                    status: "in-progress",
                    image: "/projects/carivo.png",
                },
                {
                    name: "Mon Mariage Oriental",
                    desc: "Application et marketplace dédiée aux futurs mariés et prestataires : robes, salles et organisation centralisée.",
                    typeLabel: "App Mobile",
                    scopeLabel: "Produit Studio",
                    category: "marketplace",
                    tags: ["iOS & Android", "Marketplace", "Événementiel"],
                    status: "in-progress",
                    image: "/projects/mmo.png",
                },
                {
                    name: "Loveline",
                    desc: "Application de couple axée sur l'intimité : frise chronologique de souvenirs, journal partagé et suivi d'objectifs.",
                    typeLabel: "App Mobile",
                    scopeLabel: "Produit Studio",
                    category: "app",
                    tags: ["Mobile", "Lifestyle", "UX"],
                    status: "in-progress",
                    image: "/projects/loveline.png",
                },
                {
                    name: "RentHub",
                    desc: "Outil tout-en-un pour loueurs automobiles indépendants : messagerie client, états des lieux photo et planning.",
                    typeLabel: "SaaS & Mobile",
                    scopeLabel: "Produit Studio",
                    category: "marketplace",
                    tags: ["SaaS", "Mobilité", "Workflow"],
                    status: "in-progress",
                    image: "/projects/renthub.png",
                },
                {
                    name: "Familink",
                    desc: "Espace privé familial réunissant listes de courses, répartition des tâches, messagerie et organisation de voyages.",
                    typeLabel: "App Mobile",
                    scopeLabel: "Produit Studio",
                    category: "app",
                    tags: ["Famille", "Temps réel", "Design"],
                    status: "in-progress",
                    image: "/projects/familink.png",
                },
            ],
        },
        studio: {
            kicker: "LE STUDIO",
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
            formatsTitle: "Formats & délais indicatifs",
            formats: [
                { label: "Site vitrine & SEO", timeline: "2 – 4 sem." },
                { label: "Plateforme Web / SaaS", timeline: "4 – 10 sem." },
                { label: "App Mobile iOS & Android", timeline: "6 – 12 sem." },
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
                    answer: "Nous concevons des sites vitrines orientés conversion, des plateformes e-commerce, des applications web SaaS sur mesure (Next.js) ainsi que des applications mobiles iOS et Android.",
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
                "Studio indépendant de conception web, mobile et produit basé à Manage (Hainaut). Du prototype au référencement.",
            navTitle: "Navigation",
            studioTitle: "Studio",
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
            local: "Studio",
            blog: "Journal",
            card: "Card",
            contact: "Contact",
        },
        hero: {
            kicker: "DIGITAL & PRODUCT STUDIO • HAINAUT",
            titleStart: "We design, engineer and ",
            titleHighlight: "scale",
            titleEnd: " memorable digital products",
            description:
                "Ryzq Digital is an independent studio based in Manage (Hainaut, Belgium). We craft Next.js web platforms, iOS & Android mobile apps, and conversion-focused interfaces across Belgium.",
            ctaPrimary: "Start a project",
            ctaSecondary: "Explore our work",
            capabilities: [
                "Next.js & React",
                "iOS & Android Apps",
                "Custom SaaS",
                "UI/UX Design",
                "Generative AI",
                "E-commerce",
                "Technical SEO",
                "Brand Systems",
            ],
        },
        trust: {
            projects: "5+ products shipped",
            response: "Reply within 24h",
            location: "Based in Manage (Hainaut)",
        },
        method: {
            slides: [
                {
                    kicker: "01 · How we start",
                    title: "A focused discovery. A crystal-clear roadmap.",
                    desc: "Before writing a single line of code, we align on your business goals, user flows, and technical stack. Within days, you get a defined scope, an interactive prototype, and transparent pricing.",
                    cta: "Book a discovery call",
                    tabLabel: "Discovery",
                },
                {
                    kicker: "02 · How we build",
                    title: "Short iterations, visible every week.",
                    desc: "We build with battle-tested technology (Next.js, TypeScript, React Native) and share live staging previews throughout development so you always stay in control.",
                    cta: "View case studies",
                    tabLabel: "Engineering",
                },
                {
                    kicker: "03 · How it grows",
                    title: "Engineered for speed, SEO and real adoption.",
                    desc: "Great design needs visibility. Every launch ships with Core Web Vitals optimization, structured SEO metadata, and clean analytics foundations to measure growth.",
                    cta: "Talk growth",
                    tabLabel: "Growth",
                },
            ],
        },
        services: {
            kicker: "WHAT WE DO",
            title: "Four disciplines, one standard of craft",
            subtitle:
                "From brand interface design to production deployment, we partner with Belgian founders and SMEs across the full product lifecycle.",
            items: [
                {
                    title: "Web Platforms & SaaS",
                    desc: "High-converting marketing sites, custom business portals, and fast, scalable Next.js web applications.",
                    highlights: ["Next.js", "TypeScript", "API & Cloud"],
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
            title: "Digital products built for measurable impact",
            subtitle:
                "A mix of client platforms shipped to production and internal ventures incubated in our Hainaut studio.",
            viewDemo: "Live demo",
            inProgress: "In Progress",
            delivered: "Shipped",
            moreBlog: "Read our engineering notes",
            items: [
                {
                    name: "COSTI ELEC",
                    desc: "Conversion-focused website and local SEO architecture for a Belgian electrical contractor.",
                    typeLabel: "Web & SEO",
                    scopeLabel: "Client",
                    category: "web",
                    tags: ["Next.js", "Local SEO", "Conversion"],
                    status: "delivered",
                    results: "+180% organic traffic",
                    demoUrl: "https://costi.vercel.app",
                    image: "/projects/costi-real.png",
                },
                {
                    name: "Carivo",
                    desc: "European automotive marketplace powered by AI semantic search to simplify finding the right car.",
                    typeLabel: "AI Platform",
                    scopeLabel: "Studio Product",
                    category: "ai",
                    tags: ["Marketplace", "AI Search", "Web App"],
                    status: "in-progress",
                    image: "/projects/carivo.png",
                },
                {
                    name: "Mon Mariage Oriental",
                    desc: "Mobile app and curated marketplace connecting brides-to-be with dresses, venues, and wedding vendors.",
                    typeLabel: "Mobile App",
                    scopeLabel: "Studio Product",
                    category: "marketplace",
                    tags: ["iOS & Android", "Marketplace", "Events"],
                    status: "in-progress",
                    image: "/projects/mmo.png",
                },
                {
                    name: "Loveline",
                    desc: "Intimate couples app featuring a memory timeline, shared journal, mutual goals, and mood check-ins.",
                    typeLabel: "Mobile App",
                    scopeLabel: "Studio Product",
                    category: "app",
                    tags: ["Mobile", "Lifestyle", "UX"],
                    status: "in-progress",
                    image: "/projects/loveline.png",
                },
                {
                    name: "RentHub",
                    desc: "Operations platform for independent car rental agencies with client chat and before/after inspections.",
                    typeLabel: "SaaS & Mobile",
                    scopeLabel: "Studio Product",
                    category: "marketplace",
                    tags: ["SaaS", "Mobility", "Workflow"],
                    status: "in-progress",
                    image: "/projects/renthub.png",
                },
                {
                    name: "Familink",
                    desc: "Private family hub combining grocery lists, chores, group chat, trip planning, and shared albums.",
                    typeLabel: "Mobile App",
                    scopeLabel: "Studio Product",
                    category: "app",
                    tags: ["Family", "Real-time", "Design"],
                    status: "in-progress",
                    image: "/projects/familink.png",
                },
            ],
        },
        studio: {
            kicker: "THE STUDIO",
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
            formatsTitle: "Formats & typical timelines",
            formats: [
                { label: "Marketing site & SEO", timeline: "2 – 4 wks" },
                { label: "Web Platform / SaaS", timeline: "4 – 10 wks" },
                { label: "iOS & Android Mobile App", timeline: "6 – 12 wks" },
            ],
            infoTitle: "Practical details",
            locationLabel: "Location",
            locationValue: "Manage (Hainaut) · Belgium & Remote",
            languagesLabel: "Languages",
            languagesValue: "French · English",
            cta: "Discuss your project",
        },
        journal: {
            kicker: "STUDIO JOURNAL",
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
                    answer: "We design conversion-focused websites, e-commerce platforms, custom SaaS web applications (Next.js), and native or cross-platform iOS & Android mobile apps.",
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
                "Independent web, mobile & product studio based in Manage (Hainaut). From discovery sprint to search growth.",
            navTitle: "Navigation",
            studioTitle: "Studio",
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
