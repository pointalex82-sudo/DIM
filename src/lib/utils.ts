import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string) {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export const STATUS_LABELS: Record<string, { label: string; color: string; bg: string }> = {
  NOUVELLE: {
    label: "Nouvelle demande",
    color: "text-amber-400",
    bg: "bg-amber-400/10 border-amber-400/20",
  },
  EN_COURS: {
    label: "En cours de traitement",
    color: "text-blue-400",
    bg: "bg-blue-400/10 border-blue-400/20",
  },
  CONTACT_ETABLI: {
    label: "Contact établi",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10 border-cyan-400/20",
  },
  DEVIS_TRANSMIS: {
    label: "Devis transmis",
    color: "text-purple-400",
    bg: "bg-purple-400/10 border-purple-400/20",
  },
  DEVIS_ACCEPTE: {
    label: "Devis accepté",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10 border-emerald-400/20",
  },
  EN_ATTENTE_PAIEMENT: {
    label: "En attente de paiement",
    color: "text-orange-400",
    bg: "bg-orange-400/10 border-orange-400/20",
  },
  PAIEMENT_CONFIRME: {
    label: "Paiement confirmé",
    color: "text-green-400",
    bg: "bg-green-400/10 border-green-400/20",
  },
  PROJET_EN_COURS: {
    label: "Projet en cours",
    color: "text-indigo-400",
    bg: "bg-indigo-400/10 border-indigo-400/20",
  },
  PROJET_TERMINE: {
    label: "Projet terminé",
    color: "text-dim-pink",
    bg: "bg-dim-pink/10 border-dim-pink/20",
  },
  ANNULEE: {
    label: "Demande annulée",
    color: "text-slate-400",
    bg: "bg-slate-400/10 border-slate-400/20",
  },
};

