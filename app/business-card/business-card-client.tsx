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
    ArrowRight
} from "lucide-react";
import React, { useRef } from "react";
import Image from "next/image";
import { toPng } from 'html-to-image';
import { ShinyButton } from "@/components/ui/shiny-button";
import { cn } from "@/lib/utils";

// Elegant background shape (animated, for page only)
function ElegantShape({
    className,
    delay = 0,
    width = 400,
    height = 100,
    rotate = 0,
    gradient = "from-foreground/[0.08]",
}: {
    className?: string;
    delay?: number;
    width?: number;
    height?: number;
    rotate?: number;
    gradient?: string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: -150, rotate: rotate - 15 }}
            animate={{ opacity: 1, y: 0, rotate: rotate }}
            transition={{
                duration: 2.4,
                delay,
                ease: [0.23, 0.86, 0.39, 0.96],
                opacity: { duration: 1.2 },
            }}
            className={cn("absolute", className)}
        >
            <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                style={{ width, height }}
                className="relative"
            >
                <div
                    className={cn(
                        "absolute inset-0 rounded-full",
                        "bg-gradient-to-r to-transparent",
                        gradient,
                        "backdrop-blur-[2px] border-2 border-foreground/[0.15]",
                        "shadow-[0_8px_32px_0_rgba(128,128,128,0.1)]",
                        "after:absolute after:inset-0 after:rounded-full",
                        "after:bg-[radial-gradient(circle_at_50%_50%,rgba(128,128,128,0.15),transparent_70%)]"
                    )}
                />
            </motion.div>
        </motion.div>
    );
}

