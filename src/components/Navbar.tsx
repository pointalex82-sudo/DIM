"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE_SETTINGS } from "@/data/dim-data";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/coaching", label: "Coaching" },
  { href: "/realisations", label: "Projets" },
  { href: "/a-propos", label: "DIM" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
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
          ? "bg-white/95 backdrop-blur-xl border-b border-dim-line py-2.5 lg:py-3.5 shadow-[0_6px_30px_-14px_rgba(9,9,11,0.12)]"
          : "bg-white/90 backdrop-blur-md py-3 lg:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-3">
        <BrandLogo variant="compact" size="md" />

        {/* Desktop Floating Pill Dock */}
        <nav className="hidden lg:flex items-center gap-1.5 p-1.5 rounded-full bg-[#F4F4F6] border border-[#E4E4E7]">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-5 py-2.5 rounded-full font-heading text-[15px] font-bold tracking-tight transition-all duration-200 ${
                  active
                    ? "bg-[#09090B] text-white shadow-sm"
                    : "text-[#09090B]/80 hover:text-[#09090B] hover:bg-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#09090B] text-white font-heading font-bold text-[15px] tracking-tight hover:dim-gradient-bg shadow-md transition-all duration-300 hover:scale-[1.03]"
          >
            <span>Démarrer</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Compact Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            href="/contact"
            className="px-3.5 py-2 rounded-full bg-[#09090B] text-white font-heading font-bold text-xs tracking-tight inline-flex items-center gap-1"
          >
            <span>Démarrer</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            className="w-9 h-9 rounded-xl border border-[#09090B]/20 bg-white flex items-center justify-center text-[#09090B] active:bg-[#09090B] active:text-white transition-colors"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Sleek Compact Mobile Drawer */}
      {open && (
        <div className="lg:hidden bg-white border-b border-dim-line px-4 pt-2 pb-6 shadow-2xl">
          <div className="flex flex-col divide-y divide-dim-line">
            {NAV_LINKS.map((link) => {
              const active = pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-3 flex items-center justify-between font-display text-lg font-extrabold tracking-tight ${
                    active ? "dim-gradient-text" : "text-[#09090B]"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#09090B]/60" />
                </Link>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Link
              href="/contact"
              className="py-3 rounded-xl bg-[#09090B] text-white font-heading font-bold text-sm flex items-center justify-center gap-1.5"
            >
              <span>Démarrer</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={`https://wa.me/${SITE_SETTINGS.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 rounded-xl bg-[#25D366] text-white font-heading font-bold text-sm flex items-center justify-center gap-1.5"
            >
              <span>WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
