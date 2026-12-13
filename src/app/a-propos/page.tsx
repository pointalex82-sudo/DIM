import React from "react";
import Link from "next/link";
import { MotionReveal } from "@/components/MotionReveal";

export const metadata = {
  title: "À propos | DIM",
  description: "Digital Influence Marketing — Viser. Piloter. Grandir.",
};

const VALUES = [
  { num: "01", title: "Précision", desc: "Chaque action vise un résultat." },
  { num: "02", title: "Ambition", desc: "Des standards élevés, sans compromis." },
  { num: "03", title: "Impact", desc: "Des solutions pensées pour vendre." },
  { num: "04", title: "Innovation", desc: "Les meilleurs outils numériques et IA." },
];

export default function AboutPage() {
  return (
    <div className="bg-white text-[#1D1D1F] pt-28 sm:pt-36 pb-24 sm:pb-32">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Hero */}
        <MotionReveal className="text-center flex flex-col items-center mb-12 sm:mb-16">
          <img
            src="/brand/logo-dim.jpg"
            alt="DIM — Digital Influence Marketing"
            className="w-16 h-16 sm:w-20 sm:h-20 aspect-square object-contain rounded-2xl shadow-md mb-6"
          />

          <p className="text-xs sm:text-sm font-semibold dim-gradient-text mb-2">
            Digital Influence Marketing
          </p>

          <h1 className="font-display font-semibold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.035em] leading-[1.08] text-[#1D1D1F]">
            Viser. Piloter.{" "}
            <span className="dim-gradient-text">Grandir.</span>
          </h1>
        </MotionReveal>

        {/* Bespoke Brand Visual */}
        <MotionReveal delay={0.06} className="mb-16 sm:mb-24">
          <div className="rounded-2xl sm:rounded-[32px] overflow-hidden bg-[#F5F5F7] border border-black/[0.04]">
            <img
              src="/images/about-dim.jpg"
              alt="Digital Influence Marketing — Vision"
              className="w-full aspect-[16/9] object-cover"
            />
          </div>
        </MotionReveal>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-5 sm:gap-6 mb-16 sm:mb-24">
          <MotionReveal className="h-full">
            <div className="h-full rounded-2xl sm:rounded-3xl bg-[#F5F5F7] p-7 sm:p-10 flex flex-col justify-between min-h-[175px]">
              <span className="text-xs sm:text-sm font-semibold dim-gradient-text">
                Mission
              </span>
              <h2 className="mt-4 font-display font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#1D1D1F]">
                Rendre le digital rentable.
              </h2>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.06} className="h-full">
            <div className="h-full rounded-2xl sm:rounded-3xl bg-[#1D1D1F] text-white p-7 sm:p-10 flex flex-col justify-between min-h-[175px]">
              <span className="text-xs sm:text-sm font-semibold text-white/60">
                Vision
              </span>
              <h2 className="mt-4 font-display font-semibold text-2xl sm:text-3xl tracking-[-0.025em]">
                Grandir avec nos clients.
              </h2>
            </div>
          </MotionReveal>
        </div>

        {/* 4 Values */}
        <section className="mb-16 sm:mb-24">
          <MotionReveal className="mb-8">
            <h2 className="font-display font-semibold text-2xl sm:text-4xl tracking-[-0.03em] text-[#1D1D1F]">
              Nos valeurs.
            </h2>
          </MotionReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-4 sm:gap-6">
            {VALUES.map((v, idx) => (
              <MotionReveal key={v.num} delay={idx * 0.05} className="h-full">
                <div className="studio-card h-full rounded-2xl sm:rounded-3xl p-5 sm:p-7 flex flex-col justify-between min-h-[135px] sm:min-h-[165px]">
                  <span className="text-xs font-semibold text-[#86868B]">
                    {v.num}
                  </span>
                  <div className="mt-4">
                    <h3 className="font-display font-semibold text-base sm:text-lg text-[#1D1D1F]">
                      {v.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#6E6E73]">
                      {v.desc}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </section>

        {/* Clean CTA */}
        <MotionReveal className="pt-10 border-t border-[#E8E8ED] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#1D1D1F]">
            Envie de travailler ensemble ?
          </h2>

          <Link
            href="/contact"
            className="px-7 py-3.5 rounded-full bg-[#1D1D1F] hover:opacity-90 text-white text-sm sm:text-base font-medium transition-opacity"
          >
            Nous contacter
          </Link>
        </MotionReveal>
      </div>
    </div>
  );
}
