"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE_SETTINGS } from "@/data/dim-data";

export function Footer() {
  return (
    <footer className="bg-white border-t-2 border-dim-line text-[#09090B]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-10 border-b border-dim-line">
          <BrandLogo variant="compact" size="md" />

          <div className="flex flex-wrap items-center gap-6 sm:gap-8 font-heading font-bold text-base tracking-tight">
            <Link href="/services" className="hover:dim-gradient-text transition-colors">
              Services
            </Link>
            <Link href="/coaching" className="hover:dim-gradient-text transition-colors">
              Coaching
            </Link>
            <Link href="/realisations" className="hover:dim-gradient-text transition-colors">
              Projets
            </Link>
            <Link href="/a-propos" className="hover:dim-gradient-text transition-colors">
              DIM
            </Link>
            <Link href="/contact" className="hover:dim-gradient-text transition-colors">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={SITE_SETTINGS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram DIM"
              className="w-11 h-11 rounded-full border-2 border-[#09090B] flex items-center justify-center hover:bg-[#09090B] hover:text-white transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href={SITE_SETTINGS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn DIM"
              className="w-11 h-11 rounded-full border-2 border-[#09090B] flex items-center justify-center hover:bg-[#09090B] hover:text-white transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={`https://wa.me/${SITE_SETTINGS.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border-2 border-[#09090B] font-heading font-bold text-base hover:bg-[#09090B] hover:text-white transition-colors"
            >
              <span>WhatsApp</span>
              <ArrowUpRight className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm sm:text-base font-heading font-bold text-[#09090B]">
          <span>© DIM</span>
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <a href="tel:+22879652929" className="hover:dim-gradient-text transition-colors">
              +228 79652929
            </a>
            <span className="opacity-30">/</span>
            <a href="tel:+22896065418" className="hover:dim-gradient-text transition-colors">
              +228 96065418
            </a>
            <span className="opacity-30">·</span>
            <a
              href={`mailto:${SITE_SETTINGS.email}`}
              className="hover:dim-gradient-text transition-colors"
            >
              {SITE_SETTINGS.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
