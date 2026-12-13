"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { RequestModal } from "@/components/RequestModal";
import { MotionReveal } from "@/components/MotionReveal";

interface HomeClientProps {
  services: any[];
  portfolio: any[];
  settings: any;
  availableServices: { id: string; title: string }[];
}

const CATEGORY_SHORT: Record<string, string> = {
  "Création & Dév Web": "WEB",
  "Marketing & Acquisition": "ACQUISITION",
  "Vente & Paiement": "VENTE",
  "Communication & Contenu": "CONTENU",
  "Design & Identité": "DESIGN",
  "Coaching & Accompagnement": "COACHING",
};

const MARQUEE_WORDS = [
  "WEB",
  "FACEBOOK ADS",
  "E-COMMERCE",
  "TUNNELS",
  "BRANDING",
  "COACHING IA",
  "ACQUISITION",
  "DESIGN",
];

const PILLARS = [
  {
    num: "01",
    title: "CRÉER",
    tag: "Web · E-commerce · Apps",
    href: "/services",
  },
  {
    num: "02",
    title: "VENDRE",
    tag: "Ads · Tunnels · Acquisition",
    href: "/services",
  },
  {
    num: "03",
    title: "MAÎTRISER",
    tag: "Coaching · IA · Outils",
    href: "/coaching",
  },
];

const PROJECT_ACCENTS = [
  "from-[#1432FF] via-[#5E20F0] to-[#F200A6]",
  "from-[#09090B] via-[#1432FF] to-[#8F12E6]",
  "from-[#F200A6] via-[#8F12E6] to-[#1432FF]",
  "from-[#09090B] via-[#3F127A] to-[#F200A6]",
];

