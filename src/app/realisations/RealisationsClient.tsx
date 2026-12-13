"use client";

import React, { useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { RequestModal } from "@/components/RequestModal";
import { MotionReveal } from "@/components/MotionReveal";
import { SITE_SETTINGS } from "@/data/dim-data";
import { OfferIllustration, type IllustrationKind } from "@/components/OfferIllustration";

interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  coverImage: string;
  tags: string;
}

const START_OPTIONS: {
  num: string;
  title: string;
  msg: string;
  preset: string;
  illustration: IllustrationKind;
}[] = [
  {
    num: "01",
    title: "SITE WEB",
    msg: "Vitrine · Pro",
    preset: "Création de sites web professionnels",
    illustration: "webpro",
  },
  {
    num: "02",
    title: "ACQUISITION",
    msg: "Landing · Leads",
    preset: "Système Complet d’Acquisition Client",
    illustration: "funnel",
  },
  {
    num: "03",
    title: "SOLUTION",
    msg: "App · Sur-mesure",
    preset: "Développement de solutions web personnalisées",
    illustration: "custom",
  },
  {
    num: "04",
    title: "SUR-MESURE",
    msg: "Projet DIM",
    preset: "Nouveau Projet avec DIM",
    illustration: "spark",
  },
];

export default function RealisationsClient({
  initialPortfolio,
  availableServices,
}: {
  initialPortfolio: PortfolioItem[];
  availableServices: { id: string; title: string }[];
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [projectTitle, setProjectTitle] = useState<string>("Nouveau Projet avec DIM");

  const startProject = (title: string) => {
    setProjectTitle(title);
    setModalOpen(true);
  };

  return (
    <div className="bg-white text-[#09090B] pt-28 sm:pt-36 pb-24 sm:pb-36">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* 1 Mot Header */}
        <MotionReveal className="pb-10 sm:pb-14 border-b border-dim-line flex items-end justify-between gap-4">
          <div>
            <h1 className="font-display font-extrabold text-3xl sm:text-6xl tracking-[-0.045em] leading-[0.95] uppercase">
              PROJETS<span className="dim-gradient-text">.</span>
            </h1>
            {initialPortfolio.length === 0 && (
              <p className="mt-3 font-heading font-semibold text-xs sm:text-sm uppercase tracking-[0.16em] text-ink-muted">
                Portfolio bientôt en ligne
              </p>
            )}
          </div>

          <button
            onClick={() => startProject("Nouveau Projet avec DIM")}
            className="px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-[#09090B] hover:dim-gradient-bg text-white font-heading font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-all duration-300 shrink-0"
          >
            <span>Démarrer</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </MotionReveal>

        {/* Real projects grid when populated */}
        {initialPortfolio.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-6 py-12">
            {initialPortfolio.map((item, idx) => (
              <MotionReveal key={item.id} delay={idx * 0.05} className="h-full">
                <button
                  onClick={() => startProject(`Projet similaire : ${item.title}`)}
                  className="dim-tile group w-full h-full min-h-[170px] text-left rounded-3xl p-7 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-heading font-bold text-xs uppercase tracking-widest opacity-55">
                      0{idx + 1} · {item.category}
                    </span>
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                  <h2 className="font-display font-bold text-xl mt-6">{item.title}</h2>
                </button>
              </MotionReveal>
            ))}
          </div>
        )}

        {/* Start a Project — 4 Equal 1-Click Rectangles */}
        <section className="py-12 sm:py-16">
          <MotionReveal className="mb-8 sm:mb-10">
            <h2 className="font-display font-extrabold text-xl sm:text-3xl tracking-[-0.035em] uppercase">
              VOTRE PROJET<span className="dim-gradient-text">.</span>
            </h2>
          </MotionReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-3.5 sm:gap-5 mb-12">
            {START_OPTIONS.map((opt, idx) => (
              <MotionReveal key={opt.num} delay={idx * 0.04} className="h-full">
                <button
                  onClick={() => startProject(opt.preset)}
                  className="dim-tile group w-full h-full min-h-[128px] sm:min-h-[175px] text-left rounded-2xl sm:rounded-3xl p-4 sm:p-7 flex flex-col justify-between overflow-hidden"
                >
                  <div className="flex items-start justify-between w-full gap-2">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-dim-surface group-hover:bg-white/10 flex items-center justify-center shrink-0 transition-colors">
                      <OfferIllustration
                        kind={opt.illustration}
                        className="w-8 h-8 sm:w-10 sm:h-10"
                      />
                    </div>
                    <div className="w-8 h-8 rounded-full border border-current/25 flex items-center justify-center group-hover:dim-gradient-bg group-hover:border-transparent transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display font-extrabold text-sm sm:text-lg tracking-tight leading-snug">
                      {opt.title}
                    </h3>
                    <p className="mt-1 font-heading font-semibold text-[11px] sm:text-xs opacity-60">
                      {opt.msg}
                    </p>
                  </div>
                </button>
              </MotionReveal>
            ))}
          </div>

          <MotionReveal>
            <div className="rounded-3xl bg-[#09090B] text-white p-7 sm:p-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full dim-gradient-bg opacity-25 blur-3xl pointer-events-none" />

              <div className="relative z-10 flex items-center gap-4">
                <img
                  src="/brand/logo-dim.jpg"
                  alt="DIM"
                  className="w-10 h-10 sm:w-12 sm:h-12 aspect-square object-contain rounded-xl shrink-0"
                />
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight uppercase">
                  LANCEZ AVEC DIM<span className="dim-gradient-text">.</span>
                </h3>
              </div>

              <div className="relative z-10 grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                <button
                  onClick={() => startProject("Nouveau Projet avec DIM")}
                  className="px-5 sm:px-7 py-3.5 rounded-full bg-white text-[#09090B] hover:dim-gradient-bg hover:text-white font-heading font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-all"
                >
                  <span>Démarrer</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <a
                  href={`https://wa.me/${SITE_SETTINGS.whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 sm:px-7 py-3.5 rounded-full border border-white/25 hover:bg-[#25D366] hover:border-[#25D366] text-white font-heading font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </MotionReveal>
        </section>
      </div>

      <RequestModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialServiceName={projectTitle}
        availableServices={availableServices}
      />
    </div>
  );
}
