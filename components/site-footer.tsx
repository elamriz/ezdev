"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/lib/language-context";
import { Mail, MessageCircle, MapPin, Clock } from "lucide-react";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border bg-panel transition-colors duration-300 print:hidden">
      <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/logo.png"
                alt="Ryzq Digital"
                width={120}
                height={62}
                className="h-7 w-auto object-contain dark:invert dark:brightness-0 dark:contrast-200"
              />
              <span className="text-lg font-extrabold tracking-tight text-foreground">
                RYZQ DIGITAL
              </span>
              <span className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-xs text-muted-foreground">
                {t.brandInfo.phonetic}
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t.footer.summary}
            </p>
            <p className="max-w-sm text-xs leading-relaxed text-muted-foreground/80">
              {t.brandInfo.meaning}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="space-y-3 md:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
              {t.footer.navTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-foreground/80 transition-colors hover:text-brand"
                >
                  {t.menu.home}
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="text-foreground/80 transition-colors hover:text-brand"
                >
                  {t.menu.services}
                </Link>
              </li>
              <li>
                <Link
                  href="/#projects"
                  className="text-foreground/80 transition-colors hover:text-brand"
                >
                  {t.menu.projects}
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-foreground/80 transition-colors hover:text-brand"
                >
                  {t.menu.blog}
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio Column */}
          <div className="space-y-3 md:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
              {t.footer.studioTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-foreground/80">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <span>{t.footer.location}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <span>{t.footer.hours}</span>
              </li>
              <li>
                <Link
                  href="/creation-site-web-hainaut"
                  className="text-foreground/80 transition-colors hover:text-brand"
                >
                  Sites Web Hainaut
                </Link>
              </li>
              <li>
                <Link
                  href="/creation-ecommerce-shopify-belgique"
                  className="text-foreground/80 transition-colors hover:text-brand"
                >
                  E-commerce & Shopify
                </Link>
              </li>
              <li>
                <Link
                  href="/developpement-application-mobile-belgique"
                  className="text-foreground/80 transition-colors hover:text-brand"
                >
                  Apps Mobiles Belgique
                </Link>
              </li>
              <li>
                <Link
                  href="/referencement-seo-belgique"
                  className="text-foreground/80 transition-colors hover:text-brand"
                >
                  SEO & Performance
                </Link>
              </li>
              <li>
                <Link
                  href="/business-card"
                  className="text-foreground/80 transition-colors hover:text-brand"
                >
                  {t.footer.businessCard}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-3 md:col-span-3">
            <h3 className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="https://wa.me/32470886024"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground/80 transition-colors hover:text-brand"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span>+32 470 88 60 24</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@ryzq.dev"
                  className="inline-flex items-center gap-2 text-foreground/80 transition-colors hover:text-brand"
                >
                  <Mail className="h-4 w-4 text-brand" />
                  <span>hello@ryzq.dev</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>{t.footer.copyright}</p>
          <div className="flex items-center gap-5">
            <Link
              href="/business-card"
              className="transition-colors hover:text-foreground"
            >
              {t.footer.businessCard}
            </Link>
            <Link
              href="/sitemap.xml"
              className="transition-colors hover:text-foreground"
            >
              {t.footer.sitemap}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
