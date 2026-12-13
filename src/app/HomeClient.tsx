"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, MessageCircle } from "lucide-react";
import { RequestModal } from "@/components/RequestModal";
import { MotionReveal } from "@/components/MotionReveal";

interface HomeClientProps {
  services: any[];
  portfolio: any[];
  settings: any;
  availableServices: { id: string; title: string }[];
}

const PILLARS = [
  {
    title: "Sites & Solutions Web",
    tag: "Vitrines · Sites pro · Sur-mesure",
    image: "/images/service-web.jpg",
    href: "/services",
  },
  {
    title: "Acquisition Client",
    tag: "Landing pages · Systèmes d’acquisition",
    image: "/images/service-acquisition.jpg",
    href: "/services",
  },
  {
    title: "Coaching & IA",
    tag: "Facebook Ads · Intelligence Artificielle",
    image: "/images/service-coaching.jpg",
    href: "/coaching",
  },
];

const METHOD_STEPS = [
  { num: "01", title: "Échange", tag: "Votre objectif, en 1 clic." },
  { num: "02", title: "Stratégie", tag: "Solution claire et sur-mesure." },
  { num: "03", title: "Résultats", tag: "Lancement rapide et suivi." },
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
    <div className="bg-white text-[#1D1D1F]">
      {/* ══════════════════════════════════════════════════
          1. HERO — Apple Editorial Calm + Bespoke Studio Visual
      ══════════════════════════════════════════════════ */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-28 sm:pt-36 pb-16 sm:pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          {/* Official untouched DIM logo pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F5F5F7] mb-7 sm:mb-8">
            <img
              src="/brand/logo-dim.jpg"
              alt="DIM"
              className="w-6 h-6 aspect-square object-contain rounded-md"
            />
            <span className="text-xs sm:text-sm font-medium text-[#1D1D1F]">
              Digital Influence Marketing
            </span>
          </div>

          <h1 className="font-display font-semibold text-[36px] sm:text-[54px] lg:text-[64px] tracking-[-0.035em] leading-[1.06] text-[#1D1D1F] max-w-3xl">
            Créer. Acquérir.{" "}
            <span className="dim-gradient-text">Dominer.</span>
          </h1>

          <p className="mt-5 text-base sm:text-xl text-[#6E6E73] font-normal max-w-xl leading-relaxed">
            Sites web, systèmes d’acquisition et coaching digital.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={() => openRequest()}
              className="px-7 py-3 sm:py-3.5 rounded-full bg-[#1D1D1F] hover:opacity-90 text-white text-sm sm:text-base font-medium transition-all"
            >
              Démarrer un projet
            </button>

            <Link
              href="/services"
              className="inline-flex items-center gap-1 px-5 py-3 sm:py-3.5 rounded-full text-sm sm:text-base font-medium text-[#1432FF] hover:underline underline-offset-4"
            >
              <span>Voir les services</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Wide Studio Hero Visual */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 sm:mt-16 rounded-2xl sm:rounded-[32px] overflow-hidden bg-[#F5F5F7] border border-black/[0.05] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.12)]"
        >
          <img
            src="/images/hero-dim.jpg"
            alt="Digital Influence Marketing — Studio Digital"
            className="w-full aspect-[16/9] object-cover"
          />
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════
          2. 3 EXPERTISES AVEC VISUELS — Aéré, 1 clic
      ══════════════════════════════════════════════════ */}
      <section className="bg-[#F5F5F7] py-20 sm:py-32">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <MotionReveal className="max-w-2xl mb-12 sm:mb-16">
            <p className="text-xs sm:text-sm font-semibold dim-gradient-text mb-2">
              Expertises
            </p>
            <h2 className="font-display font-semibold text-2xl sm:text-4xl tracking-[-0.03em] text-[#1D1D1F] leading-tight">
              Trois pôles clairs pour accélérer votre croissance.
            </h2>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-fr gap-6 sm:gap-8">
            {PILLARS.map((pillar, idx) => (
              <MotionReveal key={pillar.title} delay={idx * 0.06} className="h-full">
                <Link
                  href={pillar.href}
                  className="studio-card-white group h-full rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#F5F5F7]">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display font-semibold text-lg sm:text-xl text-[#1D1D1F] tracking-[-0.02em]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#6E6E73]">{pillar.tag}</p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-[#1432FF]">
                      <span>Explorer</span>
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          3. NOS 6 SERVICES ESSENTIELS — Ultra-Clair, Impossible de se Perdre
      ══════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-32">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <MotionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
            <div>
              <p className="text-xs sm:text-sm font-semibold dim-gradient-text mb-2">
                Nos offres
              </p>
              <h2 className="font-display font-semibold text-2xl sm:text-4xl tracking-[-0.03em] text-[#1D1D1F]">
                L’essentiel, sans détour.
              </h2>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-sm sm:text-base font-medium text-[#1432FF] hover:underline underline-offset-4"
            >
              <span>Voir les 6 services</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </MotionReveal>

          <div className="divide-y divide-[#E8E8ED] border-y border-[#E8E8ED]">
            {services.map((service, idx) => (
              <MotionReveal key={service.id} delay={idx * 0.03}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex items-center justify-between gap-4 py-5 sm:py-6 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-2xl hover:bg-[#F5F5F7] transition-colors"
                >
                  <div className="min-w-0">
                    <h3 className="font-display font-semibold text-base sm:text-xl text-[#1D1D1F] tracking-[-0.015em] group-hover:text-[#1432FF] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm text-[#6E6E73]">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-[#F5F5F7] group-hover:bg-white text-xs font-medium text-[#6E6E73]">
                      {service.category}
                    </span>
                    <ChevronRight className="w-5 h-5 text-[#86868B] group-hover:text-[#1D1D1F] group-hover:translate-x-0.5 transition-all" />
                  </div>
                </Link>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          4. MÉTHODE EN 3 ÉTAPES — Aéré et Calme
      ══════════════════════════════════════════════════ */}
      <section className="bg-[#F5F5F7] py-20 sm:py-28">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <MotionReveal className="mb-10 sm:mb-14">
            <p className="text-xs sm:text-sm font-semibold dim-gradient-text mb-2">
              Méthode
            </p>
            <h2 className="font-display font-semibold text-2xl sm:text-4xl tracking-[-0.03em] text-[#1D1D1F]">
              Simple du début à la fin.
            </h2>
          </MotionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-3 auto-rows-fr gap-5 sm:gap-6">
            {METHOD_STEPS.map((step, idx) => (
              <MotionReveal key={step.num} delay={idx * 0.05} className="h-full">
                <div className="h-full rounded-2xl sm:rounded-3xl bg-white p-6 sm:p-8 border border-black/[0.04] flex flex-col justify-between min-h-[135px] sm:min-h-[175px]">
                  <span className="text-xs font-semibold text-[#86868B]">
                    {step.num}
                  </span>
                  <div className="mt-4">
                    <h3 className="font-display font-semibold text-lg sm:text-xl text-[#1D1D1F] tracking-[-0.02em]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#6E6E73]">{step.tag}</p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          5. CTA FINAL — Sobre & Lumineux
      ══════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-32">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <MotionReveal>
            <div className="rounded-3xl sm:rounded-[32px] bg-[#1D1D1F] text-white p-8 sm:p-14 md:p-16 text-center flex flex-col items-center relative overflow-hidden">
              <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full dim-gradient-bg opacity-25 blur-3xl pointer-events-none" />

              <img
                src="/brand/logo-dim.jpg"
                alt="DIM"
                className="w-12 h-12 sm:w-14 sm:h-14 aspect-square object-contain rounded-2xl mb-6 relative z-10"
              />

              <h2 className="font-display font-semibold text-2xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-tight max-w-xl relative z-10">
                Prêt à lancer votre projet ?
              </h2>

              <p className="mt-3 text-sm sm:text-lg text-white/65 max-w-md relative z-10">
                Générez votre fiche projet en 30 secondes ou écrivez-nous directement sur WhatsApp.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 relative z-10">
                <button
                  onClick={() => openRequest()}
                  className="px-7 py-3 sm:py-3.5 rounded-full bg-white text-[#1D1D1F] hover:opacity-90 text-sm sm:text-base font-medium transition-opacity"
                >
                  Démarrer maintenant
                </button>
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 sm:py-3.5 rounded-full bg-white/10 hover:bg-[#25D366] text-white text-sm sm:text-base font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </MotionReveal>
        </div>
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
