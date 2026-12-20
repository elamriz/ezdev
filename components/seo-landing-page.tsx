import { SITE_ORIGIN, SITE_URL } from "@/lib/site-url.mjs";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Mail, MessageCircle } from "lucide-react";

export interface SeoLandingData {
  slug: string;
  eyebrow: string;
  h1: string;
  lead: string;
  serviceName: string;
  areaServed: string[];
  highlights: {
    title: string;
    desc: string;
  }[];
  deliverablesTitle: string;
  deliverables: string[];
  timeline: string;
  budget: string;
  zonesTitle: string;
  zonesDesc: string;
  zones: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
  project?: {
    name: string;
    description: string;
    url: string;
  };
  relatedPosts: {
    slug: string;
    title: string;
  }[];
}

export function SeoLandingPage({ data }: { data: SeoLandingData }) {
  const pageUrl = `${SITE_ORIGIN}/${data.slug}`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: data.serviceName,
    provider: {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}#organization`,
      name: "Ryzq Digital",
      url: SITE_URL,
      telephone: "+32470886024",
      email: "hello@ryzq.dev",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Manage",
        postalCode: "7170",
        addressRegion: "Hainaut",
        addressCountry: "BE",
      },
    },
    areaServed: data.areaServed.map((name) => ({
      "@type": "Place",
      name,
    })),
    url: pageUrl,
    description: data.lead,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: data.serviceName,
        item: pageUrl,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <main className="min-h-screen bg-background">
        {/* Hero */}
        <section className="hero-ambient border-b border-border/70 py-14 sm:py-20">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Retour à l&apos;accueil</span>
            </Link>

            <div className="mt-7 max-w-3xl space-y-5">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] text-brand uppercase">
                {data.eyebrow}
              </p>

              <h1 className="text-[clamp(2rem,5vw,3.35rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-foreground">
                {data.h1}
              </h1>

              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {data.lead}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="https://wa.me/32470886024"
                  data-contact-method="whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Discuter sur WhatsApp</span>
                </a>
                <a
                  href="mailto:hello@ryzq.dev"
                  data-contact-method="email"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-foreground/30"
                >
                  <Mail className="h-4 w-4" />
                  <span>Demander un devis</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Pillars & Deliverables */}
        <section className="border-b border-border bg-panel py-16 sm:py-20">
          <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {data.highlights.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-card p-6 sm:p-7"
                >
                  <span className="font-mono text-xs font-bold text-brand">
                    0{idx + 1}
                  </span>
                  <h2 className="mt-3 text-lg font-bold text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-border bg-card p-7 sm:p-8 lg:col-span-7">
                <h2 className="text-xl font-extrabold tracking-tight text-foreground">
                  {data.deliverablesTitle}
                </h2>
                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {data.deliverables.map((del) => (
                    <li
                      key={del}
                      className="flex items-start gap-2.5 text-sm text-foreground/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                      Délai indicatif
                    </p>
                    <p className="mt-1 text-base font-bold text-foreground">
                      {data.timeline}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                      Budget de départ
                    </p>
                    <p className="mt-1 text-base font-bold text-foreground">
                      {data.budget}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-7 sm:p-8 lg:col-span-5">
                <div>
                  <h2 className="text-xl font-extrabold tracking-tight text-foreground">
                    {data.zonesTitle}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {data.zonesDesc}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {data.zones.map((zone) => (
                      <span
                        key={zone}
                        className="rounded-full border border-border bg-panel px-3 py-1 text-xs font-semibold text-foreground/85"
                      >
                        {zone}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href="/#projects"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-brand hover:underline"
                >
                  <span>Voir nos réalisations récentes</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {data.project && (
              <div className="mt-6 rounded-2xl border border-border bg-card p-7 sm:p-8">
                <h2 className="text-xl font-extrabold text-foreground">
                  Un exemple de réalisation pour {data.project.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {data.project.description}
                </p>
                <a
                  href={data.project.url}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand hover:underline"
                >
                  Visiter le site de {data.project.name}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Questions fréquentes
            </h2>
            <div className="mt-6 divide-y divide-border rounded-2xl border border-border bg-card px-6 sm:px-8">
              {data.faqs.map((faq) => (
                <div key={faq.question} className="py-5">
                  <h3 className="text-base font-bold text-foreground">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>

            {/* Related Blog Articles */}
            <div className="mt-12">
              <p className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                Ressources associées
              </p>
              <div className="mt-3 flex flex-col gap-2.5">
                {data.relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-brand"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-brand" />
                    <span>{post.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