export default function HomeClient({
  services,
  portfolio,
  settings,
  availableServices,
}: HomeClientProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<{
    id?: string;
    title?: string;
  }>({});

  const whatsapp = (settings?.whatsapp || "22896065418").replace(/[^0-9]/g, "");

  const openRequest = (id?: string, title?: string) => {
    setSelectedService({ id, title });
    setModalOpen(true);
  };

  return (
    <div className="bg-white text-[#09090B]">
      {/* ══════════════════════════════════════════════════
          1. HERO — Monumental Dark Typography + Untouched Logo
      ══════════════════════════════════════════════════ */}
      <section className="min-h-[86svh] sm:min-h-[92vh] flex flex-col justify-between max-w-7xl mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-8 sm:pb-12">
        {/* Top bar: Untouched Official Logo + Agency Name */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4 min-w-0">
            <img
              src="/brand/logo-dim.jpg"
              alt="DIM — Digital Influence Marketing"
              className="w-14 h-14 sm:w-20 sm:h-20 aspect-square object-contain rounded-2xl shadow-lg shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-heading font-bold text-xs sm:text-sm uppercase tracking-[0.18em] dim-gradient-text">
                AGENCE DIGITALE
              </span>
              <span className="font-display font-extrabold text-base sm:text-2xl tracking-tight text-[#09090B] leading-tight">
                DIGITAL INFLUENCE MARKETING
              </span>
            </div>
          </div>
        </motion.div>

        {/* Center Giant Sculptural Headline — 3 Words, Maximum Visual Pull */}
        <div className="my-8 sm:my-14">
          <motion.h1
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-extrabold text-[40px] xs:text-[46px] sm:text-[68px] lg:text-[88px] leading-[0.96] tracking-[-0.045em] text-[#09090B] uppercase break-words"
          >
            <span className="block">CRÉER.</span>
            <span className="block">ACQUÉRIR.</span>
            <span className="block">
              DOMINER<span className="dim-gradient-text">.</span>
            </span>
          </motion.h1>
        </div>

        {/* Bottom Action Strip — 1 Info, 1 Click (Mobile 2-col native grid) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-6 sm:pt-8 border-t border-dim-line"
        >
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <button
              onClick={() => openRequest()}
              className="col-span-2 sm:col-span-1 group px-7 sm:px-8 py-4 rounded-full bg-[#09090B] hover:dim-gradient-bg text-white font-heading font-bold text-base tracking-tight inline-flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.03]"
            >
              <span>Démarrer</span>
              <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <Link
              href="/services"
              className="group px-5 sm:px-8 py-3.5 sm:py-4 rounded-full border-2 border-[#09090B] text-[#09090B] hover:bg-[#09090B] hover:text-white font-heading font-bold text-sm sm:text-base tracking-tight inline-flex items-center justify-center gap-1.5 transition-all duration-300"
            >
              <span>Services</span>
              <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 sm:px-6 py-3.5 sm:py-4 rounded-full bg-dim-surface hover:bg-[#25D366] hover:text-white text-[#09090B] font-heading font-bold text-sm sm:text-base inline-flex items-center justify-center gap-1.5 transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>WhatsApp</span>
            </a>
          </div>

          <span className="font-heading font-bold text-sm sm:text-base uppercase tracking-[0.16em] text-[#09090B]/70 text-center sm:text-right">
            WEB · ADS · VENTE · IA
          </span>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════
          2. KINETIC MARQUEE — High-Attention Motion Strip
      ══════════════════════════════════════════════════ */}
      <div className="border-y border-[#09090B] bg-[#09090B] text-white py-5 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-10">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, idx) => (
            <div key={idx} className="flex items-center gap-10 shrink-0">
              <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight uppercase">
                {word}
              </span>
              <span className="w-2.5 h-2.5 rounded-full dim-gradient-bg shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          3. 3 PILIERS — 1 Mot · 1 Info · 1 Clic
      ══════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-fr gap-4 sm:gap-5">
          {PILLARS.map((pillar, idx) => (
            <MotionReveal key={pillar.num} delay={idx * 0.08} className="h-full">
              <Link
                href={pillar.href}
                className="dim-tile group h-full rounded-3xl p-6 sm:p-8 min-h-[165px] sm:min-h-[215px] flex flex-col justify-between overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-sm sm:text-base tracking-widest opacity-60">
                    {pillar.num}
                  </span>
                  <div className="w-11 h-11 rounded-full border-2 border-current/25 flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 shrink-0">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                <div className="min-w-0 mt-5 sm:mt-0">
                  <h2 className="font-display font-extrabold text-[22px] sm:text-[24px] lg:text-[26px] xl:text-[30px] tracking-[-0.03em] leading-tight whitespace-nowrap">
                    {pillar.title}
                  </h2>
                  <p className="mt-2.5 sm:mt-3 font-heading font-bold text-sm uppercase tracking-wider opacity-70">
                    {pillar.tag}
                  </p>
                </div>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          4. SERVICES INDEX — Interactive Dark-Type Rows (Zero Text Bloat)
      ══════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <MotionReveal className="flex items-end justify-between gap-4 mb-10">
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] uppercase text-[#09090B]">
            EXPERTISES<span className="dim-gradient-text">.</span>
          </h2>
          <Link
            href="/services"
            className="group inline-flex items-center gap-1.5 font-heading font-bold text-sm sm:text-base uppercase tracking-wider text-[#09090B] hover:dim-gradient-text transition-colors"
          >
            <span>Tout ({availableServices.length})</span>
            <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </MotionReveal>

        <div className="border-t border-dim-line">
          {services.map((service, idx) => (
            <MotionReveal key={service.id} delay={idx * 0.04}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex items-center justify-between gap-3 sm:gap-4 py-5 sm:py-7 px-3 sm:px-6 -mx-3 sm:-mx-6 border-b border-dim-line hover:bg-[#09090B] hover:text-white active:bg-[#09090B] active:text-white rounded-2xl transition-all duration-300"
              >
                <div className="flex items-start sm:items-center gap-3.5 sm:gap-8 min-w-0">
                  <span className="font-heading font-bold text-sm tracking-widest opacity-55 shrink-0 mt-1 sm:mt-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <span className="sm:hidden inline-block mb-1.5 text-xs font-heading font-bold uppercase tracking-wider dim-gradient-text">
                      {CATEGORY_SHORT[service.category] || service.category}
                    </span>
                    <h3 className="font-display font-bold text-lg sm:text-2xl tracking-[-0.02em] leading-snug break-words">
                      {service.title}
                    </h3>
                    <p className="mt-1 font-heading font-bold text-xs sm:text-sm opacity-60">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 sm:gap-5 shrink-0">
                  <span className="hidden sm:inline-block px-4 py-1.5 rounded-full bg-dim-surface group-hover:bg-white/15 text-xs sm:text-sm font-heading font-bold uppercase tracking-wider">
                    {CATEGORY_SHORT[service.category] || service.category}
                  </span>
                  <div className="w-11 h-11 rounded-full border-2 border-current/25 flex items-center justify-center group-hover:dim-gradient-bg group-hover:border-transparent transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          5. PROJETS — Visual Showcase Grid (Zero Paragraphs)
      ══════════════════════════════════════════════════ */}
      {portfolio && portfolio.length > 0 && (
        <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <MotionReveal className="flex items-end justify-between gap-4 mb-10">
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] uppercase text-[#09090B]">
              PROJETS<span className="dim-gradient-text">.</span>
            </h2>
            <Link
              href="/realisations"
              className="inline-flex items-center gap-1.5 font-heading font-bold text-sm sm:text-base uppercase tracking-wider text-[#09090B] hover:dim-gradient-text transition-colors"
            >
              <span>Voir tout</span>
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-5">
            {portfolio.map((item, idx) => (
              <MotionReveal key={item.id} delay={idx * 0.07} className="h-full">
                <Link
                  href="/realisations"
                  className="group relative h-full flex flex-col rounded-3xl overflow-hidden border border-dim-line bg-white"
                >
                  {/* Sculptural Visual Canvas */}
                  <div
                    className={`h-52 sm:h-60 w-full bg-gradient-to-br ${
                      PROJECT_ACCENTS[idx % PROJECT_ACCENTS.length]
                    } p-7 flex flex-col justify-between text-white relative overflow-hidden`}
                  >
                    <div className="flex items-center justify-between relative z-10">
                      <span className="px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md font-heading font-bold text-sm uppercase tracking-wider">
                        {CATEGORY_SHORT[item.category] || item.category}
                      </span>
                      <span className="w-11 h-11 rounded-full bg-white text-[#09090B] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                        <ArrowUpRight className="w-5 h-5" />
                      </span>
                    </div>

                    <span className="font-display font-extrabold text-6xl sm:text-7xl tracking-tighter text-white/15 leading-none select-none self-end">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Minimal Title Bar */}
                  <div className="p-6 flex items-center justify-between gap-4 bg-white group-hover:bg-[#09090B] group-hover:text-white transition-colors duration-300">
                    <h3 className="font-display font-bold text-lg sm:text-xl tracking-tight leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              </MotionReveal>
            ))}
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════════
          5B. MÉTHODE — 3 Étapes, 3 Rectangles Égaux
      ══════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <MotionReveal className="mb-10">
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] uppercase text-[#09090B]">
            MÉTHODE<span className="dim-gradient-text">.</span>
          </h2>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-fr gap-4 sm:gap-5">
          {[
            { num: "01", title: "ÉCHANGE", tag: "Besoin · Objectif" },
            { num: "02", title: "STRATÉGIE", tag: "Plan · Exécution" },
            { num: "03", title: "RÉSULTATS", tag: "Croissance · Suivi" },
          ].map((step, idx) => (
            <MotionReveal key={step.num} delay={idx * 0.07} className="h-full">
              <div className="dim-tile h-full rounded-3xl p-6 sm:p-8 min-h-[160px] sm:min-h-[195px] flex flex-col justify-between overflow-hidden">
                <span className="font-heading font-bold text-sm tracking-widest opacity-55">
                  {step.num}
                </span>
                <div className="mt-5">
                  <h3 className="font-display font-extrabold text-[22px] sm:text-[26px] lg:text-[28px] tracking-[-0.03em] leading-tight whitespace-nowrap">
                    {step.title}
                  </h3>
                  <p className="mt-2 font-heading font-bold text-sm uppercase tracking-wider opacity-65">
                    {step.tag}
                  </p>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          6. MONUMENTAL 1-CLICK CTA
      ══════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-24">
        <MotionReveal>
          <div className="rounded-[28px] sm:rounded-[32px] bg-[#09090B] text-white p-7 sm:p-16 lg:p-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8 sm:gap-10 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full dim-gradient-bg opacity-30 blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-5 sm:mb-6">
                <img
                  src="/brand/logo-dim.jpg"
                  alt="DIM"
                  className="w-11 h-11 sm:w-12 sm:h-12 aspect-square object-contain rounded-xl"
                />
                <span className="font-heading font-bold text-sm uppercase tracking-[0.18em] text-white/75">
                  PRÊT ?
                </span>
              </div>
              <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-[-0.045em] leading-[0.95] uppercase">
                LANCEZ<span className="dim-gradient-text">.</span>
              </h2>
            </div>

            <div className="relative z-10 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => openRequest()}
                className="group px-5 sm:px-9 py-4 sm:py-5 rounded-full bg-white text-[#09090B] hover:dim-gradient-bg hover:text-white font-heading font-bold text-sm sm:text-lg inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-all duration-300 hover:scale-[1.03]"
              >
                <span>Démarrer</span>
                <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 sm:px-8 py-4 sm:py-5 rounded-full border border-white/25 hover:bg-[#25D366] hover:border-[#25D366] text-white font-heading font-bold text-sm sm:text-lg inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </MotionReveal>
      </section>

      <RequestModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialServiceId={selectedService.id}
        initialServiceName={selectedService.title}
        availableServices={availableServices}
      />
    </div>
  );
}

