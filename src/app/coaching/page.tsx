import React from "react";
import CoachingClient from "./CoachingClient";
import { COACHING_SERVICES, SERVICES } from "@/data/dim-data";

export const metadata = {
  title: "Coaching | DIM",
  description:
    "Coaching Facebook Ads, Intégration de l'Intelligence Artificielle, Outils Numériques et Création de Contenu.",
};

export default function CoachingPage() {
  const allServicesOptions = SERVICES.map((s) => ({ id: s.id, title: s.title }));

  return (
    <CoachingClient
      coachingServices={COACHING_SERVICES}
      availableServices={allServicesOptions}
    />
  );
}
