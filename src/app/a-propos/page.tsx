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
    <div className="bg-white text-[#09090B] pt-28 sm:pt-36 pb-24 sm:pb-36">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Hero — Untouched Official Logo + 3 Words */}
        <MotionReveal className="pb-14 sm:pb-20 border-b border-dim-line">
          <img
            src="/brand/logo-dim.jpg"
            alt="DIM — Digital Influence Marketing"
            className="w-16 h-16 sm:w-20 sm:h-20 aspect-square object-contain rounded-2xl shadow-md mb-8"
          />

          <h1 className="font-display font-extrabold text-3xl sm:text-6xl tracking-[-0.045em] leading-[0.96] uppercase">
            VISER.<br />
            PILOTER.<br />
            GRANDIR<span className="dim-gradient-text">.</span>
          </h1>
        </MotionReveal>

        {/* Mission & Vision — 1 Mot Chacun */}
        <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-4 sm:gap-6 py-14 sm:py-20">
          <MotionReveal className="h-full">
            <div className="h-full rounded-2xl sm:rounded-3xl border border-dim-line p-6 sm:p-9 min-h-[125px] sm:min-h-[180px] flex flex-col justify-between">
              <span className="font-heading font-bold text-xs uppercase tracking-[0.2em] dim-gradient-text">
                MISSION
              </span>
              <h2 className="font-display font-extrabold text-xl sm:text-3xl tracking-[-0.03em] mt-4">
                RENTABILITÉ.
              </h2>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.06} className="h-full">
            <div className="h-full rounded-2xl sm:rounded-3xl bg-[#09090B] text-white p-6 sm:p-9 min-h-[125px] sm:min-h-[180px] flex flex-col justify-between">
              <span className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-white/60">
                VISION
              </span>
              <h2 className="font-display font-extrabold text-xl sm:text-3xl tracking-[-0.03em] mt-4">
                CROISSANCE<span className="dim-gradient-text">.</span>
              </h2>
            </div>
          </MotionReveal>
        </div>

        {/* 4 Values — 1 Mot Par Rectangle */}
        <section className="py-6 sm:py-10">
          <MotionReveal className="mb-8">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-[-0.035em] uppercase">
              VALEURS<span className="dim-gradient-text">.</span>
            </h2>
          </MotionReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-3.5 sm:gap-5">
            {VALUES.map((v, idx) => (
              <MotionReveal key={v.num} delay={idx * 0.05} className="h-full">
                <div className="dim-tile h-full rounded-2xl sm:rounded-3xl p-5 sm:p-6 min-h-[105px] sm:min-h-[145px] flex flex-col justify-between overflow-hidden">
                  <span className="font-heading font-bold text-xs tracking-widest opacity-50">
                    {v.num}
                  </span>
                  <h3 className="font-display font-extrabold text-sm sm:text-lg lg:text-xl tracking-tight whitespace-nowrap">
                    {v.title}
                  </h3>
                </div>
              </MotionReveal>
            ))}
          </div>
        </section>

        {/* Direct 1-Click CTA */}
        <MotionReveal className="mt-14 pt-12 border-t border-dim-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight uppercase">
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
