"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { SITE_SETTINGS } from "@/data/dim-data";

export function WhatsAppButton() {
  const message = encodeURIComponent("Bonjour DIM !");
  const whatsappUrl = `https://wa.me/${SITE_SETTINGS.whatsappDigits}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp DIM"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#09090B] hover:bg-[#25D366] text-white shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
    >
      <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
    </a>
  );
}

export default WhatsAppButton;
