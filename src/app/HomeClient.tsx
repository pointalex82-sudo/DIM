"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { RequestModal } from "@/components/RequestModal";
import { MotionReveal } from "@/components/MotionReveal";
import { DimVisualStage } from "@/components/DimVisualStage";
import {
  OfferIllustration,
  getServiceIllustration,
  type IllustrationKind,
} from "@/components/OfferIllustration";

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

interface HomeClientProps {
  services: any[];
  portfolio: any[];
  settings: any;
  availableServices: { id: string; title: string }[];
}

const PILLARS: {
  num: string;
  title: string;
  msg: string;
  href: string;
  illustration: IllustrationKind;
}[] = [
  {
    num: "01",
    title: "CRÉER",
    msg: "Sites & Solutions Web",
    href: "/services",
    illustration: "webpro",
  },
  {
    num: "02",
    title: "VENDRE",
    msg: "Acquisition Client",
    href: "/services",
    illustration: "funnel",
  },
  {
    num: "03",
    title: "MAÎTRISER",
    msg: "Coaching & IA",
    href: "/coaching",
    illustration: "ia",
  },
];

export default function HomeClient({
  services,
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
    <div className="bg-transparent text-[#09090B]">
      {/* ══════════════════════════════════════════════════
          1. HERO — Typographie Monumentale + Grande Scène Cinématique Thèmes 4 & 2
      ══════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-24 sm:pt-32 lg:pt-36 pb-12 sm:pb-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12 mb-10 sm:mb-14">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-dim-line mb-6"
            >
              <span className="w-2 h-2 rounded-full dim-gradient-bg animate-pulse" />
              <span className="font-heading font-bold text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#09090B]">
                AGENCE DIGITALE
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-black text-[38px] sm:text-[58px] lg:text-[70px] xl:text-[78px] leading-[0.98] tracking-[-0.038em] text-[#09090B] uppercase"
            >
              <span className="block">CRÉER.</span>
              <span className="block">ACQUÉRIR.</span>
              <span className="block">
                DOMINER<span className="dim-gradient-text">.</span>
              </span>
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5 lg:pb-2"
          >
            <button
              onClick={() => openRequest()}
              className="col-span-2 sm:col-span-1 group px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#09090B] hover:dim-gradient-bg text-white font-heading font-bold text-sm sm:text-[15px] inline-flex items-center justify-center gap-2 shadow-lg transition-all duration-300 hover:scale-[1.02]"
            >
              <span>Démarrer</span>
              <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <Link
              href="/services"
              className="group px-5 sm:px-7 py-3 sm:py-4 rounded-full bg-white/85 backdrop-blur-md border border-[#09090B] sm:border-2 text-[#09090B] hover:bg-[#09090B] hover:text-white font-heading font-bold text-xs sm:text-[15px] inline-flex items-center justify-center gap-1.5 transition-all duration-300"
            >
              <span>Services</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 sm:px-6 py-3 sm:py-4 rounded-full bg-white/85 backdrop-blur-md border border-dim-line hover:bg-[#25D366] hover:border-[#25D366] hover:text-white text-[#09090B] font-heading font-bold text-xs sm:text-[15px] inline-flex items-center justify-center gap-1.5 transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </motion.div>
        </div>

        {/* Full-width Expansive Creative Cinema Stage (Theme 4 Obsidian + Theme 2 Glass) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          <DimVisualStage
            variant="cinema"
            onActionClick={() => openRequest()}
          />
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════
          2. 3 PILIERS — Cases Égales, Éléments Parfaitement Placés
      ══════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-24 border-t border-dim-line">
        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-fr gap-4 sm:gap-6">
          {PILLARS.map((pillar, idx) => (
            <MotionReveal key={pillar.num} delay={idx * 0.06} className="h-full">
              <Link
                href={pillar.href}
                className="dim-tile group h-full rounded-2xl sm:rounded-3xl p-6 sm:p-7 min-h-[160px] sm:min-h-[210px] flex flex-col justify-between gap-5 overflow-hidden"
              >
                <div className="flex items-start justify-between gap-3 w-full">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-dim-surface group-hover:bg-white/10 flex items-center justify-center shrink-0 transition-colors">
                    <OfferIllustration
                      kind={pillar.illustration}
                      className="w-10 h-10 sm:w-12 sm:h-12"
                    />
                  </div>
                  <div className="w-9 h-9 rounded-full border border-current/25 flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="min-w-0 w-full">
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl tracking-[-0.02em] leading-tight">
                    {pillar.title}
                  </h2>
                  <p className="mt-1.5 font-heading font-medium text-xs sm:text-sm opacity-65">
                    {pillar.msg}
                  </p>
                </div>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          2B. KINETIC MARQUEE — Bande Noire Passante Originale DIM
      ══════════════════════════════════════════════════ */}
      <div className="border-y border-[#09090B] bg-[#09090B] text-white py-5 overflow-hidden select-none">
        <div className="dim-marquee-track flex items-center w-max">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, idx) => (
            <div key={idx} className="flex items-center gap-10 pr-10 shrink-0">
              <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight uppercase">
                {word}
              </span>
              <span className="w-2.5 h-2.5 rounded-full dim-gradient-bg shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          3. LES 6 SERVICES — 1 Ligne = 1 Illustration · 1 Message · 1 Clic
      ══════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-24 border-t border-dim-line">
        <MotionReveal className="flex items-end justify-between gap-4 mb-8 sm:mb-12">
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl tracking-[-0.03em] uppercase">
            SERVICES<span className="dim-gradient-text">.</span>
          </h2>
          <Link
            href="/services"
            className="inline-flex items-center gap-1 font-heading font-bold text-xs sm:text-sm uppercase tracking-wider text-ink-muted hover:text-[#09090B] transition-colors"
          >
            <span>Tout voir</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </MotionReveal>

        <div className="border-t border-dim-line">
          {services.map((service, idx) => (
            <MotionReveal key={service.id} delay={idx * 0.03}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex items-center justify-between gap-4 py-4 sm:py-5 px-3 sm:px-5 -mx-3 sm:-mx-5 border-b border-dim-line hover:bg-[#09090B] hover:text-white active:bg-[#09090B] active:text-white rounded-2xl transition-all duration-300"
              >
                <div className="flex items-center gap-3.5 sm:gap-5 min-w-0">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-dim-surface group-hover:bg-white/10 flex items-center justify-center shrink-0 transition-colors">
                    <OfferIllustration
                      kind={getServiceIllustration(service.slug)}
                      className="w-8 h-8 sm:w-9 sm:h-9"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-[15px] sm:text-lg tracking-[-0.015em] leading-snug break-words">
                      {service.title}
                    </h3>
                    <p className="mt-0.5 font-heading font-medium text-xs sm:text-sm opacity-60">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-current/25 flex items-center justify-center shrink-0 group-hover:dim-gradient-bg group-hover:border-transparent transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          4. CTA FINAL — 1 Mot, 1 Clic
      ══════════════════════════════════════════════════ */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-20 sm:pb-28">
        <MotionReveal>
          <div className="rounded-3xl bg-[#09090B] text-white p-7 sm:p-14 flex flex-col sm:flex-row sm:items-center justify-between gap-7 relative overflow-hidden">
            {/* Theme 4 continuous floating crystal light background */}
            <img
              src="/images/cta-dim-dark.webp"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-45 animate-dim-drift pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/90 via-[#09090B]/65 to-[#09090B]/40 pointer-events-none" />

            <div className="relative z-10 flex items-center gap-4">
              <img
                src="/brand/icon-dim.jpg"
                alt="DIM"
                className="w-11 h-11 sm:w-12 sm:h-12 aspect-square object-contain rounded-xl shrink-0 shadow-lg"
              />
              <div>
                <h2 className="font-display font-black text-2xl sm:text-4xl tracking-[-0.03em] uppercase leading-none">
                  LANCEZ<span className="dim-gradient-text">.</span>
                </h2>
                <p className="mt-1.5 font-heading font-medium text-xs sm:text-sm text-white/75">
                  Votre projet en 1 clic.
                </p>
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
              <button
                onClick={() => openRequest()}
                className="px-5 sm:px-8 py-3.5 rounded-full bg-white text-[#09090B] hover:dim-gradient-bg hover:text-white font-heading font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-all duration-300"
              >
                <span>Démarrer</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 sm:px-7 py-3.5 rounded-full border border-white/25 hover:bg-[#25D366] hover:border-[#25D366] text-white font-heading font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4" />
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
