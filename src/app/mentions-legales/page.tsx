import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_SETTINGS } from "@/data/dim-data";

export const metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site officiel de Digital Influence Marketing (DIM).",
};

export default function MentionsLegalesPage() {
  return (
    <div className="bg-transparent text-[#09090B] pt-24 sm:pt-32 pb-20 sm:pb-28">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-dim-surface hover:bg-[#09090B] hover:text-white font-heading font-bold text-xs uppercase tracking-wider text-[#09090B] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Accueil</span>
        </Link>

        <header className="pb-8 border-b border-dim-line mb-10">
          <h1 className="font-display font-black text-3xl sm:text-5xl tracking-[-0.035em] leading-none uppercase">
            MENTIONS LÉGALES<span className="dim-gradient-text">.</span>
          </h1>
        </header>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-[#27272A]">
          <section className="rounded-2xl sm:rounded-3xl border border-dim-line bg-white/90 p-6 sm:p-8">
            <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#09090B] uppercase tracking-tight mb-3">
              Éditeur du site
            </h2>
            <p>
              Le présent site est édité par <strong>Digital Influence Marketing (DIM)</strong>, agence de solutions digitales, d’acquisition client et de coaching numérique.
            </p>
            <ul className="mt-4 space-y-1.5 font-medium text-[#09090B]">
              <li>
                <strong>Téléphone :</strong> {SITE_SETTINGS.phone}
              </li>
              <li>
                <strong>WhatsApp :</strong> +228 96065418
              </li>
              <li>
                <strong>E-mail :</strong>{" "}
                <a
                  href={`mailto:${SITE_SETTINGS.email}`}
                  className="underline hover:dim-gradient-text"
                >
                  {SITE_SETTINGS.email}
                </a>
              </li>
            </ul>
          </section>

          <section className="rounded-2xl sm:rounded-3xl border border-dim-line bg-white/90 p-6 sm:p-8">
            <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#09090B] uppercase tracking-tight mb-3">
              Hébergement
            </h2>
            <p>
              Ce site est hébergé par <strong>Vercel Inc.</strong>, 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (
              <a
                href="https://vercel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                vercel.com
              </a>
              ).
            </p>
          </section>

          <section className="rounded-2xl sm:rounded-3xl border border-dim-line bg-white/90 p-6 sm:p-8">
            <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#09090B] uppercase tracking-tight mb-3">
              Propriété intellectuelle
            </h2>
            <p>
              Le logo officiel DIM, les textes, visuels, illustrations et éléments graphiques présents sur ce site sont la propriété exclusive de Digital Influence Marketing (DIM). Toute reproduction ou utilisation sans autorisation préalable est interdite.
            </p>
          </section>

          <section className="rounded-2xl sm:rounded-3xl border border-dim-line bg-white/90 p-6 sm:p-8">
            <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#09090B] uppercase tracking-tight mb-3">
              Responsabilité
            </h2>
            <p>
              DIM s’efforce d’assurer l’exactitude et la mise à jour des informations diffusées sur ce site. Pour toute question ou signalement, vous pouvez nous écrire à{" "}
              <a
                href={`mailto:${SITE_SETTINGS.email}`}
                className="underline font-semibold text-[#09090B]"
              >
                {SITE_SETTINGS.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

