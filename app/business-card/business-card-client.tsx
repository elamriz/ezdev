"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  Globe,
  Smartphone,
  Palette,
  Search,
  Globe2,
  Download,
  ArrowLeft,
  Printer,
} from "lucide-react";
import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { toPng } from "html-to-image";
import { useLanguage } from "@/lib/language-context";

export default function BusinessCardClient() {
  const { t } = useLanguage();
  const frontRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = async (
    ref: React.RefObject<HTMLDivElement | null>,
    filename: string
  ) => {
    if (ref.current === null) return;

    try {
      const dataUrl = await toPng(ref.current, {
        cacheBust: true,
        pixelRatio: 4,
        backgroundColor: "#ffffff",
        skipFonts: false,
      });

      const link = document.createElement("a");
      link.download = `${filename}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error("Download failed", err);
      alert(
        "Download failed. Please try 'Print / Save as PDF' instead while we refine this feature."
      );
    }
  };

  return (
    <main className="business-card-page hero-ambient relative flex min-h-screen w-full flex-col items-center justify-center px-5 py-14 sm:py-20">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 mb-12 flex flex-col items-center text-center print:hidden"
      >
        <Link
          href="/"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.businessCard.backHome}</span>
        </Link>
        <h1 className="text-[clamp(2rem,4.5vw,3rem)] leading-[1.1] font-extrabold tracking-[-0.03em] text-foreground">
          {t.businessCard.title}
        </h1>
        <p className="mt-2 text-base text-muted-foreground">
          {t.businessCard.subtitle}
        </p>
      </motion.div>

      {/* Cards Container */}
      <div className="relative z-10 flex flex-col items-center gap-12 lg:gap-14 print:gap-12">
        {/* ============================================ */}
        {/* FRONT CARD                                   */}
        {/* ============================================ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card-wrapper"
        >
          <div
            ref={frontRef}
            className="card-face card-front relative flex flex-col items-center justify-center overflow-hidden rounded-none border border-[#e8e8e8] bg-[#ffffff] shadow-[0_14px_50px_-16px_rgba(25,24,21,0.16)] print:rounded-none print:border-[#d4d4d4] print:shadow-none"
          >
            {/* Top gradient accent */}
            <div className="absolute top-0 right-0 left-0 h-[1.5px] bg-gradient-to-r from-[rgba(99,102,241,0.55)] via-[rgba(139,92,246,0.55)] to-[rgba(244,63,94,0.55)] print:from-[rgba(99,102,241,0.35)] print:via-[rgba(139,92,246,0.35)] print:to-[rgba(244,63,94,0.35)]" />
            {/* Bottom gradient accent */}
            <div className="absolute right-0 bottom-0 left-0 h-[1px] bg-gradient-to-r from-[rgba(99,102,241,0.25)] via-[rgba(139,92,246,0.25)] to-[rgba(244,63,94,0.25)] print:from-[rgba(99,102,241,0.15)] print:via-[rgba(139,92,246,0.15)] print:to-[rgba(244,63,94,0.15)]" />

            {/* Corner accents */}
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 print:top-3 print:left-3">
              <div className="h-[1px] w-5 bg-[#e0e0e0] print:bg-[#d4d4d4]" />
              <div className="-mt-[1px] h-5 w-[1px] bg-[#e0e0e0] print:bg-[#d4d4d4]" />
            </div>
            <div className="absolute top-3 right-3 flex flex-col items-end sm:top-4 sm:right-4 print:top-3 print:right-3">
              <div className="h-[1px] w-5 bg-[#e0e0e0] print:bg-[#d4d4d4]" />
              <div className="-mt-[1px] h-5 w-[1px] self-end bg-[#e0e0e0] print:bg-[#d4d4d4]" />
            </div>
            <div className="absolute bottom-3 left-3 flex flex-col sm:bottom-4 sm:left-4 print:bottom-3 print:left-3">
              <div className="h-5 w-[1px] bg-[#e0e0e0] print:bg-[#d4d4d4]" />
              <div className="h-[1px] w-5 bg-[#e0e0e0] print:bg-[#d4d4d4]" />
            </div>
            <div className="absolute right-3 bottom-3 flex flex-col items-end sm:right-4 sm:bottom-4 print:right-3 print:bottom-3">
              <div className="h-5 w-[1px] self-end bg-[#e0e0e0] print:bg-[#d4d4d4]" />
              <div className="h-[1px] w-5 bg-[#e0e0e0] print:bg-[#d4d4d4]" />
            </div>

            {/* Centered brand block */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="relative mb-2 h-8 w-16 sm:h-10 sm:w-20 print:h-10 print:w-20">
                <Image
                  src="/logo.png"
                  alt="RYZQ Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              <h2 className="text-[22px] leading-none font-black tracking-[0.04em] text-[#111111] sm:text-[26px] print:text-[22px] print:text-[#111111]">
                RYZQ
              </h2>

              <span className="mt-0.5 text-[11px] font-light tracking-[0.45em] text-[#6366f1] uppercase sm:text-[13px] print:text-[13px] print:text-[#6366f1]">
                DIGITAL
              </span>
            </div>

            <div className="relative z-10 mt-3 mb-1 flex items-center gap-2">
              <div className="h-[0.5px] w-6 bg-gradient-to-r from-transparent to-[#d4d4d4]" />
              <div className="h-[3px] w-[3px] rounded-full bg-[#6366f1] opacity-40" />
              <div className="h-[0.5px] w-6 bg-gradient-to-l from-transparent to-[#d4d4d4]" />
            </div>

            <span className="relative z-10 mt-1 text-[9px] tracking-wide text-[#888888] italic sm:text-[10px] print:text-[10px] print:text-[#888888]">
              Your vision, our code.
            </span>

            <div className="absolute bottom-3.5 flex flex-col items-center gap-1.5 sm:bottom-5 print:bottom-3.5">
              <span className="text-[7.5px] font-light tracking-[0.3em] text-[#c0c0c0] uppercase sm:text-[8.5px] print:text-[7.5px] print:text-[#b0b0b0]">
                www.ryzq.dev
              </span>
              <div className="flex items-center gap-[3px]">
                <div className="h-[2px] w-[2px] rounded-full bg-[#6366f1] opacity-25" />
                <div className="h-[2px] w-[2px] rounded-full bg-[#8b5cf6] opacity-25" />
                <div className="h-[2px] w-[2px] rounded-full bg-[#f43f5e] opacity-25" />
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-3 print:hidden">
            <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              {t.businessCard.front}
            </p>
            <button
              type="button"
              onClick={() => handleDownload(frontRef, "RYZQ-Digital-Card-Front")}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-brand hover:text-brand"
              title="Download PNG"
            >
              <Download className="h-3.5 w-3.5" />
              <span>PNG</span>
            </button>
          </div>
        </motion.div>

        {/* ============================================ */}
        {/* BACK CARD                                    */}
        {/* ============================================ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="card-wrapper"
        >
          <div
            ref={backRef}
            className="card-face card-back relative flex flex-row overflow-hidden rounded-none border border-[#e8e8e8] bg-[#ffffff] shadow-[0_14px_50px_-16px_rgba(25,24,21,0.16)] print:rounded-none print:border-[#d4d4d4] print:shadow-none"
          >
            {/* Left accent bar */}
            <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-gradient-to-b from-[#6366f1] via-[#8b5cf6] to-[#f43f5e] print:from-[#6366f1] print:via-[#8b5cf6] print:to-[#f43f5e]" />

            {/* Top-right dotted pattern */}
            <div className="absolute top-3 right-3 opacity-[0.12] sm:top-4 sm:right-4 print:top-3 print:right-3 print:opacity-[0.08]">
              <div className="grid grid-cols-3 gap-[3px]">
                {[...Array(9)].map((_, i) => (
                  <div
                    key={i}
                    className="h-[2px] w-[2px] rounded-full bg-[#6366f1]"
                  />
                ))}
              </div>
            </div>

            {/* Left Section: Name & Contact */}
            <div className="relative z-10 flex flex-1 flex-col justify-start pt-4 pr-3 pb-7 pl-5 sm:pt-6 sm:pr-4 sm:pb-9 sm:pl-8 print:pt-4 print:pr-3 print:pb-7 print:pl-6">
              <div className="mb-3 sm:mb-4 print:mb-3">
                <h3 className="text-[14px] leading-none font-extrabold tracking-tight whitespace-nowrap text-[#111111] sm:text-[17px] print:text-[15.5px] print:text-[#111111]">
                  Zakariyae El Amri
                </h3>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="h-[1.5px] w-3.5 rounded-full bg-gradient-to-r from-[#6366f1] to-[#8b5cf6]" />
                  <p className="text-[8px] font-semibold tracking-[0.15em] text-[#6366f1] uppercase sm:text-[10px] print:text-[9px] print:text-[#6366f1]">
                    Founder
                  </p>
                </div>
              </div>

              <div className="space-y-1.5 sm:space-y-2 print:space-y-1.5">
                {[
                  { icon: Phone, text: "+32 470 88 60 24", color: "#10b981" },
                  { icon: Mail, text: "hello@ryzq.dev", color: "#f43f5e" },
                  { icon: Globe, text: "www.ryzq.dev", color: "#6366f1" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <item.icon
                      className="h-3.5 w-3.5 flex-shrink-0 sm:h-4 sm:w-4 print:h-3.5 print:w-3.5"
                      style={{ color: item.color }}
                    />
                    <span className="text-[10px] font-medium tracking-wide text-[#404040] sm:text-[11.5px] print:text-[10.5px]">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-2.5 flex items-center gap-[4px] sm:mt-3.5 print:mt-2.5">
                <div className="h-[1px] w-5 bg-gradient-to-r from-[#6366f1] to-transparent opacity-30" />
                <div className="h-[2.5px] w-[2.5px] rounded-full bg-[#8b5cf6] opacity-30" />
              </div>
            </div>

            <div className="relative z-10 mt-4 mb-7 w-[1px] bg-[#ebebeb] sm:mt-5 sm:mb-9 print:mt-4 print:mb-7 print:bg-[#e5e5e5]" />

            {/* Right Section: Services */}
            <div
              className="relative z-10 flex flex-col justify-center pt-4 pr-4 pb-7 pl-4 sm:pt-6 sm:pr-5 sm:pb-9 sm:pl-6 print:pt-4 print:pr-4 print:pb-7 print:pl-4"
              style={{ minWidth: "35%" }}
            >
              <h4 className="mb-2 text-[8px] font-bold tracking-[0.25em] text-[#b0b0b0] uppercase sm:mb-3 sm:text-[10px] print:mb-2 print:text-[9px] print:text-[#b0b0b0]">
                Services
              </h4>
              <div className="space-y-2.5 sm:space-y-3 print:space-y-2.5">
                {[
                  { icon: Globe2, label: "Web", color: "#6366f1" },
                  { icon: Smartphone, label: "App", color: "#f43f5e" },
                  { icon: Palette, label: "Design", color: "#8b5cf6" },
                  { icon: Search, label: "SEO", color: "#f59e0b" },
                ].map((service, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div
                      className="flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded-[5px] sm:h-[20px] sm:w-[20px] print:h-[20px] print:w-[20px]"
                      style={{ backgroundColor: `${service.color}12` }}
                    >
                      <service.icon
                        className="h-3 w-3 sm:h-3.5 sm:w-3.5 print:h-3.5 print:w-3.5"
                        style={{ color: service.color }}
                      />
                    </div>
                    <span className="text-[12px] font-bold text-[#1a1a1a] sm:text-[13px] print:text-[13px] print:text-[#1a1a1a]">
                      {service.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute right-0 bottom-0 left-[3px] h-[2px] bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#f43f5e] opacity-20 print:opacity-15" />
          </div>

          <div className="mt-4 flex items-center justify-center gap-3 print:hidden">
            <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              {t.businessCard.back}
            </p>
            <button
              type="button"
              onClick={() => handleDownload(backRef, "RYZQ-Digital-Card-Back")}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-brand hover:text-brand"
              title="Download PNG"
            >
              <Download className="h-3.5 w-3.5" />
              <span>PNG</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Print Button */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.3 }}
        className="relative z-10 mt-12 print:hidden"
      >
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand hover:text-white"
        >
          <Printer className="h-4 w-4" />
          <span>{t.businessCard.printBtn}</span>
        </button>
      </motion.div>

      <style jsx global>{`
        .card-wrapper {
          width: 100%;
          max-width: 420px;
        }

        .card-face {
          width: 100%;
          aspect-ratio: 3.5 / 2;
        }

        @media (max-width: 480px) {
          .card-wrapper {
            max-width: 340px;
          }
        }

        @media print {
          @page {
            margin: 0.4in;
            size: portrait;
          }

          html,
          body {
            background: white !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
            color-adjust: exact;
          }

          .dark {
            --background: #ffffff !important;
            --foreground: #171717 !important;
          }

          .business-card-page {
            min-height: auto !important;
            padding: 0 !important;
            background: white !important;
          }

          .card-wrapper {
            max-width: 3.5in !important;
            width: 3.5in !important;
            page-break-inside: avoid;
          }

          .card-face {
            width: 3.5in !important;
            height: 2in !important;
            aspect-ratio: unset !important;
            border-radius: 0 !important;
          }

          .print\\:hidden {
            display: none !important;
          }

          .print\\:shadow-none {
            box-shadow: none !important;
          }

          .print\\:rounded-none {
            border-radius: 0 !important;
          }
        }
      `}</style>
    </main>
  );
}
