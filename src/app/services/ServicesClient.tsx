"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";

interface Service {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDesc: string;
  order: number;
}

const CATEGORIES = [
  { id: "ALL", label: "Tout" },
  { id: "Création & Dév Web", label: "Web" },
  { id: "Marketing & Acquisition", label: "Acquisition" },
  { id: "Vente & Paiement", label: "Vente" },
  { id: "Communication & Contenu", label: "Contenu" },
  { id: "Design & Identité", label: "Design" },
  { id: "Coaching & Accompagnement", label: "Coaching" },
];

const SHORT_CAT: Record<string, string> = {
  "Création & Dév Web": "WEB",
  "Marketing & Acquisition": "ACQUISITION",
  "Vente & Paiement": "VENTE",
  "Communication & Contenu": "CONTENU",
  "Design & Identité": "DESIGN",
  "Coaching & Accompagnement": "COACHING",
};

export default function ServicesClient({
  initialServices,
}: {
  initialServices: Service[];
}) {
  const [selected, setSelected] = useState("ALL");

  const filtered = useMemo(() => {
    if (selected === "ALL") return initialServices;
    return initialServices.filter((s) => s.category === selected);
  }, [initialServices, selected]);

  return (
    <div className="bg-white text-[#09090B] pt-28 sm:pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Giant 1-word header */}
        <MotionReveal className="pt-6 pb-10 border-b-2 border-dim-line flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h1 className="font-display font-extrabold text-4xl sm:text-7xl tracking-[-0.045em] leading-[0.94] uppercase">
            SERVICES<span className="dim-gradient-text">.</span>
          </h1>
          <span className="inline-flex px-4 py-2 rounded-full bg-dim-surface font-heading font-bold text-sm uppercase tracking-wider text-[#09090B] self-start md:self-auto">
            {filtered.length} Prestations
          </span>
        </MotionReveal>

        {/* Sleek Segmented Tab Bar */}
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

        {/* Strictly Equal Rectangles — 1-3 mots · 1 info · 1 message · 1 clic */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-5">
          {filtered.map((service, idx) => (
            <MotionReveal
              key={service.id}
              delay={Math.min(idx * 0.03, 0.18)}
              className="h-full"
            >
              <Link
                href={`/services/${service.slug}`}
                className="dim-tile group h-full min-h-[215px] rounded-3xl p-7 flex flex-col justify-between overflow-hidden"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="px-4 py-1.5 rounded-full bg-dim-surface group-hover:bg-white/15 text-xs sm:text-sm font-heading font-bold uppercase tracking-wider">
                    {SHORT_CAT[service.category] || service.category}
                  </span>
                  <span className="font-heading font-bold text-sm tracking-widest opacity-55">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-6 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="font-display font-bold text-lg sm:text-xl leading-snug tracking-[-0.02em] break-words">
                      {service.title}
                    </h2>
                    <p className="mt-2 font-heading font-bold text-sm opacity-65 truncate">
                      {service.shortDesc}
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-full border-2 border-current/25 flex items-center justify-center shrink-0 group-hover:dim-gradient-bg group-hover:border-transparent transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
