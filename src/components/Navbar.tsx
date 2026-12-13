"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE_SETTINGS } from "@/data/dim-data";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/coaching", label: "Coaching" },
  { href: "/realisations", label: "Projets" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-black/[0.06] py-3"
          : "bg-white/75 backdrop-blur-md py-3.5 sm:py-4"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        <BrandLogo variant="compact" size="sm" />

        {/* Desktop Nav — Pure Apple-style calm navigation */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-[#F5F5F7]">
          {NAV_LINKS.map((link) => {
            const active = pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-1.5 rounded-full text-sm font-medium tracking-[-0.01em] transition-all duration-200 ${
                  active
                    ? "bg-[#1D1D1F] text-white"
                    : "text-[#1D1D1F]/75 hover:text-[#1D1D1F] hover:bg-white/80"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <Link
            href="/contact"
            className="px-5 py-2 rounded-full bg-[#1D1D1F] hover:opacity-90 text-white text-sm font-medium tracking-[-0.01em] transition-all"
          >
            Démarrer
          </Link>
        </div>

        {/* Mobile Compact Actions */}
        <div className="flex md:hidden items-center gap-2.5">
          <Link
            href="/contact"
            className="px-3.5 py-1.5 rounded-full bg-[#1D1D1F] text-white text-xs font-medium"
          >
            Démarrer
          </Link>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            className="w-9 h-9 rounded-full bg-[#F5F5F7] flex items-center justify-center text-[#1D1D1F]"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Sleek Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white/98 backdrop-blur-xl border-b border-black/[0.06] px-5 pt-2 pb-6 shadow-xl">
          <div className="flex flex-col divide-y divide-black/[0.05]">
            {NAV_LINKS.map((link) => {
              const active = pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-3.5 text-base font-medium tracking-[-0.01em] ${
                    active ? "dim-gradient-text font-semibold" : "text-[#1D1D1F]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <Link
              href="/contact"
              className="py-2.5 rounded-full bg-[#1D1D1F] text-white text-sm font-medium text-center"
            >
              Démarrer
            </Link>
            <a
              href={`https://wa.me/${SITE_SETTINGS.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 rounded-full bg-[#25D366] text-white text-sm font-medium text-center"
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
