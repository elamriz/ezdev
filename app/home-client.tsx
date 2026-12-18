"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  Mail,
  MessageCircle,
  Plus,
  Minus,
  Calendar,
} from "lucide-react";
import { useLanguage, ProjectCategory } from "@/lib/language-context";
import { blogPosts } from "@/lib/blog-data";

const SERVICE_ACCENTS = [
  {
    bar: "bg-indigo-600 dark:bg-indigo-400",
    orb: "bg-indigo-500/15",
    chip: "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300",
  },
  {
    bar: "bg-amber-500 dark:bg-amber-400",
    orb: "bg-amber-500/15",
    chip: "bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300",
  },
  {
    bar: "bg-emerald-600 dark:bg-emerald-400",
    orb: "bg-emerald-500/15",
    chip: "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300",
  },
  {
    bar: "bg-rose-500 dark:bg-rose-400",
    orb: "bg-rose-500/15",
    chip: "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300",
  },
];

const CATEGORY_TINTS: Record<ProjectCategory, string> = {
  web: "bg-indigo-50 text-indigo-700 border-indigo-200/70 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800/60",
  app: "bg-amber-50 text-amber-800 border-amber-200/70 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60",
  ai: "bg-violet-50 text-violet-700 border-violet-200/70 dark:bg-violet-950/50 dark:text-violet-300 dark:border-violet-800/60",
  marketplace:
    "bg-emerald-50 text-emerald-800 border-emerald-200/70 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60",
};

