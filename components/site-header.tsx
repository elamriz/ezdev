"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/lib/language-context";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const emptySubscribe = () => () => {};

export function SiteHeader() {
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const pathname = usePathname();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  const setMobileOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    setOpenForPath((prev) => {
      const current = prev === pathname;
      const next = typeof open === "function" ? open(current) : open;
      return next ? pathname : null;
    });
  };

  const toggleTheme = () => {
    if (theme === "system") {
      setTheme(resolvedTheme === "dark" ? "light" : "dark");
    } else {
      setTheme(resolvedTheme === "dark" ? "light" : "dark");
    }
  };

  const isDark = mounted && resolvedTheme === "dark";

  const navLinks = [
    { label: t.menu.services, href: "/#services" },
    { label: t.menu.projects, href: "/#projects" },
    { label: t.menu.local, href: "/#studio" },
    { label: t.menu.blog, href: "/blog" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/80 backdrop-blur-md transition-colors duration-300 print:hidden">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-5 sm:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="Ryzq Digital Home"
        >
          <Image
            src="/logo.png"
            alt="Ryzq Digital"
            width={120}
            height={62}
            className="h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-105 dark:invert dark:brightness-0 dark:contrast-200"
            priority
          />
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-extrabold tracking-tight text-foreground">
              RYZQ
            </span>
            <span className="hidden text-[10px] font-semibold tracking-[0.22em] text-muted-foreground uppercase lg:inline">
              Digital
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-4 lg:gap-6 md:flex" aria-label="Main navigation">
          {navLinks.map((item) => {
            const isActive =
              item.href === "/blog" && pathname?.startsWith("/blog");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[15px] font-medium transition-colors ${
                  isActive
                    ? "text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="h-4 w-px bg-border" aria-hidden="true" />

          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <button
              type="button"
              onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
              className="inline-flex h-8 items-center justify-center rounded-lg border border-border bg-panel px-2.5 text-xs font-bold tracking-wider text-foreground transition-colors hover:border-foreground/30"
              aria-label="Toggle language"
            >
              {language === "fr" ? "FR" : "EN"}
            </button>

            {/* Theme Switcher */}
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-panel text-foreground transition-colors hover:border-foreground/30"
              aria-label="Toggle theme"
            >
              {mounted ? (
                isDark ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )
              ) : (
                <Moon className="h-4 w-4 opacity-50" />
              )}
            </button>
          </div>

          {/* Primary Header CTA */}
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand hover:text-white"
          >
            <span>{t.menu.contact}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
            className="inline-flex h-8 items-center justify-center rounded-lg border border-border bg-panel px-2.5 text-xs font-bold text-foreground"
            aria-label="Toggle language"
          >
            {language === "fr" ? "FR" : "EN"}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-panel text-foreground"
            aria-label="Toggle theme"
          >
            {mounted && isDark ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-lg md:hidden"
          >
            <div className="mx-auto flex max-w-[1120px] flex-col gap-1 px-5 py-4">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-foreground hover:bg-panel"
              >
                {t.menu.home}
              </Link>
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-base font-medium text-foreground hover:bg-panel"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/business-card"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-muted-foreground hover:bg-panel hover:text-foreground"
              >
                {t.footer.businessCard}
              </Link>
              <div className="pt-2">
                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-colors hover:bg-brand hover:text-white"
                >
                  <span>{t.menu.contact}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
