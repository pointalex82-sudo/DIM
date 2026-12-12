import React from "react";
import prisma from "@/lib/prisma";
import RealisationsClient from "./RealisationsClient";

export const metadata = {
  title: "Nos Réalisations & Portfolio | DIM",
  description:
    "Découvrez les projets web, campagnes publicitaires et identités de marque conçus par Digital Influence Marketing (DIM).",
};

export const revalidate = 0;

export default async function RealisationsPage() {
  const portfolio = await prisma.portfolioItem.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  });

  const allServicesOptions = await prisma.service.findMany({
    where: { isActive: true },
    select: { id: true, title: true },
    orderBy: { order: "asc" },
  });

  return (
    <RealisationsClient initialPortfolio={portfolio} availableServices={allServicesOptions} />
  );
}

