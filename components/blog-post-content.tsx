"use client";

import { blogPosts, blogCategoryLabels } from "@/lib/blog-data";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Calendar, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/lib/language-context";
import Image from "next/image";

export function BlogPostContent({ slug }: { slug: string }) {
  const { t, language } = useLanguage();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => {
      const aMatch = a.category === post.category ? 1 : 0;
      const bMatch = b.category === post.category ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, 3);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString(language === "fr" ? "fr-FR" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });

  return (
    <main className="min-h-screen bg-background py-12 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-foreground">
            {t.menu.home}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/blog" className="transition-colors hover:text-foreground">
            {t.menu.blog}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="truncate text-foreground">
            {blogCategoryLabels[post.category][language]}
          </span>
        </nav>

        {/* Article Header */}
        <header className="mt-7 space-y-5">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-muted-foreground">
            <span className="rounded-full border border-brand/25 bg-brand-soft px-3 py-1 text-brand">
              {blogCategoryLabels[post.category][language]}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1">
              <Calendar className="h-3.5 w-3.5 text-brand" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1">
              <Clock className="h-3.5 w-3.5 text-brand" />
              {post.readTime}
            </span>
          </div>

          {post.updatedAt && (
            <p className="text-xs font-medium text-muted-foreground">
              {t.blog.updatedOn} <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
            </p>
          )}

          <h1 className="text-[clamp(1.85rem,4.5vw,2.85rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-foreground">
            {post.title[language]}
          </h1>

          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {post.excerpt[language]}
          </p>

          <div className="flex items-center gap-2.5 pt-1">
            <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full border border-border bg-panel">
              <Image
                src="/profile-zakariyae.jpg"
                alt="Zakariyae El Amri"
                fill
                sizes="28px"
                className="object-cover object-top"
              />
            </div>
            <p className="text-xs font-medium text-muted-foreground">
              {t.blog.authorLocation}
            </p>
          </div>
        </header>

        {/* Hero Image */}
        {post.image && (
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-panel shadow-sm">
            <Image
              src={post.image}
              alt={post.title[language]}
              fill
              className="object-cover object-center"
              priority
            />
          </div>
        )}

        {/* Editorial Body */}
        <article
          className="editorial-prose mt-10 border-t border-border pt-8"
          dangerouslySetInnerHTML={{ __html: post.content[language] || "" }}
        />

        {/* Article FAQ (when available) */}
        {post.faqs && post.faqs.length > 0 && (
          <section className="mt-12 rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
              {t.blog.faqTitle}
            </h2>
            <div className="mt-5 divide-y divide-border">
              {post.faqs.map((faq) => (
                <div key={faq.question.fr} className="py-4 first:pt-0 last:pb-0">
                  <h3 className="text-sm font-bold text-foreground sm:text-base">
                    {faq.question[language]}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer[language]}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Bottom Studio Callout */}
        <div className="mt-12 flex flex-col justify-between gap-5 rounded-2xl border border-border bg-panel p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold tracking-[0.14em] text-brand uppercase">
              RYZQ DIGITAL · MANAGE, HAINAUT
            </p>
            <h2 className="text-lg font-extrabold text-foreground sm:text-xl">
              {t.ctaBanner.title}
            </h2>
            <p className="text-sm text-muted-foreground">{t.ctaBanner.note}</p>
          </div>
          <Link
            href="/#contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-all hover:-translate-y-0.5 hover:bg-brand hover:text-white"
          >
            <span>{t.hero.ctaPrimary}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Related Articles (Internal SEO Links) */}
        <section className="mt-14 border-t border-border pt-10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-extrabold tracking-tight text-foreground">
              {t.blog.relatedTitle}
            </h2>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t.blog.backToBlog}</span>
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/20"
              >
                <div>
                  <span className="text-[10px] font-bold tracking-wider text-brand uppercase">
                    {blogCategoryLabels[rel.category][language]}
                  </span>
                  <h3 className="mt-2 line-clamp-2 text-sm leading-snug font-bold text-foreground transition-colors group-hover:text-brand">
                    {rel.title[language]}
                  </h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground group-hover:text-brand">
                  <span>{t.blog.readMore}</span>
                  <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
