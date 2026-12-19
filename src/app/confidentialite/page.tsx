import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_SETTINGS } from "@/data/dim-data";

export const metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité et gestion des données personnelles par Digital Influence Marketing (DIM).",
};

export default function ConfidentialitePage() {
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
            CONFIDENTIALITÉ<span className="dim-gradient-text">.</span>
          </h1>
        </header>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-[#27272A]">
          <section className="rounded-2xl sm:rounded-3xl border border-dim-line bg-white/90 p-6 sm:p-8">
            <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#09090B] uppercase tracking-tight mb-3">
              Données collectées
            </h2>
            <p>
              Lorsque vous soumettez une demande via le formulaire de contact ou de prestation, Digital Influence Marketing (DIM) recueille uniquement les informations que vous renseignez volontairement :
            </p>
            <ul className="mt-3 list-disc list-inside space-y-1">
              <li>Nom et prénom</li>
              <li>Nom de l’entreprise (facultatif)</li>
              <li>Adresse e-mail</li>
              <li>Numéro WhatsApp ou téléphone</li>
              <li>Prestation souhaitée et description de votre objectif</li>
            </ul>
          </section>

          <section className="rounded-2xl sm:rounded-3xl border border-dim-line bg-white/90 p-6 sm:p-8">
            <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#09090B] uppercase tracking-tight mb-3">
              Utilisation de vos données
            </h2>
            <p>
              Vos informations servent exclusivement à générer votre fiche projet PDF, à répondre à votre demande, à établir un devis et à assurer le suivi de votre accompagnement. Elles ne sont jamais vendues, louées ni cédées à des tiers.
            </p>
          </section>

          <section className="rounded-2xl sm:rounded-3xl border border-dim-line bg-white/90 p-6 sm:p-8">
            <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#09090B] uppercase tracking-tight mb-3">
              Conservation & sécurité
            </h2>
            <p>
              Les informations échangées par e-mail ou WhatsApp sont conservées uniquement le temps nécessaire au traitement de votre demande et au suivi commercial de votre projet.
            </p>
          </section>

          <section className="rounded-2xl sm:rounded-3xl border border-dim-line bg-white/90 p-6 sm:p-8">
            <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#09090B] uppercase tracking-tight mb-3">
              Vos droits
            </h2>
            <p>
              Vous pouvez à tout moment demander l’accès, la rectification ou la suppression de vos informations personnelles en nous contactant à{" "}
              <a
                href={`mailto:${SITE_SETTINGS.email}`}
                className="underline font-semibold text-[#09090B]"
              >
                {SITE_SETTINGS.email}
              </a>{" "}
              ou sur WhatsApp au <strong>+228 96065418</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

