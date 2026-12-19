"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InstagramIcon, LinkedinIcon } from "./SocialIcons";
import { BrandLogo } from "./BrandLogo";
import { SITE_SETTINGS } from "@/data/dim-data";

export function Footer() {
  return (
    <footer className="bg-white border-t border-dim-line text-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-dim-line">
          <BrandLogo variant="compact" size="md" />

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 sm:gap-8 font-heading font-bold text-sm sm:text-base tracking-tight">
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
              À propos
            </Link>
            <Link href="/contact" className="hover:dim-gradient-text transition-colors">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <a
              href={SITE_SETTINGS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram DIM"
              className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#09090B]/30 sm:border-2 sm:border-[#09090B] flex items-center justify-center hover:bg-[#09090B] hover:text-white transition-colors"
            >
              <InstagramIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href={SITE_SETTINGS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn DIM"
              className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#09090B]/30 sm:border-2 sm:border-[#09090B] flex items-center justify-center hover:bg-[#09090B] hover:text-white transition-colors"
            >
              <LinkedinIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href={`https://wa.me/${SITE_SETTINGS.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full border border-[#09090B] sm:border-2 font-heading font-bold text-xs sm:text-base hover:bg-[#09090B] hover:text-white transition-colors"
            >
              <span>WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </div>
        </div>

        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 text-xs sm:text-sm font-heading font-bold text-[#09090B]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span>© DIM</span>
            <span className="opacity-30">·</span>
            <Link href="/mentions-legales" className="text-[#71717A] hover:text-[#09090B] transition-colors">
              Mentions légales
            </Link>
            <span className="opacity-30">·</span>
            <Link href="/confidentialite" className="text-[#71717A] hover:text-[#09090B] transition-colors">
              Confidentialité
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:gap-5">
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
              className="hover:dim-gradient-text transition-colors break-all"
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
