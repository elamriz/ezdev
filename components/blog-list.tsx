"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Clock, Calendar, Search } from "lucide-react";
import {
  blogPosts,
  blogCategoryLabels,
  BlogCategory,
} from "@/lib/blog-data";
import { useLanguage } from "@/lib/language-context";

const CATEGORY_ORDER: BlogCategory[] = [
  "seo",
  "web",
  "mobile",
  "ai",
  "business",
];

const CATEGORY_BADGE_STYLES: Record<BlogCategory, string> = {
  seo: "bg-emerald-50 text-emerald-800 border-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60",
  web: "bg-indigo-50 text-indigo-700 border-indigo-200/80 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800/60",
  mobile:
    "bg-amber-50 text-amber-800 border-amber-200/80 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60",
  ai: "bg-violet-50 text-violet-700 border-violet-200/80 dark:bg-violet-950/50 dark:text-violet-300 dark:border-violet-800/60",
  business:
    "bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/60",
};

export function BlogList() {
  const { t, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<
    BlogCategory | "all"
  >("all");
  const [query, setQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesCat =
        selectedCategory === "all" || post.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        post.title[language],
        post.excerpt[language],
        ...post.keywords[language],
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, query, language]);

  const showFeatured =
    selectedCategory === "all" && query.trim() === "" && filteredPosts.length > 0;
  const featuredPost = showFeatured ? filteredPosts[0] : null;
  const gridPosts = showFeatured ? filteredPosts.slice(1) : filteredPosts;

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString(language === "fr" ? "fr-FR" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <main className="min-h-screen bg-background">
      {/* Header Band */}
      <section className="hero-ambient border-b border-border/70 py-14 sm:py-20">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t.blog.backToHome}</span>
          </Link>

          <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-bold tracking-[0.14em] text-brand uppercase">
                {t.blog.kicker}
              </p>
              <h1 className="text-[clamp(2rem,5vw,3.25rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-foreground">
                {t.blog.title}
              </h1>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {t.blog.subtitle}
              </p>
            </div>
            <span className="inline-flex w-fit items-center rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-muted-foreground">
              {blogPosts.length} {t.blog.articlesCount}
            </span>
          </div>

          {/* Search & Category Filters */}
          <div className="mt-9 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCategory === "all"
                    ? "bg-foreground text-background"
                    : "border border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.blog.allCategories}
              </button>
              {CATEGORY_ORDER.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? "bg-foreground text-background"
                        : "border border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {blogCategoryLabels[cat][language]}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.blog.searchPlaceholder}
                className="w-full rounded-full border border-border bg-card py-2 pr-4 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1120px] space-y-10 px-5 sm:px-8">
          {filteredPosts.length === 0 && (
            <div className="rounded-2xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
              {t.blog.noResults}
            </div>
          )}

          {/* Featured Latest Article */}
          {featuredPost && (
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group grid overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_-28px_rgba(25,24,21,0.35)] md:grid-cols-12"
            >
              {featuredPost.image && (
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-panel md:col-span-6 md:aspect-auto md:min-h-[300px] md:border-r md:border-b-0">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title[language]}
                    fill
                    priority
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              )}

              <div className="flex flex-col justify-between p-6 sm:p-9 md:col-span-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        CATEGORY_BADGE_STYLES[featuredPost.category]
                      }`}
                    >
                      {blogCategoryLabels[featuredPost.category][language]}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(featuredPost.date)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {featuredPost.readTime}
                    </span>
                  </div>

                  <h2 className="text-2xl leading-snug font-extrabold tracking-tight text-foreground transition-colors group-hover:text-brand sm:text-3xl">
                    {featuredPost.title[language]}
                  </h2>

                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {featuredPost.excerpt[language]}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-foreground transition-colors group-hover:text-brand">
                  <span>{t.blog.readMore}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          )}

          {/* Grid Posts */}
          {gridPosts.length > 0 && (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {gridPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-28px_rgba(25,24,21,0.35)]"
                >
                  {post.image && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-panel">
                      <Image
                        src={post.image}
                        alt={post.title[language]}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                            CATEGORY_BADGE_STYLES[post.category]
                          }`}
                        >
                          {blogCategoryLabels[post.category][language]}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {post.readTime}
                        </span>
                      </div>

                      <h2 className="mt-3 text-lg leading-snug font-bold text-foreground transition-colors group-hover:text-brand">
                        {post.title[language]}
                      </h2>

                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {post.excerpt[language]}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between pt-2 text-xs">
                      <span className="text-muted-foreground">
                        {formatDate(post.date)}
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-foreground transition-colors group-hover:text-brand">
                        <span>{t.blog.readMore}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