export default function HomeClient() {
  const { t, language } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const slides = t.method.slides;
  const currentSlide = slides[activeSlide];
  const latestPosts = blogPosts.slice(0, 3);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="overflow-x-hidden">
      {/* ================================================================= */}
      {/* 1. EDITORIAL HERO                                                  */}
      {/* ================================================================= */}
      <section className="hero-ambient relative border-b border-border/60">
        <div className="mx-auto max-w-[1120px] px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-20">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase shadow-xs"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {t.hero.kicker}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="text-[clamp(2.25rem,6vw,3.65rem)] leading-[1.07] font-extrabold tracking-[-0.03em] text-foreground"
            >
              {t.hero.titleStart}
              <span className="relative inline-block text-brand">
                {t.hero.titleHighlight}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 12"
                  className="absolute -bottom-1 left-0 h-2.5 w-full text-brand/30"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 8.5C55 2.5 140 1.5 218 7.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              {t.hero.titleEnd}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-6 max-w-[56ch] text-base leading-[1.68] text-muted-foreground sm:text-[1.1rem]"
            >
              {t.hero.description}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand hover:text-white"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/30"
              >
                <span>{t.hero.ctaSecondary}</span>
              </button>
            </motion.div>

            {/* Capability Tag Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-9 flex max-w-2xl flex-wrap items-center justify-center gap-2"
            >
              {t.hero.capabilities.map((cap) => (
                <span
                  key={cap}
                  className="rounded-full border border-border bg-card/85 px-3.5 py-1 text-xs font-medium text-muted-foreground"
                >
                  {cap}
                </span>
              ))}
            </motion.div>

            {/* Subtle Trust Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                {t.trust.projects}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-brand" />
                {t.trust.response}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                {t.trust.location}
              </span>
            </motion.div>
          </div>

          {/* =============================================================== */}
          {/* 2. INTERACTIVE PROCESS DECK                                     */}
          {/* =============================================================== */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="mx-auto mt-14 max-w-[740px]"
          >
            <div className="rounded-2xl border border-border bg-card p-6 shadow-[0_20px_50px_-34px_rgba(25,24,21,0.35)] sm:p-9">
              {/* Top Step Tabs */}
              <div
                className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4"
                role="tablist"
                aria-label="Studio process"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  {slides.map((slide, idx) => {
                    const isActive = idx === activeSlide;
                    return (
                      <button
                        key={slide.tabLabel}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveSlide(idx)}
                        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          isActive
                            ? "bg-foreground text-background"
                            : "bg-panel text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        0{idx + 1} · {slide.tabLabel}
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  0{activeSlide + 1} / 0{slides.length}
                </span>
              </div>

              {/* Slide Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                  className="space-y-4"
                >
                  <p className="text-[11px] font-bold tracking-[0.14em] text-brand uppercase">
                    {currentSlide.kicker}
                  </p>
                  <h2 className="text-2xl leading-[1.15] font-extrabold tracking-[-0.025em] text-foreground sm:text-3xl">
                    {currentSlide.title}
                  </h2>
                  <p className="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                    {currentSlide.desc}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        scrollTo(activeSlide === 1 ? "projects" : "contact")
                      }
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-semibold text-background transition-all hover:bg-brand hover:text-white sm:text-sm"
                    >
                      <span>{currentSlide.cta}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pagination Dots */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {slides.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={slide.tabLabel}
                    type="button"
                    aria-label={slide.tabLabel}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-6 bg-foreground"
                        : "w-2 bg-foreground/20 hover:bg-foreground/40"
                    }`}
                  />
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. SERVICES / EXPERTISE (PANEL BAND)                              */}
      {/* ================================================================= */}
      <section
        id="services"
        className="border-b border-border bg-panel py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
              {t.services.kicker}
            </p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,4vw,2.35rem)] leading-[1.12] font-extrabold tracking-[-0.03em] text-foreground">
              {t.services.title}
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-muted-foreground">
              {t.services.subtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.services.items.map((service, i) => {
              const tone = SERVICE_ACCENTS[i % SERVICE_ACCENTS.length];
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                  className="group relative flex min-h-[255px] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-[0_18px_40px_-34px_rgba(25,24,21,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-[0_22px_48px_-28px_rgba(25,24,21,0.35)]"
                >
                  {/* Watermark Number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 right-5 text-6xl font-extrabold tracking-tighter text-foreground/[0.05] select-none"
                  >
                    0{i + 1}
                  </span>

                  {/* Subtle Bottom-Right Glow */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full blur-2xl transition-opacity duration-300 opacity-50 group-hover:opacity-90 ${tone.orb}`}
                  />

                  <div className="relative z-10 space-y-4">
                    <div className={`h-[5px] w-9 rounded-full ${tone.bar}`} />
                    <h3 className="text-lg font-bold tracking-[-0.015em] text-foreground">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {service.desc}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 flex flex-wrap gap-1.5">
                    {service.highlights.map((chip) => (
                      <span
                        key={chip}
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${tone.chip}`}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. SELECTED WORK / PROJECTS                                       */}
      {/* ================================================================= */}
      <section id="projects" className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
                {t.projects.kicker}
              </p>
              <h2 className="mt-2.5 text-[clamp(1.75rem,4vw,2.35rem)] leading-[1.12] font-extrabold tracking-[-0.03em] text-foreground">
                {t.projects.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {t.projects.subtitle}
              </p>
            </div>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-brand"
            >
              <span>{t.projects.moreBlog}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {t.projects.items.map((project, i) => {
              const isInProgress = project.status === "in-progress";
              return (
                <motion.article
                  key={project.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="group flex flex-col"
                >
                  {/* Thumbnail Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_20px_44px_-26px_rgba(25,24,21,0.35)]">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      priority={i < 2}
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60" />

                    {/* Top Status Badges */}
                    <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                      {project.results ? (
                        <span className="rounded-full bg-emerald-600/95 px-2.5 py-1 text-[10px] font-bold text-white shadow-sm backdrop-blur-xs">
                          {project.results}
                        </span>
                      ) : (
                        <span />
                      )}

                      {isInProgress ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/95 px-2.5 py-1 text-[10px] font-bold tracking-wide text-white uppercase shadow-sm backdrop-blur-xs">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                          {t.projects.inProgress}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-card/95 px-2.5 py-1 text-[10px] font-bold tracking-wide text-emerald-700 uppercase shadow-sm backdrop-blur-xs dark:text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          {t.projects.delivered}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Metadata & Copy */}
                  <div className="mt-4 flex flex-1 flex-col justify-between space-y-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                            CATEGORY_TINTS[project.category]
                          }`}
                        >
                          {project.typeLabel}
                        </span>
                        <span className="rounded-md border border-border bg-panel px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                          {project.scopeLabel}
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <h3 className="text-lg font-bold tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand">
                          {project.name}
                        </h3>

                        {project.demoUrl && (
                          <Link
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:border-brand hover:text-brand"
                          >
                            <span>{t.projects.viewDemo}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </Link>
                        )}
                      </div>

                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {project.desc}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-panel px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. STUDIO & FOUNDER COMMITMENTS (PANEL BAND)                      */}
      {/* ================================================================= */}
      <section
        id="studio"
        className="border-y border-border bg-panel py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
              {t.studio.kicker}
            </p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,4vw,2.35rem)] leading-[1.12] font-extrabold tracking-[-0.03em] text-foreground">
              {t.studio.title}
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-muted-foreground">
              {t.studio.subtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Card: Founder & Concrete Commitments */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-7 sm:p-9 lg:col-span-7">
              <div className="space-y-6">
                {/* Founder Badge */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-lg font-extrabold text-white shadow-sm">
                      Z
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        Zakariyae El Amri
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t.studio.founderRole}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {t.studio.availability}
                  </span>
                </div>

                <p className="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                  {t.studio.intro}
                </p>

                <div className="grid grid-cols-1 gap-3.5 pt-1">
                  {t.studio.commitments.map((item, idx) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 rounded-xl border border-border bg-panel/50 p-4"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft font-mono text-xs font-bold text-brand">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Card: Formats, Timelines & Practical Details */}
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-7 sm:p-9 lg:col-span-5">
              <div className="space-y-7">
                <div>
                  <h3 className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
                    {t.studio.formatsTitle}
                  </h3>
                  <div className="mt-4 divide-y divide-border rounded-xl border border-border bg-panel/45">
                    {t.studio.formats.map((fmt) => (
                      <div
                        key={fmt.label}
                        className="flex items-center justify-between gap-3 px-4 py-3.5"
                      >
                        <span className="text-sm font-semibold text-foreground">
                          {fmt.label}
                        </span>
                        <span className="shrink-0 rounded-full border border-border bg-card px-2.5 py-0.5 font-mono text-xs font-semibold text-brand">
                          {fmt.timeline}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 border-t border-border pt-6">
                  <h3 className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
                    {t.studio.infoTitle}
                  </h3>
                  <dl className="space-y-3 text-sm">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted-foreground">
                        {t.studio.locationLabel}
                      </dt>
                      <dd className="font-semibold text-foreground">
                        {t.studio.locationValue}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted-foreground">
                        {t.studio.languagesLabel}
                      </dt>
                      <dd className="font-semibold text-foreground">
                        {t.studio.languagesValue}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="mt-8 border-t border-border pt-5">
                <button
                  type="button"
                  onClick={() => scrollTo("contact")}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand hover:text-white"
                >
                  <span>{t.studio.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. JOURNAL PREVIEW                                                */}
      {/* ================================================================= */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
                {t.journal.kicker}
              </p>
              <h2 className="mt-2.5 text-[clamp(1.75rem,4vw,2.25rem)] leading-[1.12] font-extrabold tracking-[-0.03em] text-foreground">
                {t.journal.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {t.journal.subtitle}
              </p>
            </div>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-brand"
            >
              <span>{t.journal.viewAll}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-28px_rgba(25,24,21,0.35)]"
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
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center gap-3 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(post.date).toLocaleDateString(
                          language === "fr" ? "fr-FR" : "en-US",
                          { year: "numeric", month: "short", day: "numeric" }
                        )}
                      </span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="mt-3 line-clamp-2 text-lg leading-snug font-bold text-foreground transition-colors group-hover:text-brand">
                      {post.title[language]}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt[language]}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-foreground transition-colors group-hover:text-brand">
                    <span>{t.blog.readMore}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. FAQ ACCORDION (PANEL BAND)                                     */}
      {/* ================================================================= */}
      <section id="faq" className="border-t border-border bg-panel py-20 sm:py-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
              {t.faq.kicker}
            </p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,4vw,2.25rem)] leading-[1.12] font-extrabold tracking-[-0.03em] text-foreground">
              {t.faq.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {t.faq.subtitle}
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-3xl divide-y divide-border rounded-2xl border border-border bg-card px-6 sm:px-8">
            {t.faq.items.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-base font-bold text-foreground transition-colors hover:text-brand sm:text-lg">
                      {item.question}
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-panel text-foreground">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8. HIGH-CONTRAST DARK CTA BANNER                                  */}
      {/* ================================================================= */}
      <section id="contact" className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-[#191815] px-6 py-12 text-center text-[#f8f7f3] shadow-lg sm:px-12 sm:py-16 dark:bg-[#1f1e1b]">
            {/* Ambient Glow inside dark card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl"
            />

            <div className="relative z-10 mx-auto max-w-2xl space-y-5">
              <p className="text-[11px] font-bold tracking-[0.16em] text-indigo-300 uppercase">
                {t.ctaBanner.kicker}
              </p>
              <h2 className="text-[clamp(1.75rem,4.5vw,2.5rem)] leading-[1.12] font-extrabold tracking-[-0.03em] text-white">
                {t.ctaBanner.title}
              </h2>
              <p className="mx-auto max-w-lg text-base leading-relaxed text-[#f8f7f3]/75">
                {t.ctaBanner.desc}
              </p>

              <div className="flex flex-col items-center justify-center gap-3.5 pt-3 sm:flex-row">
                <a
                  href="https://wa.me/32470886024"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-400 sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.ctaBanner.whatsapp}</span>
                </a>

                <a
                  href="mailto:hello@ryzq.dev"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#f8f7f3] px-7 py-3.5 text-sm font-bold text-[#191815] transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-400 hover:text-white sm:w-auto"
                >
                  <Mail className="h-4 w-4" />
                  <span>{t.ctaBanner.email}</span>
                </a>
              </div>

              <p className="pt-2 text-xs text-[#f8f7f3]/55">
                {t.ctaBanner.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* FLOATING WHATSAPP QUICK ACTION                                    */}
      {/* ================================================================= */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.35 }}
        className="fixed right-5 bottom-5 z-40 print:hidden"
      >
        <a
          href="https://wa.me/32470886024"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Ryzq Digital"
          className="flex h-13 w-13 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_10px_28px_-6px_rgba(16,185,129,0.55)] transition-transform duration-200 hover:scale-105 hover:bg-emerald-400"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
      </motion.div>
    </main>
  );
}
