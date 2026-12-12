"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const message = encodeURIComponent("Bonjour DIM !");
  const whatsappUrl = `https://wa.me/22896065418?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp DIM"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#09090B] hover:bg-[#25D366] text-white shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}

export default WhatsAppButton;
