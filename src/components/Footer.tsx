"use client";

import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { InstagramIcon, LinkedinIcon } from "./SocialIcons";
import { SITE_SETTINGS } from "@/data/dim-data";

export function Footer() {
  return (
    <footer className="bg-[#F5F5F7] border-t border-black/[0.06] text-[#1D1D1F]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-black/[0.07]">
          <BrandLogo variant="compact" size="sm" />

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-medium text-[#6E6E73]">
            <Link href="/services" className="hover:text-[#1D1D1F] transition-colors">
              Services
            </Link>
            <Link href="/coaching" className="hover:text-[#1D1D1F] transition-colors">
              Coaching
            </Link>
            <Link href="/realisations" className="hover:text-[#1D1D1F] transition-colors">
              Projets
            </Link>
            <Link href="/a-propos" className="hover:text-[#1D1D1F] transition-colors">
              À propos
            </Link>
            <Link href="/contact" className="hover:text-[#1D1D1F] transition-colors">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={SITE_SETTINGS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram DIM"
              className="w-9 h-9 rounded-full bg-white border border-black/[0.08] flex items-center justify-center text-[#1D1D1F] hover:bg-[#1D1D1F] hover:text-white transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href={SITE_SETTINGS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn DIM"
              className="w-9 h-9 rounded-full bg-white border border-black/[0.08] flex items-center justify-center text-[#1D1D1F] hover:bg-[#1D1D1F] hover:text-white transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`https://wa.me/${SITE_SETTINGS.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#6E6E73]">
          <span>© Digital Influence Marketing</span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <a href="tel:+22879652929" className="hover:text-[#1D1D1F] transition-colors">
              +228 79652929
            </a>
            <span className="opacity-40">/</span>
            <a href="tel:+22896065418" className="hover:text-[#1D1D1F] transition-colors">
              +228 96065418
            </a>
            <span className="opacity-40">·</span>
            <a
              href={`mailto:${SITE_SETTINGS.email}`}
              className="hover:text-[#1D1D1F] transition-colors break-all"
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
