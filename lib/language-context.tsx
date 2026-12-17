"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Language = "fr" | "en";

type Translations = {
    hero: {
        slogan: string;
        tagline: string;
        description: string;
        cta: string;
        scroll: string;
    };
    trust: {
        projects: string;
        response: string;
        location: string;
    };
    projects: {
        title: string;
        subtitle: string;
        viewProject: string;
        inProgress: string;
        delivered: string;
        items: {
            name: string;
            desc: string;
            tags: string[];
            status: "delivered" | "in-progress";
            results?: string;
            demoUrl?: string;
        }[];
    };
    services: {
        title: string;
        keywords: string | string[];
        items: {
            title: string;
            desc: string;
        }[];
    };
    contact: {
        title: string;
        desc: string;
        whatsapp: string;
        email: string;
        note: string;
    };
    faq: {
        title: string;
        items: {
            question: string;
            answer: string;
        }[];
    };
    menu: {
        home: string;
        services: string;
        blog: string;
        contact: string;
    };
    blog: {
        title: string;
        subtitle: string;
        backToHome: string;
        backToBlog: string;
        readMore: string;
    };
    footer: string;
    brandInfo: {
        phonetic: string;
        meaning: string;
    };
    localSeo: {
        title: string;
        subtitle: string;
        citiesTitle: string;
        cities: string[];
        regionsTitle: string;
        regions: string[];
        cardTitle: string;
        cardDesc: string;
        whyLocalTitle: string;
        whyLocalDesc: string;
        badgeService: string;
    };
};

