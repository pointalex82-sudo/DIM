"use client";

import React, { useState, useMemo, useRef } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { RequestModal } from "@/components/RequestModal";
import { MotionReveal } from "@/components/MotionReveal";
import { DimVisualStage } from "@/components/DimVisualStage";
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
    <div className="bg-white text-[#09090B] pt-24 sm:pt-32 pb-20 sm:pb-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header + Looping Theme 4 & 2 Visual Stage */}
        <MotionReveal className="pb-10 sm:pb-14 border-b border-dim-line">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dim-surface border border-dim-line font-heading font-bold text-[11px] uppercase tracking-[0.16em] mb-5">
                <span className="w-1.5 h-1.5 rounded-full dim-gradient-bg" />
                FORMATIONS & IA
              </span>

              <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-[-0.035em] leading-none uppercase">
                COACHING<span className="dim-gradient-text">.</span>
              </h1>

              <div className="mt-7 sm:mt-9">
                <button
                  onClick={() => openModal()}
                  className="group px-7 sm:px-8 py-3.5 rounded-full bg-[#09090B] hover:dim-gradient-bg text-white font-heading font-bold text-sm inline-flex items-center gap-2 transition-all duration-300"
                >
                  <span>Réserver</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <DimVisualStage initialIndex={1} aspectClass="aspect-[16/9]" />
            </div>
          </div>
        </MotionReveal>

        {/* 4 Strictly Equal Track Boxes — Perfectly Fitted Inside Each Case */}
        <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-4 sm:gap-6 py-10 sm:py-14">
          {TRACKS.map((track, idx) => {
            const isActive = selectedTrack === track.id;

            return (
              <MotionReveal key={track.id} delay={idx * 0.05} className="h-full">
                <button
                  onClick={() => handleTrackClick(track.id)}
                  className={`group w-full h-full min-h-[168px] sm:min-h-[210px] text-left rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5 overflow-hidden transition-all duration-300 border ${
                    isActive
                      ? "bg-[#09090B] text-white border-[#09090B] shadow-xl -translate-y-0.5"
                      : "dim-tile border-[#E4E4E7]"
                  }`}
                >
                  <div className="flex items-start justify-between w-full gap-3">
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? "bg-white/10 text-white"
                          : "bg-dim-surface group-hover:bg-white/10"
                      }`}
                    >
                      <OfferIllustration
                        kind={track.illustration}
                        className="w-10 h-10 sm:w-12 sm:h-12"
                      />
                    </div>
                    <div
                      className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isActive
                          ? "dim-gradient-bg border-transparent text-white rotate-45"
                          : "border-current/25 group-hover:dim-gradient-bg group-hover:border-transparent"
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="min-w-0 w-full">
                    <span className="font-heading font-bold text-[11px] uppercase tracking-[0.18em] opacity-50 block mb-1">
                      {track.num} · {track.msg}
                    </span>
                    <h2 className="font-display font-extrabold text-lg sm:text-xl lg:text-2xl tracking-[-0.02em] leading-snug break-words">
                      {track.title}
                    </h2>
                  </div>
                </button>
              </MotionReveal>
            );
          })}
        </div>

        {/* Filtered Programs */}
        <section ref={programmesRef} className="pt-4 scroll-mt-28">
          <MotionReveal className="flex flex-wrap items-center justify-between gap-4 mb-7 sm:mb-9">
            <h2 className="font-display font-extrabold text-xl sm:text-3xl tracking-[-0.03em] uppercase">
              {selectedTrack === "ALL" ? "PROGRAMMES" : TRACK_LABELS[selectedTrack]}
              <span className="dim-gradient-text">.</span>
            </h2>

            {selectedTrack !== "ALL" && (
              <button
                onClick={() => setSelectedTrack("ALL")}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#09090B] text-[#09090B] hover:bg-[#09090B] hover:text-white font-heading font-bold text-xs transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Tout voir</span>
              </button>
            )}
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-4 sm:gap-6">
            {filteredPrograms.map((cs, idx) => {
              const trackKey = inferTrack(cs);
              return (
                <MotionReveal key={cs.id} delay={idx * 0.03} className="h-full">
                  <button
                    onClick={() => openModal(cs.id, cs.title)}
                    className="dim-tile group w-full h-full min-h-[145px] sm:min-h-[168px] text-left rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5 overflow-hidden"
                  >
                    <div className="flex items-start justify-between w-full gap-3">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-dim-surface group-hover:bg-white/10 flex items-center justify-center shrink-0 transition-colors">
                        <OfferIllustration
                          kind={trackKey}
                          className="w-8 h-8 sm:w-9 sm:h-9"
                        />
                      </div>
                      <div className="w-9 h-9 rounded-full border border-current/25 flex items-center justify-center shrink-0 group-hover:dim-gradient-bg group-hover:border-transparent transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="min-w-0 w-full">
                      <span className="font-heading font-bold text-[11px] uppercase tracking-[0.16em] opacity-50 block mb-1">
                        {TRACK_LABELS[trackKey]}
                      </span>
                      <h3 className="font-display font-extrabold text-base sm:text-lg leading-snug tracking-[-0.015em] break-words">
                        {cs.title}
                      </h3>
                      <p className="mt-1 font-heading font-medium text-xs sm:text-sm opacity-65">
                        {cs.shortDesc}
                      </p>
                    </div>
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
