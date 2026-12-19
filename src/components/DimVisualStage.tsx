"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, ArrowUpRight } from "lucide-react";

export interface VisualSlide {
  id: string;
  src: string;
  alt: string;
  keyword: string;
  tag: string;
  theme: "light" | "dark";
}

/**
 * Bright, Luminous Theme 2 (Pure White 3D Glass) + Radiant Theme 4 (Luminous Crystal) Series
 * Leads with crisp, airy light visuals so the top of every page stays bright and premium.
 */
export const DIM_THEME_SLIDES: VisualSlide[] = [
  {
    id: "t2-hero",
    src: "/images/hero-dim-3d.jpg",
    alt: "DIM — Architecture 3D Verre & Lumière",
    keyword: "CRÉER.",
    tag: "DESIGN · 3D",
    theme: "light",
  },
  {
    id: "t2-web",
    src: "/images/services-web-3d.jpg",
    alt: "DIM — Solutions Web & Interfaces en Verre",
    keyword: "WEB.",
    tag: "SOLUTIONS",
    theme: "light",
  },
  {
    id: "t2-growth",
    src: "/images/services-growth-3d.jpg",
    alt: "DIM — Acquisition & Croissance Prismatique",
    keyword: "ACQUÉRIR.",
    tag: "ADS · VENTE",
    theme: "light",
  },
  {
    id: "t2-vision",
    src: "/images/about-vision-3d.jpg",
    alt: "DIM — Optique de Précision & Vision",
    keyword: "VISION.",
    tag: "STRATÉGIE",
    theme: "light",
  },
  {
    id: "t2-cluster",
    src: "/images/hero-glass-cluster.jpg",
    alt: "DIM — Prisme & Clarté Digitale",
    keyword: "DOMINER.",
    tag: "PRÉCISION",
    theme: "light",
  },
  {
    id: "t4-crystal",
    src: "/images/cta-dim-dark.jpg",
    alt: "DIM — Futurisme IA & Énergie Digitale",
    keyword: "ÉNERGIE.",
    tag: "IA · IMPACT",
    theme: "dark",
  },
];

interface DimVisualStageProps {
  slides?: VisualSlide[];
  initialIndex?: number;
  activeSlideId?: string;
  intervalMs?: number;
  variant?: "cinema" | "banner";
  className?: string;
  reactToGlobalClicks?: boolean;
  onActionClick?: () => void;
}

/**
 * Full-width Luminous Creative Visual Stage:
 * - Bright, airy framing with zero heavy dark curtains
 * - 3D subtle mouse tilt parallax + floating glass thumbnail dock
 * - Smooth continuous loop + kinetic surge & prismatic flash on every click
 */