const translations: Record<Language, Translations> = {
    fr: {
        hero: {
            slogan: "DIGITAL",
            tagline: "Agence spécialisée en développement web, applications mobiles et design digital",
            description: "Des sites web pour artisans et PME du Hainaut. Présentez vos services, montrez vos chantiers et facilitez les demandes de devis sur mobile.",
            cta: "Parler de mon projet",
            scroll: "SCROLL",
        },
        trust: {
            projects: "Sites adaptés au mobile",
            response: "Devis sur mesure",
            location: "Basé en Belgique",
        },
        projects: {
            title: "RÉALISATIONS",
            subtitle: "Démos et concepts de projets",
            viewProject: "Voir le projet",
            inProgress: "Concept",
            delivered: "Livré",
            items: [
                {
                    name: "COSTI ELEC",
                    desc: "Démo de site pour un électricien belge : services, zone d’intervention et demande de devis.",
                    tags: ["Web", "SEO", "Conversion"],
                    status: "delivered",
                    demoUrl: "https://costi.vercel.app",
                },
                {
                    name: "Carivo",
                    desc: "Marketplace automobile européenne avec recherche IA. Simplifiez votre recherche de véhicule.",
                    tags: ["App", "IA", "Marketplace"],
                    status: "in-progress",
                },
                {
                    name: "Mon Mariage Oriental",
                    desc: "App pour futurs mariés et prestataires. Marketplace de robes et services.",
                    tags: ["App", "Marketplace", "Wedding"],
                    status: "in-progress",
                },
                {
                    name: "Loveline",
                    desc: "App couple: timeline de souvenirs, journal partagé, objectifs et gestion d'humeur.",
                    tags: ["App", "Lifestyle", "Couple"],
                    status: "in-progress",
                },
                {
                    name: "RentHub",
                    desc: "Plateforme regroupant les petits loueurs auto. Communication et photos avant/après.",
                    tags: ["App", "Marketplace", "Auto"],
                    status: "in-progress",
                },
                {
                    name: "Familink",
                    desc: "App famille: courses, tâches, groupchat, planning voyage et souvenirs partagés.",
                    tags: ["App", "Family", "Lifestyle"],
                    status: "in-progress",
                },
            ],
        },
        services: {
            title: "EXPERTISE",
            keywords: "Un site adapté à votre activité",
            items: [
                { title: "Site vitrine", desc: "Présentez vos services, votre zone d’intervention et vos réalisations, avec un accès direct à la demande de devis." },
                { title: "Refonte de site", desc: "Améliorez la navigation sur mobile, le contenu et la prise de contact de votre site existant." },
                { title: "Maintenance", desc: "Gardez votre site à jour après le lancement, avec un accompagnement selon vos besoins." },
                { title: "Développement sur mesure", desc: "E-commerce, outils web et applications mobiles, sur devis séparé." },
            ],
        },
        contact: {
            title: "Prêt à collaborer ?",
            desc: "Indiquez votre activité, votre commune et ce que vous voulez améliorer. Si vous avez déjà un site, envoyez-nous son lien.",
            whatsapp: "WhatsApp",
            email: "Email",
            note: "Basé en Belgique. Chaque projet commence par un échange sur vos besoins.",
        },
        faq: {
            title: "FAQ",
            items: [
                { question: "Quels types de projets réalisez-vous ?", answer: "Nous concevons des sites web vitrines, des plateformes e-commerce complexes, des applications web (SaaS) et des applications mobiles natives (iOS/Android)." },
                { question: "Quels sont vos délais moyens ?", answer: "Le délai dépend des pages, des contenus disponibles et des fonctionnalités. Il est précisé dans le devis avant le lancement." },
                { question: "Comment se déroule la collaboration ?", answer: "Nous commençons par une phase de découverte et de design, suivie du développement par itérations (agile). Vous avez accès à un environnement de test pour suivre l'avancée en temps réel." },
                { question: "Proposez-vous une maintenance après livraison ?", answer: "Oui, nous proposons des forfaits de maintenance pour assurer la sécurité, les mises à jour et l'évolution de votre projet sur le long terme." },
            ],
        },
        menu: {
            home: "Accueil",
            services: "Expertise",
            blog: "Journal",
            contact: "Contact",
        },
        blog: {
            title: "JOURNAL",
            subtitle: "Explorations techniques, design et réflexions sur le monde digital.",
            backToHome: "Retour à l'accueil",
            backToBlog: "Retour au journal",
            readMore: "Lire l'article →",
        },
        footer: "© 2024 Ryzq Digital. Tous droits réservés.",
        brandInfo: {
            phonetic: "/rizq/",
            meaning: "Rizq (رِزْق) désigne la provision, la subsistance, ou tout ce qui est bénéfique et accordé. Cela symbolise l'abondance et la valeur que nous apportons à vos projets.",
        },
        localSeo: {
            title: "PRÉSENCE LOCALE",
            subtitle: "Votre Agence Web & Mobile de Proximité en Belgique",
            citiesTitle: "Villes et communes prioritaires",
            cities: ["Bruxelles (Uccle, Ixelles, Etterbeek)", "Liège & sa province", "Namur & Gembloux", "Waterloo & Brabant Wallon", "Charleroi & Mons", "Wavre & Nivelles"],
            regionsTitle: "Régions desservies",
            regions: ["Région de Bruxelles-Capitale", "Région Wallonne (Wallonie)", "Brabant Wallon", "Flandre (Gand, Anvers)"],
            cardTitle: "Un accompagnement sur-mesure",
            cardDesc: "Que vous soyez à Bruxelles, Liège ou Waterloo, nous concevons des sites vitrines, e-commerce, applications web Next.js et applications mobiles sur mesure. Nous comprenons les spécificités du marché belge pour maximiser votre impact.",
            whyLocalTitle: "Pourquoi le SEO Local en Belgique ?",
            whyLocalDesc: "Cibler précisément les recherches locales comme 'Création site web Bruxelles' ou 'Développeur Next.js Belgique' permet d'attirer des clients qualifiés et de dominer le marché belge de la transformation digitale.",
            badgeService: "Partout en Belgique",
        },
    },
    en: {
        hero: {
            slogan: "DIGITAL",
            tagline: "Agency specializing in web development, mobile applications and digital design",
            description: "Websites for trades and small businesses in Hainaut. Show your services and work, and make it easy to request a quote on mobile.",
            cta: "Discuss my project",
            scroll: "SCROLL",
        },
        trust: {
            projects: "Mobile-friendly websites",
            response: "Tailored quotes",
            location: "Based in Belgium",
        },
        projects: {
            title: "PORTFOLIO",
            subtitle: "Demos and project concepts",
            viewProject: "View project",
            inProgress: "Concept",
            delivered: "Delivered",
            items: [
                {
                    name: "COSTI ELEC",
                    desc: "Demo site for a Belgian electrician: services, service area and quote requests.",
                    tags: ["Web", "SEO", "Conversion"],
                    status: "delivered",
                    demoUrl: "https://costi.vercel.app",
                },
                {
                    name: "Carivo",
                    desc: "European car marketplace with AI-powered search. Simplify your vehicle search.",
                    tags: ["App", "AI", "Marketplace"],
                    status: "in-progress",
                },
                {
                    name: "Mon Mariage Oriental",
                    desc: "App for future brides and vendors. Dress and services marketplace.",
                    tags: ["App", "Marketplace", "Wedding"],
                    status: "in-progress",
                },
                {
                    name: "Loveline",
                    desc: "Couple app: memory timeline, shared journal, goals and mood tracking.",
                    tags: ["App", "Lifestyle", "Couple"],
                    status: "in-progress",
                },
                {
                    name: "RentHub",
                    desc: "Platform connecting small car rental agencies. Communication and before/after photos.",
                    tags: ["App", "Marketplace", "Auto"],
                    status: "in-progress",
                },
                {
                    name: "Familink",
                    desc: "Family app: groceries, chores, group chat, travel planning and shared memories.",
                    tags: ["App", "Family", "Lifestyle"],
                    status: "in-progress",
                },
            ],
        },
        services: {
            title: "SERVICES",
            keywords: "A website built for your business",
            items: [
                { title: "Business Website", desc: "Present your services, service area and work with a clear way to request a quote." },
                { title: "Website Redesign", desc: "Improve your existing site’s mobile navigation, content and contact flow." },
                { title: "Ongoing Maintenance", desc: "Keep your website up to date after launch, with support as needed." },
                { title: "Custom Development", desc: "E-commerce, web tools and mobile apps, scoped separately." },
            ],
        },
        contact: {
            title: "Ready to collaborate?",
            desc: "Tell us what you do, where you work and what you want to improve. If you already have a website, send us the link.",
            whatsapp: "WhatsApp",
            email: "Email",
            note: "Based in Belgium. Every project starts with a discussion about your needs.",
        },
        faq: {
            title: "FAQ",
            items: [
                { question: "What types of projects do you handle?", answer: "We design showcase websites, complex e-commerce platforms, web applications (SaaS), and native mobile apps (iOS/Android)." },
                { question: "What are your average timelines?", answer: "Timing depends on the pages, available content and features. We confirm it in the quote before work begins." },
                { question: "How does the collaboration work?", answer: "We start with a discovery and design phase, followed by iterative development (agile). You have access to a testing environment to track progress in real-time." },
                { question: "Do you offer maintenance after delivery?", answer: "Yes, we offer maintenance packages to ensure security, updates, and the long-term evolution of your project." },
            ],
        },
        menu: {
            home: "Home",
            services: "Expertise",
            blog: "Journal",
            contact: "Contact",
        },
        blog: {
            title: "JOURNAL",
            subtitle: "Technical explorations, design and thoughts on the digital world.",
            backToHome: "Back to home",
            backToBlog: "Back to journal",
            readMore: "Read article →",
        },
        footer: "© 2024 Ryzq Digital. All rights reserved.",
        brandInfo: {
            phonetic: "/rizq/",
            meaning: "Rizq (رِزْق) refers to provision, sustenance, or anything beneficial granted. It symbolizes the abundance and value we bring to your projects.",
        },
        localSeo: {
            title: "LOCAL PRESENCE",
            subtitle: "Your Near-by Web & Mobile Agency in Belgium",
            citiesTitle: "Priority cities & municipalities",
            cities: ["Brussels (Uccle, Ixelles, Etterbeek)", "Liège & province", "Namur & Gembloux", "Waterloo & Walloon Brabant", "Charleroi & Mons", "Wavre & Nivelles"],
            regionsTitle: "Regions served",
            regions: ["Brussels-Capital Region", "Walloon Region (Wallonia)", "Walloon Brabant", "Flanders (Ghent, Antwerp)"],
            cardTitle: "Tailor-made local support",
            cardDesc: "Whether you are in Brussels, Liège or Waterloo, we design tailor-made showcase websites, e-commerce, Next.js web applications and mobile apps. We understand the specificities of the Belgian market to maximize your impact.",
            whyLocalTitle: "Why Local SEO in Belgium?",
            whyLocalDesc: "Precisely targeting local searches like 'Brussels website creation' or 'Next.js developer Belgium' attracts qualified customers and helps dominate the Belgian digital transformation market.",
            badgeService: "Everywhere in Belgium",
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
    const [language, setLanguage] = useState<Language>("fr");

    useEffect(() => {
        const browserLang = navigator.language.split("-")[0];
        if (browserLang === "en") {
            setLanguage("en");
        }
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
