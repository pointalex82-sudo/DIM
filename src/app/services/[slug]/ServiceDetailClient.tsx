"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { RequestModal } from "@/components/RequestModal";
import { MotionReveal } from "@/components/MotionReveal";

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
    <div className="bg-white text-[#09090B] pt-28 pb-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-dim-surface hover:bg-[#09090B] hover:text-white font-heading font-bold text-sm uppercase tracking-wider text-[#09090B] transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Services</span>
        </Link>

        {/* Hero Block — Category + Giant Dark Title + 1-Click Actions */}
        <MotionReveal className="pb-12 border-b-2 border-dim-line">
          <span className="inline-block px-4 py-2 rounded-full bg-dim-surface font-heading font-bold text-sm uppercase tracking-wider dim-gradient-text mb-6">
            {service.category}
          </span>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] leading-[1.04] text-[#09090B]">
            {service.title}
          </h1>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              onClick={() => setModalOpen(true)}
              className="group px-9 py-4 rounded-full bg-[#09090B] hover:dim-gradient-bg text-white font-heading font-bold text-base inline-flex items-center gap-2 transition-all duration-300 hover:scale-[1.03]"
            >
              <span>Demander</span>
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              href={`https://wa.me/22896065418?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full border-2 border-[#09090B] text-[#09090B] hover:bg-[#25D366] hover:border-[#25D366] hover:text-white font-heading font-bold text-base inline-flex items-center gap-2 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </MotionReveal>

        {/* Clean Scannable Key Points — No Prose Paragraphs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <MotionReveal>
            <div className="rounded-3xl border border-dim-line p-8 h-full">
              <h2 className="font-display font-extrabold text-2xl uppercase tracking-tight mb-6">
                IMPACT<span className="dim-gradient-text">.</span>
              </h2>
              <ul className="space-y-4">
                {benefits.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 font-heading font-semibold text-base text-[#09090B]"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#09090B] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08}>
            <div className="rounded-3xl bg-dim-surface p-8 h-full">
              <h2 className="font-display font-extrabold text-2xl uppercase tracking-tight mb-6">
                INCLUS<span className="dim-gradient-text">.</span>
              </h2>
              <ul className="space-y-4">
                {features.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 font-heading font-semibold text-base text-[#09090B]"
                  >
                    <span className="w-6 h-6 rounded-full dim-gradient-bg text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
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

