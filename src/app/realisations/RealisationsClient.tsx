"use client";

import React, { useState } from "react";
import { ChevronRight, MessageCircle } from "lucide-react";
import { RequestModal } from "@/components/RequestModal";
import { MotionReveal } from "@/components/MotionReveal";
import { SITE_SETTINGS } from "@/data/dim-data";

interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  coverImage: string;
  tags: string;
}

const START_OPTIONS = [
  {
    num: "01",
    title: "Site Web",
    msg: "Vitrine · Site pro",
    preset: "Création de sites web professionnels",
  },
  {
    num: "02",
    title: "Acquisition",
    msg: "Landing · Système leads",
    preset: "Système Complet d’Acquisition Client",
  },
  {
    num: "03",
    title: "Solution Web",
    msg: "App · Portail sur-mesure",
    preset: "Développement de solutions web personnalisées",
  },
  {
    num: "04",
    title: "Sur-mesure",
    msg: "Votre projet avec DIM",
    preset: "Nouveau Projet avec DIM",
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
    <div className="bg-white text-[#1D1D1F] pt-28 sm:pt-36 pb-24 sm:pb-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <MotionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-xl">
            <p className="text-xs sm:text-sm font-semibold dim-gradient-text mb-2">
              Portfolio
            </p>
            <h1 className="font-display font-semibold text-3xl sm:text-5xl tracking-[-0.035em] leading-[1.08] text-[#1D1D1F]">
              Projets.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#6E6E73]">
              Nos réalisations arrivent bientôt. En attendant, lancez votre projet avec DIM.
            </p>
          </div>

          <button
            onClick={() => startProject("Nouveau Projet avec DIM")}
            className="self-start sm:self-auto px-7 py-3 sm:py-3.5 rounded-full bg-[#1D1D1F] hover:opacity-90 text-white text-sm sm:text-base font-medium transition-opacity"
          >
            Commencer un projet
          </button>
        </MotionReveal>

        {/* Real Projects (when added) or Clean Studio Banner */}
        {initialPortfolio.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-6 sm:gap-8 mb-20">
            {initialPortfolio.map((item, idx) => (
              <MotionReveal key={item.id} delay={idx * 0.05} className="h-full">
                <div className="studio-card h-full rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col">
                  <div className="aspect-[16/10] bg-[#EBEBF0] overflow-hidden">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-semibold text-[#6E6E73]">
                        {item.category}
                      </span>
                      <h2 className="mt-1.5 font-display font-semibold text-lg sm:text-xl text-[#1D1D1F]">
                        {item.title}
                      </h2>
                    </div>
                    <button
                      onClick={() => startProject(`Projet similaire : ${item.title}`)}
                      className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[#1432FF]"
                    >
                      <span>Projet similaire</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        ) : (
          <MotionReveal className="mb-16 sm:mb-20">
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden bg-[#F5F5F7] border border-black/[0.04] grid grid-cols-1 md:grid-cols-12 items-center">
              <div className="p-7 sm:p-10 md:col-span-6">
                <span className="inline-block px-3 py-1 rounded-full bg-white text-xs font-medium text-[#6E6E73] mb-4">
                  Portfolio en cours de mise à jour
                </span>
                <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#1D1D1F]">
                  Nos réalisations arrivent.
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#6E6E73]">
                  Découvrez prochainement nos projets web et systèmes d’acquisition déployés.
                </p>
              </div>
              <div className="md:col-span-6 h-full">
                <img
                  src="/images/service-web.jpg"
                  alt="Projets DIM"
                  className="w-full h-full aspect-[16/10] object-cover"
                />
              </div>
            </div>
          </MotionReveal>
        )}

        {/* Start a Project With DIM */}
        <section>
          <MotionReveal className="mb-8">
            <p className="text-xs sm:text-sm font-semibold dim-gradient-text mb-2">
              Votre tour
            </p>
            <h2 className="font-display font-semibold text-2xl sm:text-4xl tracking-[-0.03em] text-[#1D1D1F]">
              Commencer un projet avec DIM.
            </h2>
          </MotionReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-3.5 sm:gap-6 mb-10">
            {START_OPTIONS.map((opt, idx) => (
              <MotionReveal key={opt.num} delay={idx * 0.04} className="h-full">
                <button
                  onClick={() => startProject(opt.preset)}
                  className="studio-card group w-full h-full min-h-[135px] sm:min-h-[165px] text-left rounded-2xl sm:rounded-3xl p-5 sm:p-7 flex flex-col justify-between"
                >
                  <span className="text-xs font-semibold text-[#86868B]">
                    {opt.num}
                  </span>
                  <div className="mt-4">
                    <h3 className="font-display font-semibold text-base sm:text-lg text-[#1D1D1F] tracking-[-0.015em]">
                      {opt.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#6E6E73]">{opt.msg}</p>
                  </div>
                </button>
              </MotionReveal>
            ))}
          </div>

          <MotionReveal>
            <div className="rounded-3xl bg-[#1D1D1F] text-white p-7 sm:p-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <img
                  src="/brand/logo-dim.jpg"
                  alt="DIM"
                  className="w-11 h-11 sm:w-12 sm:h-12 aspect-square object-contain rounded-xl shrink-0"
                />
                <div>
                  <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-[-0.02em]">
                    Parlons de votre projet.
                  </h3>
                  <p className="text-xs sm:text-sm text-white/65 mt-0.5">
                    Fiche PDF générée instantanément ou échange WhatsApp direct.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  onClick={() => startProject("Nouveau Projet avec DIM")}
                  className="px-6 py-3 rounded-full bg-white text-[#1D1D1F] text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  Démarrer
                </button>
                <a
                  href={`https://wa.me/${SITE_SETTINGS.whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-full bg-white/10 hover:bg-[#25D366] text-white text-sm font-medium inline-flex items-center gap-2 transition-colors"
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
