import React from "react";
import prisma from "@/lib/prisma";
import CoachingClient from "./CoachingClient";

export const metadata = {
  title: "Coaching & Formations Digitales | DIM",
  description:
    "Développez les compétences numériques d'élite de vos équipes : Coaching Facebook Ads, Intégration de l'Intelligence Artificielle et Maîtrise des Outils Digitaux.",
};

export const revalidate = 0;

export default async function CoachingPage() {
  const coachingServices = await prisma.service.findMany({
    where: {
      category: "Coaching & Accompagnement",
      isActive: true,
    },
    orderBy: { order: "asc" },
  });

  const allServicesOptions = await prisma.service.findMany({
    where: { isActive: true },
    select: { id: true, title: true },
    orderBy: { order: "asc" },
  });

  return (
    <CoachingClient
      coachingServices={coachingServices}
      availableServices={allServicesOptions}
    />
  );
}

