"use client";

import React, { useState, useMemo, useRef } from "react";
import { ChevronRight, Cpu, Target, Compass, Sparkles, RotateCcw } from "lucide-react";
import { RequestModal } from "@/components/RequestModal";
import { MotionReveal } from "@/components/MotionReveal";

interface CoachingClientProps {
  coachingServices: any[];
  availableServices: { id: string; title: string }[];
}

type TrackId = "ALL" | "ads" | "ia" | "outils" | "contenu";

const TRACKS: {
  id: Exclude<TrackId, "ALL">;
  title: string;
  tag: string;
  icon: any;
}[] = [
  { id: "ads", title: "Facebook Ads", tag: "Campagnes · ROAS", icon: Target },
  {
    id: "ia",
    title: "Intelligence Artificielle",
    tag: "Prompts · Productivité",
    icon: Cpu,
  },
  { id: "outils", title: "Outils Digitaux", tag: "Web · CRM · Autonomie", icon: Compass },
  { id: "contenu", title: "Contenu", tag: "Réseaux · Vidéo", icon: Sparkles },
];

const TRACK_LABELS: Record<string, string> = {
  ads: "Facebook Ads",
  ia: "Intelligence Artificielle",
  outils: "Outils Digitaux",
  contenu: "Contenu",
};

function inferTrack(service: any): Exclude<TrackId, "ALL"> {
  const icon = (service.icon || "").toLowerCase();
  if (icon === "ads" || icon === "ia" || icon === "outils" || icon === "contenu") {
    return icon;
  }
  const text = `${service.title} ${service.slug}`.toLowerCase();
  if (text.includes("ia") || text.includes("intelligence") || text.includes("prompt")) return "ia";
  if (text.includes("ads") || text.includes("publicit")) return "ads";
  if (text.includes("contenu") || text.includes("vidéo")) return "contenu";
  return "outils";
}

export default function CoachingClient({
  coachingServices,
  availableServices,
}: CoachingClientProps) {
  const [selectedTrack, setSelectedTrack] = useState<TrackId>("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<{ id?: string; title?: string }>({
    title: "Coaching Personnalisé",
  });

  const programmesRef = useRef<HTMLElement>(null);

  const openModal = (id?: string, title?: string) => {
    setSelected({ id, title: title || "Coaching Personnalisé" });
    setModalOpen(true);
  };

  const handleTrackClick = (trackId: Exclude<TrackId, "ALL">) => {
    setSelectedTrack((prev) => (prev === trackId ? "ALL" : trackId));
    setTimeout(() => {
      programmesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const filteredPrograms = useMemo(() => {
    if (selectedTrack === "ALL") return coachingServices;
    return coachingServices.filter((cs) => inferTrack(cs) === selectedTrack);
  }, [coachingServices, selectedTrack]);

  return (
    <div className="bg-white text-[#1D1D1F] pt-28 sm:pt-36 pb-24 sm:pb-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header + Visual Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center mb-14 sm:mb-20">
          <MotionReveal className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-semibold dim-gradient-text mb-2">
              Coaching 1-on-1
            </p>
            <h1 className="font-display font-semibold text-3xl sm:text-5xl tracking-[-0.035em] leading-[1.08] text-[#1D1D1F]">
              Maîtrisez les outils modernes.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#6E6E73]">
              Choisissez un domaine ci-dessous pour voir les formations associées.
            </p>
            <div className="mt-7">
              <button
                onClick={() => openModal()}
                className="px-7 py-3 sm:py-3.5 rounded-full bg-[#1D1D1F] hover:opacity-90 text-white text-sm sm:text-base font-medium transition-opacity"
              >
                Demander un coaching
              </button>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.06} className="lg:col-span-6">
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden bg-[#F5F5F7] border border-black/[0.04]">
              <img
                src="/images/service-coaching.jpg"
                alt="Coaching Digital DIM"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </MotionReveal>
        </div>

        {/* 4 Equal Interactive Domain Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-3.5 sm:gap-6 mb-16 sm:mb-20">
          {TRACKS.map((track, idx) => {
            const Icon = track.icon;
            const isActive = selectedTrack === track.id;

            return (
              <MotionReveal key={track.id} delay={idx * 0.04} className="h-full">
                <button
                  onClick={() => handleTrackClick(track.id)}
                  className={`w-full h-full min-h-[130px] sm:min-h-[170px] text-left rounded-2xl sm:rounded-3xl p-5 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                    isActive
                      ? "bg-[#1D1D1F] text-white shadow-xl -translate-y-0.5"
                      : "studio-card text-[#1D1D1F]"
                  }`}
                >
                  <div
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center ${
                      isActive ? "dim-gradient-bg text-white" : "bg-white text-[#1D1D1F]"
                    }`}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>

                  <div className="mt-4">
                    <h2 className="font-display font-semibold text-sm sm:text-lg leading-snug tracking-[-0.015em]">
                      {track.title}
                    </h2>
                    <p
                      className={`mt-1 text-xs ${
                        isActive ? "text-white/65" : "text-[#6E6E73]"
                      }`}
                    >
                      {track.tag}
                    </p>
                  </div>
                </button>
              </MotionReveal>
            );
          })}
        </div>

        {/* Filtered Programs */}
        <section ref={programmesRef} className="scroll-mt-28">
          <MotionReveal className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.025em] text-[#1D1D1F]">
              {selectedTrack === "ALL"
                ? "Programmes disponibles"
                : TRACK_LABELS[selectedTrack]}
            </h2>

            {selectedTrack !== "ALL" && (
              <button
                onClick={() => setSelectedTrack("ALL")}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5F5F7] hover:bg-[#1D1D1F] hover:text-white text-xs sm:text-sm font-medium transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Tout afficher</span>
              </button>
            )}
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-5 sm:gap-6">
            {filteredPrograms.map((cs, idx) => {
              const trackKey = inferTrack(cs);
              return (
                <MotionReveal key={cs.id} delay={idx * 0.03} className="h-full">
                  <button
                    onClick={() => openModal(cs.id, cs.title)}
                    className="studio-card-white group w-full h-full min-h-[155px] text-left rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-xs font-semibold text-[#6E6E73]">
                        {TRACK_LABELS[trackKey]}
                      </span>
                      <h3 className="mt-1.5 font-display font-semibold text-base sm:text-lg text-[#1D1D1F] leading-snug tracking-[-0.015em]">
                        {cs.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#6E6E73]">{cs.shortDesc}</p>
                    </div>

                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[#1432FF]">
                      <span>Choisir</span>
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </button>
                </MotionReveal>
              );
            })}
          </div>
        </section>
      </div>

      <RequestModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialServiceId={selected.id}
        initialServiceName={selected.title}
        availableServices={availableServices}
      />
    </div>
  );
}