export function DimVisualStage({
  slides = DIM_THEME_SLIDES,
  initialIndex = 0,
  activeSlideId,
  intervalMs = 4600,
  variant = "cinema",
  className = "",
  reactToGlobalClicks = true,
  onActionClick,
}: DimVisualStageProps) {
  const [index, setIndex] = useState(initialIndex % slides.length);
  const [pulseCount, setPulseCount] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!activeSlideId) return;
    const found = slides.findIndex((s) => s.id === activeSlideId);
    if (found !== -1) {
      setIndex(found);
      setPulseCount((c) => c + 1);
    }
  }, [activeSlideId, slides]);

  const advance = useCallback(() => {
    setIndex((prev) => (prev + 1) % slides.length);
    setPulseCount((c) => c + 1);
  }, [slides.length]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [slides.length, intervalMs, pulseCount]);

  useEffect(() => {
    if (!reactToGlobalClicks) return;
    const handleGlobalClick = (evt: Event) => {
      const detail = (evt as CustomEvent).detail;
      if (detail?.isInteractive) {
        setPulseCount((c) => c + 1);
        setIndex((prev) => (prev + 1) % slides.length);
      }
    };
    window.addEventListener("dim:click-pulse", handleGlobalClick);
    return () => window.removeEventListener("dim:click-pulse", handleGlobalClick);
  }, [reactToGlobalClicks, slides.length]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 3.5, y: nx * 4.5 });
  };

  const current = slides[index] || slides[0];
  const isDark = current.theme === "dark";
  const heightClass =
    variant === "cinema"
      ? "min-h-[340px] sm:min-h-[470px] lg:min-h-[550px]"
      : "min-h-[240px] sm:min-h-[320px] lg:min-h-[370px]";

  return (
    <motion.div
      ref={containerRef}
      data-dim-stage="true"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      onClick={(e) => {
        e.stopPropagation();
        advance();
      }}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        scale: 1,
      }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
      style={{ perspective: 1200, transformStyle: "preserve-3d" }}
      className={`group relative w-full ${heightClass} rounded-[28px] sm:rounded-[40px] overflow-hidden cursor-pointer select-none border transition-all duration-700 ${
        isDark
          ? "bg-[#09090B] border-[#272733] shadow-[0_30px_80px_-28px_rgba(20,50,255,0.42),0_18px_46px_-22px_rgba(242,0,166,0.34)]"
          : "bg-white border-[#E4E4E7] shadow-[0_26px_70px_-28px_rgba(9,9,11,0.14)]"
      } ${className}`}
    >
      {/* Full-bleed crossfading & gently breathing 3D visual — crisp & bright */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={current.src}
            alt={current.alt}
            className={`w-full h-full object-cover animate-dim-drift ${
              isDark
                ? "brightness-[1.22] contrast-[1.05] saturate-[1.12]"
                : "brightness-[1.04] contrast-[1.02]"
            }`}
          />
        </motion.div>
      </AnimatePresence>

      {/* Ultra-light bottom veil ONLY for crisp legibility — zero dark top curtain */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-36 sm:h-44 transition-opacity duration-500 ${
          isDark
            ? "bg-gradient-to-t from-[#09090B]/75 via-[#09090B]/20 to-transparent"
            : "bg-gradient-to-t from-white/85 via-white/35 to-transparent"
        }`}
      />

      {/* Click-reactive prismatic glow sweep */}
      <motion.div
        key={`flash-${pulseCount}`}
        initial={{ opacity: 0.7, scale: 0.97 }}
        animate={{ opacity: 0, scale: 1.03 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 rounded-[28px] sm:rounded-[40px] ring-2 ring-inset ring-[#8F12E6]/60"
      />

      {/* Top minimal pill — light glass on bright slides, dark glass on crystal slide (no numbers) */}
      <div className="absolute top-4 sm:top-6 left-4 sm:left-7 right-4 sm:right-7 z-10 flex items-center justify-between gap-3">
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full backdrop-blur-xl border transition-colors duration-500 ${
            isDark
              ? "bg-white/15 border-white/25 text-white"
              : "bg-white/85 border-[#E4E4E7] text-[#09090B] shadow-sm"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#F200A6]" />
          <span className="font-heading font-bold text-[10px] sm:text-xs uppercase tracking-[0.2em]">
            {current.tag}
          </span>
        </div>
      </div>

      {/* Bottom creative dock: 1 monumental word + floating interactive glass thumbnails */}
      <div className="absolute bottom-5 sm:bottom-7 left-4 sm:left-7 right-4 sm:right-7 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex items-end gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.keyword}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <span
                className={`font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] leading-none transition-colors duration-500 ${
                  isDark
                    ? "text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]"
                    : "text-[#09090B]"
                }`}
              >
                {current.keyword}
              </span>
            </motion.div>
          </AnimatePresence>

          {onActionClick && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onActionClick();
              }}
              className={`mb-1 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 shrink-0 ${
                isDark
                  ? "bg-white text-[#09090B] hover:dim-gradient-bg hover:text-white"
                  : "bg-[#09090B] text-white hover:dim-gradient-bg"
              }`}
              aria-label="Démarrer un projet"
            >
              <ArrowUpRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Floating glass visual filmstrip selector */}
        <div
          onClick={(e) => e.stopPropagation()}
          className={`flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl backdrop-blur-xl border overflow-x-auto scrollbar-none max-w-full transition-colors duration-500 ${
            isDark
              ? "bg-white/15 border-white/25"
              : "bg-white/85 border-[#E4E4E7] shadow-md"
          }`}
        >
          {slides.map((s, i) => {
            const active = i === index;
            return (
              <button
                key={s.id}
                type="button"
                aria-label={s.alt}
                onClick={() => {
                  setIndex(i);
                  setPulseCount((c) => c + 1);
                }}
                className={`relative rounded-xl overflow-hidden shrink-0 transition-all duration-300 ${
                  active
                    ? isDark
                      ? "w-14 h-9 sm:w-16 sm:h-10 ring-2 ring-white scale-105 shadow-lg"
                      : "w-14 h-9 sm:w-16 sm:h-10 ring-2 ring-[#09090B] scale-105 shadow-md"
                    : "w-9 h-9 sm:w-11 sm:h-10 opacity-65 hover:opacity-100"
                }`}
              >
                <img
                  src={s.src}
                  alt={s.alt}
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Continuous prismatic progress hairline along the bottom */}
      <motion.div
        key={`bar-${index}-${pulseCount}`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: intervalMs / 1000, ease: "linear" }}
        style={{ transformOrigin: "left center" }}
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[3.5px] dim-gradient-bg"
      />
    </motion.div>
  );
}

export default DimVisualStage;
