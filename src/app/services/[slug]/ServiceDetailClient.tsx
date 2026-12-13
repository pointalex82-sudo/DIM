"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import { RequestModal } from "@/components/RequestModal";
import { MotionReveal } from "@/components/MotionReveal";
import { SITE_SETTINGS } from "@/data/dim-data";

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
    <div className="bg-white text-[#1D1D1F] pt-28 sm:pt-36 pb-24 sm:pb-32">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Services</span>
        </Link>

        {/* Header */}
        <MotionReveal>
          <span className="text-xs sm:text-sm font-semibold dim-gradient-text">
            {service.category}
          </span>

          <h1 className="mt-2 font-display font-semibold text-3xl sm:text-5xl tracking-[-0.035em] leading-[1.08] text-[#1D1D1F]">
            {service.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#6E6E73] max-w-2xl">
            {service.fullDesc || service.shortDesc}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setModalOpen(true)}
              className="px-7 py-3 sm:py-3.5 rounded-full bg-[#1D1D1F] hover:opacity-90 text-white text-sm sm:text-base font-medium transition-opacity"
            >
              Demander cette prestation
            </button>

            <a
              href={`https://wa.me/${SITE_SETTINGS.whatsappDigits}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 sm:py-3.5 rounded-full bg-[#F5F5F7] hover:bg-[#25D366] hover:text-white text-[#1D1D1F] text-sm sm:text-base font-medium inline-flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </MotionReveal>

        {/* Visual Showcase */}
        {service.image && (
          <MotionReveal delay={0.06} className="mt-12">
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden bg-[#F5F5F7] border border-black/[0.04]">
              <img
                src={service.image}
                alt={service.title}
                className="w-full aspect-[16/9] object-cover"
              />
            </div>
          </MotionReveal>
        )}

        {/* Scannable Impact & Included */}
        <div className="grid grid-cols-1 md:grid-cols-2 auto-rows-fr gap-6 mt-12">
          <MotionReveal className="h-full">
            <div className="rounded-2xl sm:rounded-3xl bg-[#F5F5F7] p-7 sm:p-8 h-full">
              <h2 className="font-display font-semibold text-lg sm:text-xl text-[#1D1D1F] mb-5">
                Bénéfices clés
              </h2>
              <ul className="space-y-3.5">
                {benefits.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#1D1D1F]"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#1D1D1F] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.06} className="h-full">
            <div className="rounded-2xl sm:rounded-3xl border border-[#E8E8ED] bg-white p-7 sm:p-8 h-full">
              <h2 className="font-display font-semibold text-lg sm:text-xl text-[#1D1D1F] mb-5">
                Inclus
              </h2>
              <ul className="space-y-3.5">
                {features.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#1D1D1F]"
                  >
                    <span className="w-5 h-5 rounded-full dim-gradient-bg text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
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
