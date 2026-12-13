"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";
import { DimVisualStage } from "@/components/DimVisualStage";
import {
  OfferIllustration,
  getServiceIllustration,
} from "@/components/OfferIllustration";

interface Service {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDesc: string;
  order: number;
}

const CATEGORIES = [
  { id: "ALL", label: "Tout" },
  { id: "Web", label: "Web" },
  { id: "Acquisition", label: "Acquisition" },
];

export default function ServicesClient({
  initialServices,
}: {
  initialServices: Service[];
}) {
  const [selected, setSelected] = useState("ALL");

  const filtered = useMemo(() => {
    if (selected === "ALL") return initialServices;
    return initialServices.filter((s) => s.category === selected);
  }, [initialServices, selected]);

  const activeSlideId =
    selected === "Web"
      ? "web-3d"
      : selected === "Acquisition"
      ? "growth-3d"
      : "hero-3d";

  return (
    <div className="bg-white text-[#09090B] pt-24 sm:pt-32 pb-20 sm:pb-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header + Looping Theme 2 & 4 Visual Stage */}
        <MotionReveal className="pb-10 sm:pb-14 border-b border-dim-line">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-4 mb-5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dim-surface border border-dim-line font-heading font-bold text-[11px] uppercase tracking-[0.16em]">
                  <span className="w-1.5 h-1.5 rounded-full dim-gradient-bg" />
                  CATALOGUE
                </span>
                <Link
                  href="/coaching"
                  className="inline-flex items-center gap-1 font-heading font-bold text-xs uppercase tracking-wider text-ink-muted hover:text-[#09090B] transition-colors"
                >
                  <span>Coaching</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-[-0.035em] leading-none uppercase">
                SERVICES<span className="dim-gradient-text">.</span>
              </h1>

              {/* 3 Clean Filter Tabs */}
              <div className="mt-7 sm:mt-9">
                <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-[#F4F4F6] border border-[#E4E4E7]">
                  {CATEGORIES.map((cat) => {
                    const active = selected === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelected(cat.id)}
                        className={`px-5 sm:px-6 py-2.5 rounded-xl font-heading font-bold text-xs sm:text-sm tracking-tight transition-all duration-200 ${
                          active
                            ? "bg-[#09090B] text-white shadow-sm"
                            : "text-[#09090B]/75 hover:text-[#09090B] hover:bg-white"
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <DimVisualStage
                activeSlideId={activeSlideId}
                aspectClass="aspect-[16/9]"
                reactToGlobalClicks={false}
              />
            </div>
          </div>
        </MotionReveal>

        {/* 6 Equal Boxes — Balanced Inner Alignment */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-5 sm:gap-6 pt-10 sm:pt-12">
          {filtered.map((service, idx) => (
            <MotionReveal key={service.id} delay={idx * 0.04} className="h-full">
              <Link
                href={`/services/${service.slug}`}
                className="dim-tile group h-full min-h-[195px] sm:min-h-[225px] rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 overflow-hidden"
              >
                <div className="flex items-start justify-between gap-3 w-full">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-dim-surface group-hover:bg-white/10 flex items-center justify-center shrink-0 transition-colors">
                    <OfferIllustration
                      kind={getServiceIllustration(service.slug)}
                      className="w-10 h-10 sm:w-12 sm:h-12"
                    />
                  </div>
                  <div className="w-9 h-9 rounded-full border border-current/25 flex items-center justify-center shrink-0 group-hover:dim-gradient-bg group-hover:border-transparent transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="min-w-0 w-full">
                  <span className="font-heading font-bold text-[11px] uppercase tracking-[0.16em] opacity-50 block mb-1.5">
                    0{idx + 1} · {service.category}
                  </span>
                  <h2 className="font-display font-extrabold text-[17px] sm:text-lg leading-snug tracking-[-0.015em] break-words">
                    {service.title}
                  </h2>
                  <p className="mt-2 font-heading font-medium text-xs sm:text-sm opacity-65">
                    {service.shortDesc}
                  </p>
                </div>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
