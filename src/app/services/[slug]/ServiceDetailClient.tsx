"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { RequestModal } from "@/components/RequestModal";
import { MotionReveal } from "@/components/MotionReveal";
import { SITE_SETTINGS } from "@/data/dim-data";
import {
  OfferIllustration,
  getServiceIllustration,
} from "@/components/OfferIllustration";

interface ServiceDetailClientProps {
  service: any;
  allServices: { id: string; title: string; slug: string }[];
}

export default function ServiceDetailClient({
  service,
  allServices,
}: ServiceDetailClientProps) {
  const [modalOpen, setModalOpen] = useState(false);

  const benefits: string[] = Array.isArray(service.benefits)
    ? service.benefits
    : JSON.parse(service.benefits || "[]");

  const features: string[] = Array.isArray(service.features)
    ? service.features
    : JSON.parse(service.features || "[]");

  const whatsappMessage = encodeURIComponent(
    `Bonjour DIM ! Prestation : "${service.title}".`
  );

  return (
    <div className="bg-transparent text-[#09090B] pt-24 sm:pt-32 pb-16 sm:pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-dim-surface hover:bg-[#09090B] hover:text-white font-heading font-bold text-xs sm:text-sm uppercase tracking-wider text-[#09090B] transition-colors mb-6 sm:mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          <span>Services</span>
        </Link>

        {/* Hero Block */}
        <MotionReveal className="pb-8 sm:pb-12 border-b border-dim-line sm:border-b-2">
          <div className="flex items-center gap-4 mb-5 sm:mb-7">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-dim-surface border border-dim-line flex items-center justify-center shrink-0">
              <OfferIllustration
                kind={getServiceIllustration(service.slug, service.icon)}
                className="w-11 h-11 sm:w-13 sm:h-13"
              />
            </div>
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-dim-surface font-heading font-bold text-xs sm:text-sm uppercase tracking-wider dim-gradient-text">
              {service.category}
            </span>
          </div>

          <h1 className="font-display font-black text-2xl sm:text-4xl lg:text-5xl tracking-[-0.03em] leading-[1.1] text-[#09090B]">
            {service.title}
          </h1>

          <div className="mt-6 sm:mt-10 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-4">
            <button
              onClick={() => setModalOpen(true)}
              className="group px-5 sm:px-9 py-3 sm:py-4 rounded-full bg-[#09090B] hover:dim-gradient-bg text-white font-heading font-bold text-sm sm:text-base inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-all duration-300 hover:scale-[1.03]"
            >
              <span>Demander</span>
              <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              href={`https://wa.me/${SITE_SETTINGS.whatsappDigits}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 sm:px-8 py-3 sm:py-4 rounded-full border border-[#09090B] sm:border-2 text-[#09090B] hover:bg-[#25D366] hover:border-[#25D366] hover:text-white font-heading font-bold text-sm sm:text-base inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </MotionReveal>

        {/* Clean Scannable Key Points */}
        <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-4 sm:gap-6 mt-8 sm:mt-12">
          <MotionReveal className="h-full">
            <div className="rounded-2xl sm:rounded-3xl border border-dim-line p-5 sm:p-8 h-full">
              <h2 className="font-display font-extrabold text-lg sm:text-2xl uppercase tracking-tight mb-4 sm:mb-6">
                IMPACT<span className="dim-gradient-text">.</span>
              </h2>
              <ul className="space-y-3 sm:space-y-4">
                {benefits.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 sm:gap-3 font-heading font-semibold text-sm sm:text-base text-[#09090B]"
                  >
                    <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#09090B] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.06} className="h-full">
            <div className="rounded-2xl sm:rounded-3xl bg-dim-surface p-5 sm:p-8 h-full">
              <h2 className="font-display font-extrabold text-lg sm:text-2xl uppercase tracking-tight mb-4 sm:mb-6">
                INCLUS<span className="dim-gradient-text">.</span>
              </h2>
              <ul className="space-y-3 sm:space-y-4">
                {features.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 sm:gap-3 font-heading font-semibold text-sm sm:text-base text-[#09090B]"
                  >
                    <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full dim-gradient-bg text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>
        </div>
      </div>

      <RequestModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialServiceId={service.id}
        initialServiceName={service.title}
        availableServices={allServices}
      />
    </div>
  );
}
