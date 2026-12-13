"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { RequestModal } from "@/components/RequestModal";
import { MotionReveal } from "@/components/MotionReveal";
import { OfferIllustration, type IllustrationKind } from "@/components/OfferIllustration";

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
    <div className="bg-white text-[#09090B]">
      {/* ══════════════════════════════════════════════════
          1. HERO — Un logo. Trois mots. Un clic. Beaucoup d'air.
      ══════════════════════════════════════════════════ */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-28 sm:pt-40 pb-20 sm:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3.5 mb-10 sm:mb-14"
        >
          <img
            src="/brand/logo-dim.jpg"
            alt="DIM — Digital Influence Marketing"
            className="w-11 h-11 sm:w-14 sm:h-14 aspect-square object-contain rounded-xl sm:rounded-2xl shadow-md shrink-0"
          />
          <span className="font-heading font-bold text-xs sm:text-sm uppercase tracking-[0.2em] text-ink-muted">
            DIGITAL INFLUENCE MARKETING
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold text-[36px] sm:text-[64px] lg:text-[82px] leading-[0.98] tracking-[-0.045em] text-[#09090B] uppercase"
        >
          <span className="block">CRÉER.</span>
          <span className="block">ACQUÉRIR.</span>
          <span className="block">
            DOMINER<span className="dim-gradient-text">.</span>
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-14 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-4"
        >
          <button
            onClick={() => openRequest()}
            className="col-span-2 sm:col-span-1 group px-7 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#09090B] hover:dim-gradient-bg text-white font-heading font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02]"
          >
            <span>Démarrer</span>
            <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <Link
            href="/services"
            className="group px-5 sm:px-8 py-3 sm:py-4 rounded-full border border-[#09090B] sm:border-2 text-[#09090B] hover:bg-[#09090B] hover:text-white font-heading font-bold text-xs sm:text-base inline-flex items-center justify-center gap-1.5 transition-all duration-300"
          >
            <span>Services</span>
            <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </Link>

          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 sm:px-7 py-3 sm:py-4 rounded-full bg-dim-surface hover:bg-[#25D366] hover:text-white text-[#09090B] font-heading font-bold text-xs sm:text-base inline-flex items-center justify-center gap-1.5 transition-all duration-300"
          >
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>WhatsApp</span>
          </a>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════
          2. 3 PILIERS — 1 Mot · 1 Message · 1 Clic
      ══════════════════════════════════════════════════ */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-28 border-t border-dim-line">
        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-fr gap-4 sm:gap-6">
          {PILLARS.map((pillar, idx) => (
            <MotionReveal key={pillar.num} delay={idx * 0.06} className="h-full">
              <Link
                href={pillar.href}
                className="dim-tile group h-full rounded-2xl sm:rounded-3xl p-6 sm:p-8 min-h-[120px] sm:min-h-[200px] flex flex-col justify-between overflow-hidden"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-dim-surface group-hover:bg-white/10 flex items-center justify-center shrink-0 transition-colors">
                    <OfferIllustration
                      kind={pillar.illustration}
                      className="w-10 h-10 sm:w-12 sm:h-12"
                    />
                  </div>
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-current/25 flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 shrink-0">
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </div>

                <div className="min-w-0 mt-5 sm:mt-8">
                  <h2 className="font-display font-extrabold text-xl sm:text-[24px] lg:text-[26px] tracking-[-0.03em] leading-tight whitespace-nowrap">
                    {pillar.title}
                  </h2>
                  <p className="mt-1.5 font-heading font-semibold text-xs sm:text-sm opacity-60">
                    {pillar.msg}
                  </p>
                </div>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          3. LES 6 SERVICES — Ultra-Aéré, 1 Ligne = 1 Clic
      ══════════════════════════════════════════════════ */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-28 border-t border-dim-line">
        <MotionReveal className="flex items-end justify-between gap-4 mb-10 sm:mb-14">
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl tracking-[-0.04em] uppercase">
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
                className="group flex items-center justify-between gap-4 py-5 sm:py-7 px-3 sm:px-5 -mx-3 sm:-mx-5 border-b border-dim-line hover:bg-[#09090B] hover:text-white active:bg-[#09090B] active:text-white rounded-2xl transition-all duration-300"
              >
                <div className="flex items-baseline gap-4 sm:gap-7 min-w-0">
                  <span className="font-heading font-bold text-xs tracking-widest opacity-40 shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-[15px] sm:text-xl tracking-[-0.02em] leading-snug break-words">
                      {service.title}
                    </h3>
                    <p className="mt-1 font-heading font-medium text-xs sm:text-sm opacity-55">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-current/25 flex items-center justify-center shrink-0 group-hover:dim-gradient-bg group-hover:border-transparent transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          4. CTA FINAL — 1 Mot, 1 Clic, Zéro Bruit
      ══════════════════════════════════════════════════ */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-24 sm:pb-36">
        <MotionReveal>
          <div className="rounded-3xl bg-[#09090B] text-white p-8 sm:p-14 md:p-16 flex flex-col sm:flex-row sm:items-center justify-between gap-8 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full dim-gradient-bg opacity-25 blur-3xl pointer-events-none" />

            <div className="relative z-10 flex items-center gap-4">
              <img
                src="/brand/logo-dim.jpg"
                alt="DIM"
                className="w-10 h-10 sm:w-12 sm:h-12 aspect-square object-contain rounded-xl shrink-0"
              />
              <div>
                <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] uppercase leading-none">
                  LANCEZ<span className="dim-gradient-text">.</span>
                </h2>
                <p className="mt-1.5 font-heading font-medium text-xs sm:text-sm text-white/60">
                  Votre projet en 1 clic.
                </p>
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
              <button
                onClick={() => openRequest()}
                className="px-5 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white text-[#09090B] hover:dim-gradient-bg hover:text-white font-heading font-bold text-xs sm:text-base inline-flex items-center justify-center gap-1.5 transition-all duration-300"
              >
                <span>Démarrer</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 sm:px-7 py-3.5 sm:py-4 rounded-full border border-white/25 hover:bg-[#25D366] hover:border-[#25D366] text-white font-heading font-bold text-xs sm:text-base inline-flex items-center justify-center gap-1.5 transition-all duration-300"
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
