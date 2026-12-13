import React from "react";
import CoachingClient from "./CoachingClient";
import { SERVICES } from "@/data/dim-data";

export const metadata = {
  title: "Coaching & Formations Digitales | DIM",
  description:
    "Coaching Facebook Ads, Intégration de l'Intelligence Artificielle, Outils Numériques et Création de Contenu.",
};

export default function CoachingPage() {
  const coachingServices = SERVICES.filter(
    (s) => s.category === "Coaching & Accompagnement"
  );
  const allServicesOptions = SERVICES.map((s) => ({ id: s.id, title: s.title }));

  return (
    <CoachingClient
      coachingServices={coachingServices}
      availableServices={allServicesOptions}
    />
  );
}
