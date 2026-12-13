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
  theme: "dark" | "light";
}

/**
 * Curated Theme 4 (Obsidian Futuristic Crystal) + Theme 2 (3D Glass Light) Cinema Series
 * Theme 4 dark-obsidian visuals take center stage, interwoven with luminous Theme 2 prisms.
 */
export const DIM_THEME_SLIDES: VisualSlide[] = [
  {
    id: "t4-crystal",
    src: "/images/cta-dim-dark.jpg",
    alt: "DIM — Futurisme IA & Énergie Digitale",
    keyword: "ÉNERGIE.",
    tag: "IA · IMPACT",
    theme: "dark",
  },
  {
    id: "t4-prism",
    src: "/images/theme4-prism-core.jpg",
    alt: "DIM — Noyau Prismatique Obsidienne",
    keyword: "CRÉER.",
    tag: "DESIGN · 3D",
    theme: "dark",
  },
  {
    id: "t4-laser",
    src: "/images/theme4-laser-growth.jpg",
    alt: "DIM — Acquisition & Croissance Laser",
    keyword: "ACQUÉRIR.",
    tag: "ADS · VENTE",
    theme: "dark",
  },
  {
    id: "t4-optical",
    src: "/images/theme4-optical-nexus.jpg",
    alt: "DIM — Optique de Précision",
    keyword: "VISION.",
    tag: "STRATÉGIE",
    theme: "dark",
  },
  {
    id: "t4-panels",
    src: "/images/theme4-glass-panels.jpg",
    alt: "DIM — Architecture Web & Verre Obsidienne",
    keyword: "WEB.",
    tag: "SOLUTIONS",
    theme: "dark",
  },
  {
    id: "t2-hero",
    src: "/images/hero-dim-3d.jpg",
    alt: "DIM — Architecture 3D Verre & Lumière",
    keyword: "DOMINER.",
    tag: "PRÉCISION",
    theme: "light",
  },
  {
    id: "t2-growth",
    src: "/images/services-growth-3d.jpg",
    alt: "DIM — Croissance & Conversion",
    keyword: "VENDRE.",
    tag: "CONVERSION",
    theme: "light",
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
 * Full-width Creative Cinematic Theme 4 & Theme 2 Visual Stage:
 * - Expansive widescreen canvas (no more tiny side box!)
 * - 3D subtle mouse tilt parallax + floating glass thumbnail dock
 * - Smooth continuous loop + instant kinetic surge & prismatic flash on every click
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
    setTilt({ x: -ny * 4, y: nx * 5 });
  };

  const current = slides[index] || slides[0];
  const isDark = current.theme === "dark";
  const heightClass =
    variant === "cinema"
      ? "min-h-[340px] sm:min-h-[470px] lg:min-h-[560px]"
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
          ? "bg-[#06060A] border-[#1E1E28] shadow-[0_34px_90px_-28px_rgba(20,50,255,0.45),0_20px_50px_-24px_rgba(242,0,166,0.38)]"
          : "bg-white border-[#E4E4E7] shadow-[0_30px_80px_-28px_rgba(9,9,11,0.18)]"
      } ${className}`}
    >
      {/* Full-bleed crossfading & gently breathing 3D visual */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.09 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={current.src}
            alt={current.alt}
            className="w-full h-full object-cover animate-dim-drift"
          />
        </motion.div>
      </AnimatePresence>

      {/* Atmospheric bottom & top editorial gradient vignette for crisp overlay legibility */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          isDark
            ? "bg-gradient-to-t from-[#05050A]/85 via-transparent to-[#05050A]/25"
            : "bg-gradient-to-t from-[#09090B]/55 via-transparent to-transparent"
        }`}
      />

      {/* Click-reactive prismatic glow sweep across the whole stage */}
      <motion.div
        key={`flash-${pulseCount}`}
        initial={{ opacity: 0.75, scale: 0.96 }}
        animate={{ opacity: 0, scale: 1.04 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 rounded-[28px] sm:rounded-[40px] ring-2 ring-inset ring-[#F200A6]/70"
      />

      {/* Top minimal pill: current theme pulse indicator */}
      <div className="absolute top-4 sm:top-6 left-4 sm:left-7 right-4 sm:right-7 z-10 flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full backdrop-blur-xl bg-[#09090B]/55 border border-white/15 text-white">
          <Sparkles className="w-3.5 h-3.5 text-[#F200A6]" />
          <span className="font-heading font-bold text-[10px] sm:text-xs uppercase tracking-[0.2em]">
            {current.tag}
          </span>
        </div>

        <span className="px-3 py-1.5 rounded-full backdrop-blur-xl bg-[#09090B]/50 border border-white/15 font-heading font-bold text-[10px] sm:text-xs tracking-[0.18em] text-white/85">
          0{index + 1} / 0{slides.length}
        </span>
      </div>

      {/* Bottom creative dock: 1 monumental word + floating interactive glass thumbnails */}
      <div className="absolute bottom-5 sm:bottom-7 left-4 sm:left-7 right-4 sm:right-7 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex items-end gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.keyword}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] leading-none text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)]">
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
              className="mb-1 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[#09090B] hover:dim-gradient-bg hover:text-white flex items-center justify-center shadow-lg transition-all duration-300 shrink-0"
              aria-label="Démarrer un projet"
            >
              <ArrowUpRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Floating glass visual filmstrip selector */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl backdrop-blur-xl bg-[#09090B]/55 border border-white/15 overflow-x-auto scrollbar-none max-w-full"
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
                    ? "w-14 h-9 sm:w-16 sm:h-10 ring-2 ring-white scale-105 shadow-lg"
                    : "w-9 h-9 sm:w-11 sm:h-10 opacity-55 hover:opacity-100"
                }`}
              >
                <img
                  src={s.src}
                  alt={s.alt}
                  className="w-full h-full object-cover"
                />
                {active && (
                  <span className="absolute inset-0 ring-1 ring-inset ring-[#F200A6]/60 rounded-xl" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Continuous prismatic progress hairline along the very bottom */}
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
