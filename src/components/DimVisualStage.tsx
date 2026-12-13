"use client";

import React, { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface VisualSlide {
  id: string;
  src: string;
  alt: string;
  theme: "light" | "dark";
}

export const DIM_THEME_SLIDES: VisualSlide[] = [
  {
    id: "hero-3d",
    src: "/images/hero-dim-3d.jpg",
    alt: "DIM — Architecture 3D Verre & Lumière",
    theme: "light",
  },
  {
    id: "ai-dark",
    src: "/images/cta-dim-dark.jpg",
    alt: "DIM — Futurisme IA & Énergie Digitale",
    theme: "dark",
  },
  {
    id: "web-3d",
    src: "/images/services-web-3d.jpg",
    alt: "DIM — Solutions Web & Interfaces",
    theme: "light",
  },
  {
    id: "growth-3d",
    src: "/images/services-growth-3d.jpg",
    alt: "DIM — Acquisition & Croissance",
    theme: "light",
  },
  {
    id: "vision-3d",
    src: "/images/about-vision-3d.jpg",
    alt: "DIM — Précision & Vision Digitale",
    theme: "light",
  },
];

interface DimVisualStageProps {
  slides?: VisualSlide[];
  initialIndex?: number;
  activeSlideId?: string;
  intervalMs?: number;
  aspectClass?: string;
  className?: string;
  reactToGlobalClicks?: boolean;
}

/**
 * Continuous auto-looping Theme 2 & Theme 4 visual showcase:
 * - Loops smoothly through bespoke 3D glass (Theme 2) & obsidian AI (Theme 4) renders
 * - Reacts immediately with a kinetic impulse & prism flash on every click
 */
export function DimVisualStage({
  slides = DIM_THEME_SLIDES,
  initialIndex = 0,
  activeSlideId,
  intervalMs = 4500,
  aspectClass = "aspect-[16/10]",
  className = "",
  reactToGlobalClicks = true,
}: DimVisualStageProps) {
  const [index, setIndex] = useState(initialIndex % slides.length);
  const [pulseCount, setPulseCount] = useState(0);

  // Sync with external filter/tab selection when provided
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

  // Continuous automatic loop
  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [slides.length, intervalMs, pulseCount]);

  // Animate on interactive clicks across the page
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

  const current = slides[index] || slides[0];
  const isDark = current.theme === "dark";

  return (
    <motion.div
      data-dim-stage="true"
      onClick={(e) => {
        e.stopPropagation();
        advance();
      }}
      key={`stage-pulse-${pulseCount}`}
      initial={{ scale: 0.985 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={`group relative w-full ${aspectClass} rounded-[26px] sm:rounded-[32px] overflow-hidden cursor-pointer select-none border transition-all duration-500 ${
        isDark
          ? "bg-[#09090B] border-[#09090B] shadow-[0_28px_70px_-24px_rgba(20,50,255,0.42),0_16px_40px_-20px_rgba(242,0,166,0.35)]"
          : "bg-white border-[#E4E4E7] shadow-[0_24px_60px_-28px_rgba(9,9,11,0.16)] hover:shadow-[0_28px_70px_-24px_rgba(20,50,255,0.22)]"
      } ${className}`}
      title="Cliquer pour animer"
    >
      {/* Crossfading & gently drifting 3D visual loop */}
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
            className="w-full h-full object-cover animate-dim-drift"
          />
        </motion.div>
      </AnimatePresence>

      {/* Subtle prismatic click-flash aura along perimeter */}
      <motion.div
        key={`flash-${pulseCount}`}
        initial={{ opacity: 0.65 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 rounded-[26px] sm:rounded-[32px] ring-2 ring-inset ring-[#8F12E6]/60"
      />

      {/* Minimal interactive progress pills at bottom */}
      <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full backdrop-blur-md bg-[#09090B]/25">
        {slides.map((s, i) => {
          const active = i === index;
          return (
            <button
              key={s.id}
              type="button"
              aria-label={`Visuel ${i + 1}`}
              onClick={(e) => {
                e.stopPropagation();
                setIndex(i);
                setPulseCount((c) => c + 1);
              }}
              className={`h-1.5 rounded-full transition-all duration-400 ${
                active
                  ? "w-6 dim-gradient-bg"
                  : "w-1.5 bg-white/60 hover:bg-white"
              }`}
            />
          );
        })}
      </div>

      {/* Live continuous loop progress hairline */}
      <motion.div
        key={`bar-${index}-${pulseCount}`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: intervalMs / 1000, ease: "linear" }}
        style={{ transformOrigin: "left center" }}
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[3px] dim-gradient-bg opacity-90"
      />
    </motion.div>
  );
}

export default DimVisualStage;

