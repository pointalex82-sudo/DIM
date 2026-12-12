"use client";

import React, { useState, useMemo, useRef } from "react";
import { ArrowUpRight, Cpu, Target, Compass, Sparkles, RotateCcw } from "lucide-react";
import { RequestModal } from "@/components/RequestModal";
import { MotionReveal } from "@/components/MotionReveal";

interface CoachingClientProps {
  coachingServices: any[];
  availableServices: { id: string; title: string }[];
}

type TrackId = "ALL" | "ads" | "ia" | "outils" | "contenu";

const TRACKS: {
  id: Exclude<TrackId, "ALL">;
  num: string;
  title: string;
  tag: string;
  icon: any;
}[] = [
  {
    id: "ads",
    num: "01",
    title: "FACEBOOK ADS",
    tag: "Campagnes · ROAS",
    icon: Target,
  },
  {
    id: "ia",
    num: "02",
    title: "INTELLIGENCE ARTIFICIELLE",
    tag: "Prompts · Productivité",
    icon: Cpu,
  },
  {
    id: "outils",
    num: "03",
    title: "OUTILS DIGITAUX",
    tag: "Web · CRM · Autonomie",
    icon: Compass,
  },
  {
    id: "contenu",
    num: "04",
    title: "CONTENU",
    tag: "Réseaux · Vidéo · Impact",
    icon: Sparkles,
  },
];

const TRACK_LABELS: Record<string, string> = {
  ads: "FACEBOOK ADS",
  ia: "INTELLIGENCE ARTIFICIELLE",
  outils: "OUTILS DIGITAUX",
  contenu: "CONTENU",
};

