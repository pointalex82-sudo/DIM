import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";
import { DimVisualStage } from "@/components/DimVisualStage";

export const metadata = {
  title: "DIM — À Propos",
  description: "Digital Influence Marketing — Viser. Piloter. Grandir.",
};

const VALUES = [
  { num: "01", title: "PRÉCISION" },
  { num: "02", title: "AMBITION" },
  { num: "03", title: "IMPACT" },
  { num: "04", title: "INNOVATION" },
];

export default function AboutPage() {
  return (
    <div className="bg-white text-[#09090B] pt-24 sm:pt-32 pb-20 sm:pb-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Hero + Looping Theme 2 & 4 Visual Stage (Zero duplicate logo) */}
        <MotionReveal className="pb-12 sm:pb-16 border-b border-dim-line">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dim-surface border border-dim-line font-heading font-bold text-[11px] uppercase tracking-[0.16em] mb-6">
                <span className="w-1.5 h-1.5 rounded-full dim-gradient-bg" />
                À PROPOS
              </span>

              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-[-0.035em] leading-[1.0] uppercase">
                VISER.<br />
                PILOTER.<br />
                GRANDIR<span className="dim-gradient-text">.</span>
              </h1>
            </div>

            <div className="lg:col-span-6">
              <DimVisualStage initialIndex={4} aspectClass="aspect-[16/10]" />
            </div>
          </div>
        </MotionReveal>

        {/* Mission & Vision — Equal Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-4 sm:gap-6 py-12 sm:py-16">
          <MotionReveal className="h-full">
            <div className="h-full rounded-2xl sm:rounded-3xl border border-dim-line p-6 sm:p-8 min-h-[135px] sm:min-h-[175px] flex flex-col justify-between gap-4 overflow-hidden">
              <span className="font-heading font-bold text-xs uppercase tracking-[0.2em] dim-gradient-text">
                MISSION
              </span>
              <h2 className="font-display font-extrabold text-xl sm:text-3xl tracking-[-0.025em]">
                RENTABILITÉ.
              </h2>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.06} className="h-full">
            <div className="h-full rounded-2xl sm:rounded-3xl bg-[#09090B] text-white p-6 sm:p-8 min-h-[135px] sm:min-h-[175px] flex flex-col justify-between gap-4 overflow-hidden">
              <span className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-white/60">
                VISION
              </span>
              <h2 className="font-display font-extrabold text-xl sm:text-3xl tracking-[-0.025em]">
                CROISSANCE<span className="dim-gradient-text">.</span>
              </h2>
            </div>
          </MotionReveal>
        </div>

        {/* 4 Values — Perfectly Centered & Fitted Inside Each Box */}
        <section className="py-6 sm:py-10">
          <MotionReveal className="mb-7 sm:mb-9">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-[-0.03em] uppercase">
              VALEURS<span className="dim-gradient-text">.</span>
            </h2>
          </MotionReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-3.5 sm:gap-5">
            {VALUES.map((v, idx) => (
              <MotionReveal key={v.num} delay={idx * 0.05} className="h-full">
                <div className="dim-tile h-full rounded-2xl sm:rounded-3xl p-5 sm:p-6 min-h-[115px] sm:min-h-[145px] flex flex-col justify-between gap-4 overflow-hidden">
                  <span className="font-heading font-bold text-xs tracking-widest opacity-50">
                    {v.num}
                  </span>
                  <h3 className="font-display font-extrabold text-sm sm:text-lg tracking-tight">
                    {v.title}
                  </h3>
                </div>
              </MotionReveal>
            ))}
          </div>
        </section>

        {/* Direct CTA */}
        <MotionReveal className="mt-12 pt-10 border-t border-dim-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight uppercase">
            COLLABORONS<span className="dim-gradient-text">.</span>
          </h2>

          <Link
            href="/contact"
            className="group px-8 py-3.5 rounded-full bg-[#09090B] hover:dim-gradient-bg text-white font-heading font-bold text-sm sm:text-base inline-flex items-center gap-2 transition-all duration-300"
          >
            <span>Démarrer</span>
            <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>
        </MotionReveal>
      </div>
    </div>
  );
}
