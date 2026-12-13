"use client";

import React, { useState, useMemo, useRef } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { RequestModal } from "@/components/RequestModal";
import { MotionReveal } from "@/components/MotionReveal";
import { OfferIllustration, type IllustrationKind } from "@/components/OfferIllustration";

interface CoachingClientProps {
  coachingServices: any[];
  availableServices: { id: string; title: string }[];
}

type TrackId = "ALL" | "ads" | "ia" | "outils" | "contenu";

const TRACKS: {
  id: Exclude<TrackId, "ALL">;
  num: string;
  title: string;
  msg: string;
  illustration: IllustrationKind;
}[] = [
  { id: "ads", num: "01", title: "FACEBOOK ADS", msg: "Campagnes · ROAS", illustration: "ads" },
  {
    id: "ia",
    num: "02",
    title: "INTELLIGENCE ARTIFICIELLE",
    msg: "Prompts · Vitesse",
    illustration: "ia",
  },
  { id: "outils", num: "03", title: "OUTILS", msg: "Web · CRM", illustration: "outils" },
  { id: "contenu", num: "04", title: "CONTENU", msg: "Réseaux · Vidéo", illustration: "contenu" },
];

const TRACK_LABELS: Record<string, string> = {
  ads: "FACEBOOK ADS",
  ia: "INTELLIGENCE ARTIFICIELLE",
  outils: "OUTILS",
  contenu: "CONTENU",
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
    <div className="bg-white text-[#09090B] pt-28 sm:pt-36 pb-24 sm:pb-36">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* 1 Mot Header */}
        <MotionReveal className="pb-10 sm:pb-14 border-b border-dim-line flex items-end justify-between gap-4">
          <h1 className="font-display font-extrabold text-3xl sm:text-6xl tracking-[-0.045em] leading-[0.95] uppercase">
            COACHING<span className="dim-gradient-text">.</span>
          </h1>

          <button
            onClick={() => openModal()}
            className="group px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full bg-[#09090B] hover:dim-gradient-bg text-white font-heading font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-all duration-300"
          >
            <span>Réserver</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </MotionReveal>

        {/* 4 Equal Rectangles with Representative Illustrations — 1 Clic Filtre */}
        <div className="grid grid-cols-2 auto-rows-fr gap-3.5 sm:gap-6 py-10 sm:py-16">
          {TRACKS.map((track, idx) => {
            const isActive = selectedTrack === track.id;

            return (
              <MotionReveal key={track.id} delay={idx * 0.05} className="h-full">
                <button
                  onClick={() => handleTrackClick(track.id)}
                  className={`group w-full h-full min-h-[155px] sm:min-h-[215px] text-left rounded-2xl sm:rounded-3xl p-4 sm:p-8 flex flex-col justify-between overflow-hidden transition-all duration-300 border ${
                    isActive
                      ? "bg-[#09090B] text-white border-[#09090B] shadow-xl -translate-y-0.5"
                      : "dim-tile border-[#E4E4E7]"
                  }`}
                >
                  <div className="flex items-start justify-between w-full gap-2">
                    <div
                      className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? "bg-white/10 text-white"
                          : "bg-dim-surface group-hover:bg-white/10"
                      }`}
                    >
                      <OfferIllustration
                        kind={track.illustration}
                        className="w-10 h-10 sm:w-14 sm:h-14"
                      />
                    </div>
                    <div
                      className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isActive
                          ? "dim-gradient-bg border-transparent text-white rotate-45"
                          : "border-current/25 group-hover:dim-gradient-bg group-hover:border-transparent"
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="mt-5 sm:mt-6 min-w-0">
                    <h2 className="font-display font-extrabold text-[13px] sm:text-xl lg:text-2xl tracking-[-0.025em] leading-snug break-words">
                      {track.title}
                    </h2>
                    <p className="mt-1 font-heading font-semibold text-[11px] sm:text-sm opacity-60">
                      {track.msg}
                    </p>
                  </div>
                </button>
              </MotionReveal>
            );
          })}
        </div>

        {/* Filtered Programs — Clean Minimal List */}
        <section ref={programmesRef} className="pt-6 scroll-mt-28">
          <MotionReveal className="flex items-center justify-between gap-4 mb-8">
            <h2 className="font-display font-extrabold text-xl sm:text-3xl tracking-[-0.035em] uppercase">
              {selectedTrack === "ALL" ? "PROGRAMMES" : TRACK_LABELS[selectedTrack]}
              <span className="dim-gradient-text">.</span>
            </h2>

            {selectedTrack !== "ALL" && (
              <button
                onClick={() => setSelectedTrack("ALL")}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#09090B] text-[#09090B] hover:bg-[#09090B] hover:text-white font-heading font-bold text-xs transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Tout</span>
              </button>
            )}
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-4 sm:gap-6">
            {filteredPrograms.map((cs, idx) => (
              <MotionReveal key={cs.id} delay={idx * 0.03} className="h-full">
                <button
                  onClick={() => openModal(cs.id, cs.title)}
                  className="dim-tile group w-full h-full min-h-[125px] sm:min-h-[155px] text-left rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden"
                >
                  <div className="flex items-center justify-between w-full gap-3">
                    <span className="font-heading font-bold text-xs uppercase tracking-[0.16em] opacity-50">
                      {TRACK_LABELS[inferTrack(cs)]}
                    </span>
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-current/25 flex items-center justify-center shrink-0 group-hover:dim-gradient-bg group-hover:border-transparent transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="mt-4 min-w-0">
                    <h3 className="font-display font-bold text-base sm:text-xl leading-snug tracking-[-0.02em] break-words">
                      {cs.title}
                    </h3>
                    <p className="mt-1.5 font-heading font-medium text-xs sm:text-sm opacity-60">
                      {cs.shortDesc}
                    </p>
                  </div>
                </button>
              </MotionReveal>
            ))}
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
