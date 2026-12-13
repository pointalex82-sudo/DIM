import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";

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
    <div className="bg-white text-[#09090B] pt-24 sm:pt-32 pb-16 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Hero */}
        <MotionReveal className="pt-4 sm:pt-6 pb-8 sm:pb-16 border-b border-dim-line sm:border-b-2 flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-10">
          <div>
            <div className="mb-5 sm:mb-8">
              <img
                src="/brand/logo-dim.jpg"
                alt="DIM — Digital Influence Marketing"
                className="w-16 h-16 sm:w-28 sm:h-28 aspect-square object-contain rounded-2xl sm:rounded-3xl shadow-lg"
              />
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-6xl lg:text-7xl tracking-[-0.04em] leading-[0.98] sm:leading-[0.95] uppercase">
              VISER.<br />
              PILOTER.<br />
              GRANDIR<span className="dim-gradient-text">.</span>
            </h1>
          </div>

          <div className="flex flex-col items-start lg:items-end">
            <span className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-dim-surface font-heading font-bold text-xs sm:text-sm uppercase tracking-wider text-[#09090B]">
              Digital Influence Marketing
            </span>
          </div>
        </MotionReveal>

        {/* Mission & Vision — Compact Equal Rectangles */}
        <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-3.5 sm:gap-5 py-8 sm:py-14">
          <MotionReveal className="h-full">
            <div className="h-full rounded-2xl sm:rounded-3xl border border-dim-line sm:border-2 p-5 sm:p-9 min-h-[118px] sm:min-h-[210px] flex flex-col justify-between overflow-hidden">
              <span className="font-heading font-bold text-xs sm:text-sm uppercase tracking-wider dim-gradient-text">
                MISSION
              </span>
              <h2 className="font-display font-extrabold text-xl sm:text-3xl lg:text-[34px] tracking-[-0.03em] leading-tight mt-3 sm:mt-5 break-words">
                RENTABILITÉ DIGITALE.
              </h2>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.06} className="h-full">
            <div className="h-full rounded-2xl sm:rounded-3xl bg-[#09090B] text-white p-5 sm:p-9 min-h-[118px] sm:min-h-[210px] flex flex-col justify-between overflow-hidden">
              <span className="font-heading font-bold text-xs sm:text-sm uppercase tracking-wider text-white/70">
                VISION
              </span>
              <h2 className="font-display font-extrabold text-xl sm:text-3xl lg:text-[34px] tracking-[-0.03em] leading-tight mt-3 sm:mt-5 break-words">
                CROISSANCE PARTAGÉE<span className="dim-gradient-text">.</span>
              </h2>
            </div>
          </MotionReveal>
        </div>

        {/* 4 Values — Sleek 2x2 Mobile Grid */}
        <section className="py-4 sm:py-10">
          <MotionReveal className="mb-5 sm:mb-8">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl tracking-[-0.035em] uppercase">
              VALEURS<span className="dim-gradient-text">.</span>
            </h2>
          </MotionReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-3 sm:gap-5">
            {VALUES.map((v, idx) => (
              <MotionReveal key={v.num} delay={idx * 0.05} className="h-full">
                <div className="dim-tile h-full rounded-2xl sm:rounded-3xl p-4 sm:p-6 min-h-[100px] sm:min-h-[160px] flex flex-col justify-between overflow-hidden">
                  <span className="font-heading font-bold text-xs sm:text-sm tracking-widest opacity-55">
                    {v.num}
                  </span>
                  <h3 className="font-display font-extrabold text-sm sm:text-lg lg:text-[18px] xl:text-[21px] tracking-tight whitespace-nowrap">
                    {v.title}
                  </h3>
                </div>
              </MotionReveal>
            ))}
          </div>
        </section>

        {/* Direct CTA */}
        <MotionReveal className="mt-8 sm:mt-12 pt-8 sm:pt-10 border-t border-dim-line sm:border-t-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
          <h2 className="font-display font-extrabold text-xl sm:text-4xl tracking-tight uppercase leading-snug">
            PRÊT À TRAVAILLER ENSEMBLE<span className="dim-gradient-text"> ?</span>
          </h2>

          <Link
            href="/contact"
            className="group px-7 sm:px-9 py-3 sm:py-4 rounded-full bg-[#09090B] hover:dim-gradient-bg text-white font-heading font-bold text-sm sm:text-base inline-flex items-center gap-2 transition-all duration-300 hover:scale-[1.03] shrink-0"
          >
            <span>Collaborer</span>
            <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </MotionReveal>
      </div>
    </div>
  );
}
