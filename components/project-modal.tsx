"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Images,
  Monitor,
  Smartphone,
  RotateCw,
} from "lucide-react";
import type { ProjectItem } from "@/lib/language-context";

type ModalLabels = {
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

type ProjectModalProps = {
  projects: ProjectItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
  onContact: () => void;
  labels: ModalLabels;
};

export function ProjectModal({
  projects,
  activeIndex,
  onClose,
  onSelectIndex,
  onContact,
  labels,
}: ProjectModalProps) {
  const [viewMode, setViewMode] = useState<"screenshots" | "demo">(
    "screenshots"
  );
  const [shotIndex, setShotIndex] = useState(0);
  const [viewportMode, setViewportMode] = useState<"desktop" | "mobile">(
    "desktop"
  );
  const [iframeKey, setIframeKey] = useState(0);

  const project = activeIndex !== null ? projects[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        const nextIdx = (activeIndex - 1 + projects.length) % projects.length;
        setViewMode("screenshots");
        setShotIndex(0);
        onSelectIndex(nextIdx);
      } else if (e.key === "ArrowRight") {
        const nextIdx = (activeIndex + 1) % projects.length;
        setViewMode("screenshots");
        setShotIndex(0);
        onSelectIndex(nextIdx);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, onClose, onSelectIndex, projects.length]);

  const handleSwitchProject = (nextIdx: number) => {
    setViewMode("screenshots");
    setShotIndex(0);
    setViewportMode("desktop");
    onSelectIndex(nextIdx);
  };

  return (
    <AnimatePresence>
      {project && activeIndex !== null && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-xs sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-panel/70 px-5 py-4 sm:px-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-md border border-border bg-card px-2.5 py-0.5 text-[11px] font-semibold text-brand">
                  {project.typeLabel}
                </span>
                <span className="rounded-md border border-border bg-card px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                  {project.scopeLabel}
                </span>
                {project.results && (
                  <span className="rounded-full bg-emerald-600/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    {project.results}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleSwitchProject(
                      (activeIndex - 1 + projects.length) % projects.length
                    )
                  }
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-foreground/30"
                  aria-label="Previous project"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSwitchProject((activeIndex + 1) % projects.length)
                  }
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-foreground/30"
                  aria-label="Next project"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-foreground text-background transition-colors hover:bg-brand hover:text-white"
                  aria-label={labels.closeLabel}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-6 sm:px-7 sm:py-7">
              {/* Title + Direct Link Row */}
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2
                    id="project-modal-title"
                    className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
                  >
                    {project.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {labels.clientLabel} :{" "}
                    <span className="font-semibold text-foreground">
                      {project.client}
                    </span>{" "}
                    · {labels.yearLabel} :{" "}
                    <span className="font-semibold text-foreground">
                      {project.year}
                    </span>
                  </p>
                </div>

                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-all hover:-translate-y-0.5 hover:bg-brand hover:text-white"
                >
                  <span>{labels.openLive}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              {/* Preview Controls: Captures vs Live Interactive Demo */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div
                  className="inline-flex rounded-full border border-border bg-panel p-1"
                  role="tablist"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === "screenshots"}
                    onClick={() => setViewMode("screenshots")}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      viewMode === "screenshots"
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Images className="h-3.5 w-3.5" />
                    <span>{labels.screenshotsTab}</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === "demo"}
                    onClick={() => setViewMode("demo")}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      viewMode === "demo"
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" />
                    <span>{labels.liveDemoTab}</span>
                  </button>
                </div>

                {viewMode === "demo" && (
                  <div className="flex items-center gap-2">
                    <div className="inline-flex rounded-full border border-border bg-panel p-0.5">
                      <button
                        type="button"
                        onClick={() => setViewportMode("desktop")}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          viewportMode === "desktop"
                            ? "bg-card text-foreground shadow-xs"
                            : "text-muted-foreground"
                        }`}
                      >
                        <Monitor className="h-3 w-3" />
                        <span>{labels.desktopView}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewportMode("mobile")}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          viewportMode === "mobile"
                            ? "bg-card text-foreground shadow-xs"
                            : "text-muted-foreground"
                        }`}
                      >
                        <Smartphone className="h-3 w-3" />
                        <span>{labels.mobileView}</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIframeKey((k) => k + 1)}
                      className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-border bg-panel text-muted-foreground transition-colors hover:text-foreground"
                      title="Reload preview"
                    >
                      <RotateCw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Preview Stage */}
              {viewMode === "screenshots" ? (
                <div className="mt-4 space-y-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-panel">
                    <Image
                      src={
                        project.screenshots[shotIndex]?.src || project.image
                      }
                      alt={`${project.name} — ${
                        project.screenshots[shotIndex]?.label || ""
                      }`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 960px"
                      className="object-cover object-top"
                    />
                  </div>

                  {/* Screenshot Caption & Switcher */}
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {project.screenshots[shotIndex]?.caption}
                    </p>
                    <div className="flex shrink-0 items-center gap-2">
                      {project.screenshots.map((shot, idx) => {
                        const isSelected = idx === shotIndex;
                        return (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() => setShotIndex(idx)}
                            className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                              isSelected
                                ? "border-brand bg-brand-soft text-brand"
                                : "border-border bg-panel text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            0{idx + 1} · {shot.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-4 space-y-2.5">
                  <div className="flex justify-center overflow-hidden rounded-xl border border-border bg-panel p-2 sm:p-3">
                    <div
                      className={`overflow-hidden rounded-lg border border-border bg-white shadow-sm transition-all duration-300 ${
                        viewportMode === "mobile"
                          ? "h-[520px] w-[390px] max-w-full"
                          : "h-[460px] w-full"
                      }`}
                    >
                      <iframe
                        key={`${project.slug}-${iframeKey}`}
                        src={project.demoUrl}
                        title={`${project.name} live preview`}
                        className="h-full w-full border-0"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <p className="text-center text-xs text-muted-foreground">
                    {labels.liveHint}
                  </p>
                </div>
              )}

              {/* Case Study Details Grid */}
              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-border pt-7 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                  <div>
                    <h3 className="text-[11px] font-bold tracking-[0.14em] text-brand uppercase">
                      {labels.overviewTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {project.overview}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[11px] font-bold tracking-[0.14em] text-brand uppercase">
                      {labels.architectureTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {project.architecture}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-border bg-panel/60 p-5 lg:col-span-5">
                  <div>
                    <h3 className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
                      {labels.highlightsTitle}
                    </h3>
                    <ul className="mt-3.5 space-y-2.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-snug text-foreground/90"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onContact}
                    className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-semibold text-background transition-all hover:bg-brand hover:text-white sm:text-sm"
                  >
                    <span>{labels.similarCta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