export default function BusinessCardClient() {
    const frontRef = useRef<HTMLDivElement>(null);
    const backRef = useRef<HTMLDivElement>(null);

    const handlePrint = () => {
        window.print();
    };

    const handleDownload = async (ref: React.RefObject<HTMLDivElement | null>, filename: string) => {
        if (ref.current === null) return;

        try {
            const dataUrl = await toPng(ref.current, {
                cacheBust: true,
                pixelRatio: 4,
                backgroundColor: '#ffffff',
                skipFonts: false,
            });

            const link = document.createElement('a');
            link.download = `${filename}.png`;
            link.href = dataUrl;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (err) {
            console.error('Download failed', err);
            alert("Download failed. Please try 'Print / Save as PDF' instead while we refine this feature.");
        }
    };

    const fadeUpVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: { duration: 1, delay: 0.3 + i * 0.15, ease: [0.25, 0.4, 0.25, 1] as const },
        }),
    };

    return (
        <main className="business-card-page relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-background py-12 px-4 shadow-none">

            {/* Background gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.05] via-transparent to-rose-500/[0.05] blur-3xl pointer-events-none print:hidden" />

            {/* Elegant shapes (page background, hidden on print) */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none print:hidden">
                <ElegantShape delay={0.3} width={500} height={120} rotate={12} gradient="from-indigo-500/[0.15]" className="left-[-15%] top-[10%]" />
                <ElegantShape delay={0.5} width={400} height={100} rotate={-15} gradient="from-rose-500/[0.15]" className="right-[-10%] bottom-[15%]" />
                <ElegantShape delay={0.4} width={250} height={70} rotate={-8} gradient="from-violet-500/[0.15]" className="left-[5%] bottom-[5%]" />
                <ElegantShape delay={0.6} width={180} height={50} rotate={20} gradient="from-amber-500/[0.15]" className="right-[10%] top-[8%]" />
            </div>

            {/* Top/Bottom gradient fade */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/80 pointer-events-none print:hidden" />

            {/* Page Header */}
            <motion.div
                custom={0}
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                className="relative z-10 text-center mb-12 print:hidden"
            >
                <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-2">
                    Business Card
                </h1>
                <p className="text-foreground/50 text-lg tracking-wide">Front • Back — Print Ready</p>
            </motion.div>

            {/* Cards Container */}
            <div className="relative z-10 flex flex-col gap-14 lg:gap-16 items-center print:gap-12">

                {/* ============================================ */}
                {/* FRONT CARD — Ultra-minimal                   */}
                {/* ============================================ */}
                <motion.div
                    custom={1}
                    variants={fadeUpVariants}
                    initial="hidden"
                    animate="visible"
                    className="card-wrapper"
                >
                    <div ref={frontRef} className="card-face card-front relative overflow-hidden flex flex-col items-center justify-center bg-[#ffffff] border border-[#e8e8e8] rounded-none shadow-[0_8px_60px_-12px_rgba(0,0,0,0.08)] print:shadow-none print:rounded-none print:border-[#d4d4d4]">

                        {/* Subtle top gradient accent — thin elegant line */}
                        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[rgba(99,102,241,0.5)] via-[rgba(139,92,246,0.5)] to-[rgba(244,63,94,0.5)] print:from-[rgba(99,102,241,0.35)] print:via-[rgba(139,92,246,0.35)] print:to-[rgba(244,63,94,0.35)]" />
                        {/* Bottom gradient accent — matching top */}
                        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-[rgba(99,102,241,0.25)] via-[rgba(139,92,246,0.25)] to-[rgba(244,63,94,0.25)] print:from-[rgba(99,102,241,0.15)] print:via-[rgba(139,92,246,0.15)] print:to-[rgba(244,63,94,0.15)]" />

                        {/* Soft radial glow behind brand */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.04)_0%,transparent_70%)] print:hidden" />

                        {/* Corner design accents — top-left */}
                        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 print:top-3 print:left-3">
                            <div className="w-5 h-[1px] bg-[#e0e0e0] print:bg-[#d4d4d4]" />
                            <div className="w-[1px] h-5 bg-[#e0e0e0] print:bg-[#d4d4d4] -mt-[1px]" />
                        </div>
                        {/* Corner design accents — top-right */}
                        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 print:top-3 print:right-3 flex flex-col items-end">
                            <div className="w-5 h-[1px] bg-[#e0e0e0] print:bg-[#d4d4d4]" />
                            <div className="w-[1px] h-5 bg-[#e0e0e0] print:bg-[#d4d4d4] -mt-[1px] self-end" />
                        </div>
                        {/* Corner design accents — bottom-left */}
                        <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 print:bottom-3 print:left-3 flex flex-col">
                            <div className="w-[1px] h-5 bg-[#e0e0e0] print:bg-[#d4d4d4]" />
                            <div className="w-5 h-[1px] bg-[#e0e0e0] print:bg-[#d4d4d4]" />
                        </div>
                        {/* Corner design accents — bottom-right */}
                        <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 print:bottom-3 print:right-3 flex flex-col items-end">
                            <div className="w-[1px] h-5 bg-[#e0e0e0] print:bg-[#d4d4d4] self-end" />
                            <div className="w-5 h-[1px] bg-[#e0e0e0] print:bg-[#d4d4d4]" />
                        </div>

                        {/* Centered brand block */}
                        <div className="relative z-10 flex flex-col items-center">
                            {/* Logo */}
                            <div className="relative w-16 h-8 sm:w-20 sm:h-10 print:w-20 print:h-10 mb-2">
                                <Image
                                    src="/logo.png"
                                    alt="RYZQ Logo"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>

                            {/* Brand name */}
                            <h2 className="text-[22px] sm:text-[26px] font-black tracking-[0.04em] text-[#111111] print:text-[22px] print:text-[#111111] leading-none">
                                RYZQ
                            </h2>

                            {/* "DIGITAL" tagline — prominent */}
                            <span className="text-[11px] sm:text-[13px] font-light tracking-[0.45em] uppercase text-[#6366f1] print:text-[#6366f1] print:text-[13px] mt-0.5">
                                DIGITAL
                            </span>
                        </div>

                        {/* Decorative line separator */}
                        <div className="relative z-10 flex items-center gap-2 mt-3 mb-1">
                            <div className="w-6 h-[0.5px] bg-gradient-to-r from-transparent to-[#d4d4d4]" />
                            <div className="w-[3px] h-[3px] rounded-full bg-[#6366f1] opacity-40" />
                            <div className="w-6 h-[0.5px] bg-gradient-to-l from-transparent to-[#d4d4d4]" />
                        </div>

                        {/* Slogan */}
                        <span className="relative z-10 text-[9px] sm:text-[10px] italic text-[#888888] tracking-wide print:text-[#888888] print:text-[10px] mt-1">
                            Your vision, our code.
                        </span>

                        {/* Bottom: minimal URL with decorative dots */}
                        <div className="absolute bottom-3.5 sm:bottom-5 print:bottom-3.5 flex flex-col items-center gap-1.5">
                            <span className="text-[7.5px] sm:text-[8.5px] tracking-[0.3em] text-[#c0c0c0] font-light print:text-[#b0b0b0] print:text-[7.5px] uppercase">
                                www.ryzq.dev
                            </span>
                            <div className="flex items-center gap-[3px]">
                                <div className="w-[2px] h-[2px] rounded-full bg-[#6366f1] opacity-25" />
                                <div className="w-[2px] h-[2px] rounded-full bg-[#8b5cf6] opacity-25" />
                                <div className="w-[2px] h-[2px] rounded-full bg-[#f43f5e] opacity-25" />
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center justify-center gap-3 mt-4 print:hidden">
                        <p className="text-xs tracking-[0.2em] text-foreground/40 uppercase font-medium">
                            Front
                        </p>
                        <button
                            onClick={() => handleDownload(frontRef, 'RYZQ-Digital-Card-Front')}
                            className="p-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:text-indigo-500 transition-colors"
                            title="Download PNG"
                        >
                            <Download className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </motion.div>

                {/* ============================================ */}
                {/* BACK CARD — Professional redesign             */}
                {/* ============================================ */}
                <motion.div
                    custom={2}
                    variants={fadeUpVariants}
                    initial="hidden"
                    animate="visible"
                    className="card-wrapper"
                >
                    <div ref={backRef} className="card-face card-back relative overflow-hidden flex flex-row bg-[#ffffff] border border-[#e8e8e8] rounded-none shadow-[0_8px_60px_-12px_rgba(0,0,0,0.08)] print:shadow-none print:rounded-none print:border-[#d4d4d4]">

                        {/* Left accent bar */}
                        <div className="absolute top-0 left-0 bottom-0 w-[3px] bg-gradient-to-b from-[#6366f1] via-[#8b5cf6] to-[#f43f5e] print:from-[#6366f1] print:via-[#8b5cf6] print:to-[#f43f5e]" />

                        {/* Top-right geometric accent — subtle dotted pattern */}
                        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 print:top-3 print:right-3 opacity-[0.12] print:opacity-[0.08]">
                            <div className="grid grid-cols-3 gap-[3px]">
                                {[...Array(9)].map((_, i) => (
                                    <div key={i} className="w-[2px] h-[2px] rounded-full bg-[#6366f1]" />
                                ))}
                            </div>
                        </div>

                        {/* Left Section: Name & Contact */}
                        <div className="relative z-10 flex-1 flex flex-col justify-start pl-5 sm:pl-8 pr-3 sm:pr-4 pt-4 sm:pt-6 pb-7 sm:pb-9 print:pl-6 print:pr-3 print:pt-4 print:pb-7">
                            {/* Name & Title */}
                            <div className="mb-3 sm:mb-4 print:mb-3">
                                <h3 className="text-[14px] sm:text-[17px] font-extrabold tracking-tight text-[#111111] leading-none print:text-[15.5px] print:text-[#111111] whitespace-nowrap">
                                    Zakariyae El Amri
                                </h3>
                                <div className="flex items-center gap-2 mt-1.5">
                                    <div className="w-3.5 h-[1.5px] bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] rounded-full" />
                                    <p className="text-[8px] sm:text-[10px] font-semibold tracking-[0.15em] uppercase text-[#6366f1] print:text-[9px] print:text-[#6366f1]">
                                        Founder
                                    </p>
                                </div>
                            </div>

                            {/* Contact Details */}
                            <div className="space-y-1.5 sm:space-y-2 print:space-y-1.5">
                                {[
                                    { icon: Phone, text: "+32 470 88 60 24", color: "#10b981" },
                                    { icon: Mail, text: "hello@ryzq.dev", color: "#f43f5e" },
                                    { icon: Globe, text: "www.ryzq.dev", color: "#6366f1" },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-2.5">
                                        <item.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 print:w-3.5 print:h-3.5 flex-shrink-0" style={{ color: item.color }} />
                                        <span className="text-[10px] sm:text-[11.5px] print:text-[10.5px] text-[#404040] tracking-wide font-medium">{item.text}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Small decorative accent under contacts */}
                            <div className="flex items-center gap-[4px] mt-2.5 sm:mt-3.5 print:mt-2.5">
                                <div className="w-5 h-[1px] bg-gradient-to-r from-[#6366f1] to-transparent opacity-30" />
                                <div className="w-[2.5px] h-[2.5px] rounded-full bg-[#8b5cf6] opacity-30" />
                            </div>
                        </div>

                        {/* Vertical Divider — subtle */}
                        <div className="relative z-10 w-[1px] mt-4 mb-7 sm:mt-5 sm:mb-9 bg-[#ebebeb] print:bg-[#e5e5e5] print:mt-4 print:mb-7" />

                        {/* Right Section: Services */}
                        <div className="relative z-10 flex flex-col justify-center pl-4 sm:pl-6 pr-4 sm:pr-5 pt-4 sm:pt-6 pb-7 sm:pb-9 print:pl-4 print:pr-4 print:pt-4 print:pb-7" style={{ minWidth: '35%' }}>
                            {/* Services header */}
                            <h4 className="text-[8px] sm:text-[10px] font-bold tracking-[0.25em] uppercase text-[#b0b0b0] mb-2 sm:mb-3 print:text-[#b0b0b0] print:text-[9px] print:mb-2">
                                Services
                            </h4>
                            {/* Services list */}
                            <div className="space-y-2.5 sm:space-y-3 print:space-y-2.5">
                                {[
                                    { icon: Globe2, label: "Web", color: "#6366f1" },
                                    { icon: Smartphone, label: "App", color: "#f43f5e" },
                                    { icon: Palette, label: "Design", color: "#8b5cf6" },
                                    { icon: Search, label: "SEO", color: "#f59e0b" },
                                ].map((service, i) => (
                                    <div key={i} className="flex items-center gap-2">
                                        <div
                                            className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] rounded-[5px] flex items-center justify-center flex-shrink-0 print:w-[20px] print:h-[20px]"
                                            style={{ backgroundColor: `${service.color}12` }}
                                        >
                                            <service.icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 print:w-3.5 print:h-3.5" style={{ color: service.color }} />
                                        </div>
                                        <span className="text-[12px] sm:text-[13px] font-bold text-[#1a1a1a] print:text-[#1a1a1a] print:text-[13px]">{service.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Bottom bar: decorative accent */}
                        <div className="absolute bottom-0 left-[3px] right-0 h-[2px] bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#f43f5e] opacity-20 print:opacity-15" />
                    </div>
                    <div className="flex items-center justify-center gap-3 mt-4 print:hidden">
                        <p className="text-xs tracking-[0.2em] text-foreground/40 uppercase font-medium">
                            Back
                        </p>
                        <button
                            onClick={() => handleDownload(backRef, 'RYZQ-Digital-Card-Back')}
                            className="p-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:text-indigo-500 transition-colors"
                            title="Download PNG"
                        >
                            <Download className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Print Button */}
            <motion.div
                custom={3}
                variants={fadeUpVariants}
                initial="hidden"
                animate="visible"
                className="relative z-10 mt-14 print:hidden"
            >
                <ShinyButton onClick={handlePrint}>
                    Print / Save as PDF
                </ShinyButton>
            </motion.div>

            {/* Print + Card Sizing Styles */}
            <style jsx global>{`
        /* Card dimensions — standard business card: 3.5 × 2 inches */
        .card-wrapper {
          width: 100%;
          max-width: 420px;
        }

        .card-face {
          width: 100%;
          aspect-ratio: 3.5 / 2;
        }

        /* Responsive scaling for smaller screens */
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

          html, body {
            background: white !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
            color-adjust: exact;
          }

          /* Force light mode for print */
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

          .print\\:border-neutral-300 {
            border-color: #d4d4d4 !important;
          }
        }
      `}</style>
        </main>
    );
}
