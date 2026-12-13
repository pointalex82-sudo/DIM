"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const RIBBON_ITEMS = [
  {
    src: "/images/cta-dim-dark.jpg",
    title: "IA & ÉNERGIE",
    href: "/coaching",
  },
  {
    src: "/images/theme4-prism-core.jpg",
    title: "CRÉATION 3D",
    href: "/services",
  },
  {
    src: "/images/theme4-laser-growth.jpg",
    title: "ACQUISITION",
    href: "/services",
  },
  {
    src: "/images/theme4-optical-nexus.jpg",
    title: "PRÉCISION",
    href: "/a-propos",
  },
  {
    src: "/images/theme4-glass-panels.jpg",
    title: "WEB PREMIUM",
    href: "/services",
  },
  {
    src: "/images/hero-dim-3d.jpg",
    title: "LUMIÈRE & IMPACT",
    href: "/contact",
  },
];

/**
 * Full-bleed continuously circulating Theme 4 & Theme 2 visual stream across the interface.
 * Gently accelerates/pulses with prismatic glow on every click anywhere on the page.
 */
export function DimThemeRibbon() {
  const [boost, setBoost] = useState(false);

  useEffect(() => {
    const onPulse = () => {
      setBoost(true);
      const t = window.setTimeout(() => setBoost(false), 550);
      return () => window.clearTimeout(t);
    };
    window.addEventListener("dim:click-pulse", onPulse);
    return () => window.removeEventListener("dim:click-pulse", onPulse);
  }, []);

  const doubled = [...RIBBON_ITEMS, ...RIBBON_ITEMS];

  return (
    <section
      aria-label="Univers visuel DIM"
      className="relative w-full overflow-hidden py-8 sm:py-12 border-t border-dim-line"
    >
      <div
        className={`flex gap-4 sm:gap-6 w-max dim-marquee-track ${
          boost ? "dim-marquee-boost" : ""
        }`}
      >
        {doubled.map((item, idx) => (
          <Link
            key={`${item.title}-${idx}`}
            href={item.href}
            className="group relative w-[250px] sm:w-[340px] lg:w-[400px] aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#06060A] border border-[#1E1E28] shrink-0 transition-transform duration-500 hover:scale-[1.03]"
          >
            <img
              src={item.src}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05050A]/80 via-transparent to-transparent" />
            <div className="absolute bottom-3.5 sm:bottom-4 left-4 right-4 flex items-center justify-between gap-2">
              <span className="font-display font-extrabold text-xs sm:text-sm tracking-[0.12em] text-white uppercase">
                {item.title}
              </span>
              <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center group-hover:dim-gradient-bg group-hover:border-transparent transition-all duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default DimThemeRibbon;

