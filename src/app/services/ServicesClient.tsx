"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";

interface Service {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDesc: string;
  image: string;
  order: number;
}

const CATEGORIES = [
  { id: "ALL", label: "Tout" },
  { id: "Web", label: "Web" },
  { id: "Acquisition", label: "Acquisition" },
];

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
    <div className="bg-white text-[#1D1D1F] pt-28 sm:pt-36 pb-24 sm:pb-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Calm Apple-style Header */}
        <MotionReveal className="max-w-2xl mb-10 sm:mb-14">
          <p className="text-xs sm:text-sm font-semibold dim-gradient-text mb-2">
            Nos services
          </p>
          <h1 className="font-display font-semibold text-3xl sm:text-5xl tracking-[-0.035em] leading-[1.08] text-[#1D1D1F]">
            Six solutions claires.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#6E6E73]">
            Choisissez ce dont vous avez besoin pour avancer vite.
          </p>
        </MotionReveal>

        {/* Ultra-Simple 3-Tab Filter + Direct Coaching Link */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F5F5F7]">
            {CATEGORIES.map((cat) => {
              const active = selected === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelected(cat.id)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-[#1D1D1F] text-white"
                      : "text-[#6E6E73] hover:text-[#1D1D1F]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <Link
            href="/coaching"
            className="inline-flex items-center gap-1 text-sm font-medium text-[#1432FF] hover:underline underline-offset-4"
          >
            <span>Vous cherchez du coaching ?</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Clean Equal Visual Cards — Airy, Zero Overload */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-6 sm:gap-8">
          {filtered.map((service, idx) => (
            <MotionReveal key={service.id} delay={idx * 0.04} className="h-full">
              <Link
                href={`/services/${service.slug}`}
                className="studio-card group h-full rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EBEBF0]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-[#6E6E73]">
                      {service.category}
                    </span>
                    <h2 className="mt-1.5 font-display font-semibold text-lg sm:text-xl leading-snug tracking-[-0.02em] text-[#1D1D1F]">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#6E6E73]">
                      {service.shortDesc}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-[#1432FF]">
                    <span>Découvrir</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
