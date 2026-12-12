"use client";

import React, { useState, useMemo } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { RequestModal } from "@/components/RequestModal";
import { MotionReveal } from "@/components/MotionReveal";

interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  client?: string | null;
  results?: string | null;
  coverImage: string;
  tags: string;
}

const CATEGORIES = [
  { id: "ALL", label: "Tous" },
  { id: "Création & Dév Web", label: "Web" },
  { id: "Marketing & Acquisition", label: "Acquisition" },
  { id: "Design & Identité", label: "Design" },
  { id: "Coaching & Accompagnement", label: "Coaching" },
];

const SHORT_CAT: Record<string, string> = {
  "Création & Dév Web": "WEB",
  "Marketing & Acquisition": "ACQUISITION",
  "Design & Identité": "DESIGN",
  "Coaching & Accompagnement": "COACHING",
};

const CARD_GRADIENTS = [
  "from-[#1432FF] via-[#5E20F0] to-[#F200A6]",
  "from-[#09090B] via-[#1432FF] to-[#8F12E6]",
  "from-[#F200A6] via-[#8F12E6] to-[#1432FF]",
  "from-[#09090B] via-[#3F127A] to-[#F200A6]",
];

const START_OPTIONS = [
  {
    num: "01",
    title: "SITE WEB",
    msg: "Vitrine · Pro · Sur-mesure",
    preset: "Création de sites web professionnels",
  },
  {
    num: "02",
    title: "ACQUISITION",
    msg: "Landing · Ads · Leads",
    preset: "Système Complet d’Acquisition Client",
  },
  {
    num: "03",
    title: "SOLUTION WEB",
    msg: "App · Portail · Automatisation",
    preset: "Développement de solutions web personnalisées",
  },
  {
    num: "04",
    title: "SUR-MESURE",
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
  const [selected, setSelected] = useState("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [projectTitle, setProjectTitle] = useState<string>("Nouveau Projet avec DIM");

  const filtered = useMemo(() => {
    if (selected === "ALL") return initialPortfolio;
    return initialPortfolio.filter((item) => item.category === selected);
  }, [initialPortfolio, selected]);

  const startProject = (title: string) => {
    setProjectTitle(title);
    setModalOpen(true);
  };

  return (
    <div className="bg-white text-[#09090B] pt-28 sm:pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Giant 1-word header + Direct Start CTA */}
        <MotionReveal className="pt-6 pb-10 border-b-2 border-dim-line flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-dim-surface font-heading font-bold text-sm uppercase tracking-wider dim-gradient-text mb-4">
              Portfolio DIM
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-7xl tracking-[-0.045em] leading-[0.94] uppercase">
              PROJETS<span className="dim-gradient-text">.</span>
            </h1>
          </div>

          <button
            onClick={() => startProject("Nouveau Projet avec DIM")}
            className="group self-start md:self-auto px-8 py-4 rounded-full bg-[#09090B] hover:dim-gradient-bg text-white font-heading font-bold text-base inline-flex items-center gap-2 transition-all duration-300 hover:scale-[1.03]"
          >
            <span>Commencer un projet</span>
            <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </MotionReveal>

        {/* Real Projects Grid (when projects are added) */}
        {initialPortfolio.length > 0 ? (
          <>
            <div className="py-8 overflow-x-auto scrollbar-none">
              <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#F4F4F6] border border-[#E4E4E7]">
                {CATEGORIES.map((cat) => {
                  const active = selected === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelected(cat.id)}
                      className={`px-5 sm:px-6 py-3 rounded-xl font-heading font-bold text-sm sm:text-base tracking-tight whitespace-nowrap transition-all duration-200 ${
                        active
                          ? "bg-[#09090B] text-white shadow-sm"
                          : "text-[#09090B]/80 hover:text-[#09090B] hover:bg-white"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-6 mb-16">
              {filtered.map((item, idx) => {
                let tags: string[] = [];
                try {
                  tags = JSON.parse(item.tags || "[]");
                } catch {
                  tags = [];
                }

                return (
                  <MotionReveal key={item.id} delay={idx * 0.06} className="h-full">
                    <div className="group h-full flex flex-col rounded-3xl overflow-hidden border-2 border-dim-line bg-white hover:border-[#09090B] transition-all duration-300">
                      <div
                        className={`h-48 sm:h-60 bg-gradient-to-br ${
                          CARD_GRADIENTS[idx % CARD_GRADIENTS.length]
                        } p-6 sm:p-7 flex flex-col justify-between text-white shrink-0`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md font-heading font-bold text-sm uppercase tracking-wider">
                            {SHORT_CAT[item.category] || item.category}
                          </span>

                          <button
                            onClick={() => startProject(`Projet similaire : ${item.title}`)}
                            className="px-5 py-2.5 rounded-full bg-white text-[#09090B] hover:bg-[#09090B] hover:text-white font-heading font-bold text-sm inline-flex items-center gap-1.5 transition-colors shadow-sm"
                          >
                            <span>Similaire</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-end justify-between gap-4">
                          <div className="flex flex-wrap gap-2">
                            {tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="px-3.5 py-1.5 rounded-full bg-black/30 backdrop-blur-sm font-heading font-bold text-xs sm:text-sm text-white"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <span className="font-display font-extrabold text-6xl text-white/20 leading-none select-none">
                            0{idx + 1}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 sm:p-7 flex-1 flex items-center bg-white group-hover:bg-[#09090B] group-hover:text-white transition-colors duration-300">
                        <h2 className="font-display font-bold text-lg sm:text-xl tracking-tight leading-snug">
                          {item.title}
                        </h2>
                      </div>
                    </div>
                  </MotionReveal>
                );
              })}
            </div>
          </>
        ) : (
          /* Clean Empty Portfolio Banner Ready for Real Projects */
          <MotionReveal className="py-12">
            <div className="rounded-3xl border-2 border-dashed border-[#D4D4D8] bg-[#FAFAFB] p-8 sm:p-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-dim-line font-heading font-bold text-sm uppercase tracking-wider text-[#09090B] mb-4">
                  En préparation
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-4xl tracking-[-0.03em] uppercase">
                  NOS RÉALISATIONS ARRIVENT<span className="dim-gradient-text">.</span>
                </h2>
              </div>

              <img
                src="/brand/logo-dim.jpg"
                alt="DIM"
                className="w-16 h-16 aspect-square object-contain rounded-2xl shadow-md shrink-0"
              />
            </div>
          </MotionReveal>
        )}

        {/* ══════════════════════════════════════════════════
            COMMENCER UN PROJET AVEC DIM — Equal Rectangles + 1-Click Launch
        ══════════════════════════════════════════════════ */}
        <section className="pt-6">
          <MotionReveal className="mb-8">
            <span className="font-heading font-bold text-sm uppercase tracking-wider dim-gradient-text block mb-2">
              VOTRE TOUR
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] uppercase">
              COMMENCER UN PROJET<span className="dim-gradient-text">.</span>
            </h2>
          </MotionReveal>

          {/* 4 Strictly Equal Quick-Start Project Rectangles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-5 mb-10">
            {START_OPTIONS.map((opt, idx) => (
              <MotionReveal key={opt.num} delay={idx * 0.05} className="h-full">
                <button
                  onClick={() => startProject(opt.preset)}
                  className="dim-tile group w-full h-full min-h-[190px] text-left rounded-3xl p-7 flex flex-col justify-between overflow-hidden"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-heading font-bold text-sm tracking-widest opacity-55">
                      {opt.num}
                    </span>
                    <div className="w-10 h-10 rounded-full border-2 border-current/25 flex items-center justify-center group-hover:dim-gradient-bg group-hover:border-transparent transition-all duration-300">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="mt-6 min-w-0">
                    <h3 className="font-display font-extrabold text-lg sm:text-xl tracking-tight leading-snug">
                      {opt.title}
                    </h3>
                    <p className="mt-2 font-heading font-bold text-sm opacity-65">
                      {opt.msg}
                    </p>
                  </div>
                </button>
              </MotionReveal>
            ))}
          </div>

          {/* Monumental Direct Launch Banner */}
          <MotionReveal>
            <div className="rounded-[28px] sm:rounded-[32px] bg-[#09090B] text-white p-7 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full dim-gradient-bg opacity-30 blur-3xl pointer-events-none" />

              <div className="relative z-10 flex items-center gap-4">
                <img
                  src="/brand/logo-dim.jpg"
                  alt="DIM"
                  className="w-14 h-14 aspect-square object-contain rounded-2xl shrink-0"
                />
                <div>
                  <span className="block font-heading font-bold text-sm uppercase tracking-wider text-white/70">
                    AVEC DIM
                  </span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight uppercase">
                    LANCEZ VOTRE PROJET<span className="dim-gradient-text">.</span>
                  </h3>
                </div>
              </div>

              <div className="relative z-10 grid grid-cols-2 sm:flex items-center gap-3 w-full lg:w-auto">
                <button
                  onClick={() => startProject("Nouveau Projet avec DIM")}
                  className="group px-6 sm:px-8 py-4 rounded-full bg-white text-[#09090B] hover:dim-gradient-bg hover:text-white font-heading font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-all duration-300"
                >
                  <span>Démarrer</span>
                  <ArrowUpRight className="w-5 h-5" />
                </button>
                <a
                  href="https://wa.me/22896065418"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 sm:px-8 py-4 rounded-full border-2 border-white/25 hover:bg-[#25D366] hover:border-[#25D366] text-white font-heading font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-all duration-300"
                >
                  <MessageCircle className="w-5 h-5" />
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