function inferTrack(service: any): Exclude<TrackId, "ALL"> {
  const icon = (service.icon || "").toLowerCase();
  if (icon === "ads" || icon === "ia" || icon === "outils" || icon === "contenu") {
    return icon;
  }
  const text = `${service.title} ${service.slug} ${service.shortDesc}`.toLowerCase();
  if (text.includes("ia") || text.includes("intelligence") || text.includes("prompt")) return "ia";
  if (text.includes("ads") || text.includes("publicit") || text.includes("facebook")) return "ads";
  if (text.includes("contenu") || text.includes("vidéo") || text.includes("video") || text.includes("reels")) return "contenu";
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

  const countByTrack = useMemo(() => {
    const counts: Record<string, number> = { ads: 0, ia: 0, outils: 0, contenu: 0 };
    coachingServices.forEach((cs) => {
      const t = inferTrack(cs);
      counts[t] = (counts[t] || 0) + 1;
    });
    return counts;
  }, [coachingServices]);

  return (
    <div className="bg-white text-[#09090B] pt-28 sm:pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Giant 1-word Header */}
        <MotionReveal className="pt-6 pb-10 border-b-2 border-dim-line flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-dim-surface font-heading font-bold text-sm uppercase tracking-wider dim-gradient-text mb-4">
              1-on-1 · Pratique
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-7xl tracking-[-0.045em] leading-[0.94] uppercase">
              COACHING<span className="dim-gradient-text">.</span>
            </h1>
          </div>

          <button
            onClick={() => openModal()}
            className="group self-start md:self-auto px-8 py-4 rounded-full bg-[#09090B] hover:dim-gradient-bg text-white font-heading font-bold text-base inline-flex items-center gap-2 transition-all duration-300 hover:scale-[1.03]"
          >
            <span>Réserver</span>
            <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </MotionReveal>

        {/* 4 STRICTLY EQUAL RECTANGLES — Click to filter programs by theme */}
        <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-5 py-12 sm:py-14">
          {TRACKS.map((track, idx) => {
            const Icon = track.icon;
            const isActive = selectedTrack === track.id;

            return (
              <MotionReveal key={track.id} delay={idx * 0.06} className="h-full">
                <button
                  onClick={() => handleTrackClick(track.id)}
                  className={`group w-full h-full min-h-[205px] sm:min-h-[225px] text-left rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden transition-all duration-300 border-2 ${
                    isActive
                      ? "bg-[#09090B] text-white border-[#09090B] shadow-[0_24px_48px_-18px_rgba(20,50,255,0.35),0_12px_30px_-14px_rgba(242,0,166,0.3)] -translate-y-1"
                      : "dim-tile border-[#E4E4E7]"
                  }`}
                >
                  <div className="flex items-center justify-between w-full gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors shrink-0 ${
                        isActive
                          ? "dim-gradient-bg text-white"
                          : "bg-dim-surface group-hover:bg-white/15"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`px-3.5 py-1.5 rounded-full font-heading font-bold text-xs uppercase tracking-wider ${
                          isActive
                            ? "bg-white/15 text-white"
                            : "bg-dim-surface group-hover:bg-white/15"
                        }`}
                      >
                        {countByTrack[track.id] || 0} prog.
                      </span>
                      <div
                        className={`w-11 h-11 rounded-full border-2 flex items-center justify-center transition-all duration-300 shrink-0 ${
                          isActive
                            ? "dim-gradient-bg border-transparent text-white rotate-45"
                            : "border-current/25 group-hover:dim-gradient-bg group-hover:border-transparent"
                        }`}
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 min-w-0">
                    <span className="font-heading font-bold text-sm uppercase tracking-wider opacity-65 block">
                      {track.num} · {track.tag}
                    </span>
                    <h2 className="font-display font-extrabold text-xl sm:text-[22px] lg:text-[25px] tracking-[-0.025em] leading-snug mt-2 break-words">
                      {track.title}
                    </h2>
                  </div>
                </button>
              </MotionReveal>
            );
          })}
        </div>

        {/* Grouped Programs Section — Strictly Filtered by Selected Track */}
        <section ref={programmesRef} className="pt-6 scroll-mt-28">
          <MotionReveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.035em] uppercase">
                {selectedTrack === "ALL"
                  ? "PROGRAMMES"
                  : TRACK_LABELS[selectedTrack]}
                <span className="dim-gradient-text">.</span>
              </h2>
              <span className="px-4 py-1.5 rounded-full bg-dim-surface font-heading font-bold text-sm uppercase tracking-wider text-[#09090B]">
                {filteredPrograms.length}
              </span>
            </div>

            {selectedTrack !== "ALL" && (
              <button
                onClick={() => setSelectedTrack("ALL")}
                className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-[#09090B] text-[#09090B] hover:bg-[#09090B] hover:text-white font-heading font-bold text-sm transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Tout voir</span>
              </button>
            )}
          </MotionReveal>

          {/* Equal-height Program Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-5">
            {filteredPrograms.map((cs, idx) => {
              const trackKey = inferTrack(cs);
              return (
                <MotionReveal key={cs.id} delay={idx * 0.04} className="h-full">
                  <button
                    onClick={() => openModal(cs.id, cs.title)}
                    className="dim-tile group w-full h-full min-h-[210px] text-left rounded-3xl p-7 flex flex-col justify-between overflow-hidden"
                  >
                    <div className="flex items-center justify-between w-full gap-3">
                      <span className="px-3.5 py-1.5 rounded-full bg-dim-surface group-hover:bg-white/15 font-heading font-bold text-xs uppercase tracking-wider">
                        {TRACK_LABELS[trackKey]}
                      </span>
                      <div className="w-10 h-10 rounded-full border-2 border-current/25 flex items-center justify-center shrink-0 group-hover:dim-gradient-bg group-hover:border-transparent transition-all duration-300">
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="mt-6 min-w-0">
                      <h3 className="font-display font-bold text-xl leading-snug tracking-[-0.02em] break-words">
                        {cs.title}
                      </h3>
                      <p className="mt-2.5 font-heading font-bold text-sm opacity-65">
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
