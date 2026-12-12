import React from "react";
import prisma from "@/lib/prisma";
import ServicesClient from "./ServicesClient";

export const metadata = {
  title: "Nos Services & Solutions Digitales | DIM",
  description:
    "Découvrez le catalogue complet des prestations de Digital Influence Marketing : Développement Web, Acquisition Meta Ads, Tunnels de Vente, Stratégie de Contenu et Coaching.",
};

export const revalidate = 0;

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  });

  return <ServicesClient initialServices={services} />;
}

