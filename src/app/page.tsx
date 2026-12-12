import React from "react";
import prisma from "@/lib/prisma";
import HomeClient from "./HomeClient";

export const revalidate = 0;

export default async function HomePage() {
  const [services, portfolio, settings, allServicesOptions] = await Promise.all([
    prisma.service.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
      take: 6,
    }),
    prisma.portfolioItem.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
      take: 4,
    }),
    prisma.siteSettings.findUnique({
      where: { id: "default" },
    }),
    prisma.service.findMany({
      where: { isActive: true },
      select: { id: true, title: true },
      orderBy: { order: "asc" },
    }),
  ]);

  return (
    <HomeClient
      services={services}
      portfolio={portfolio}
      settings={settings}
      availableServices={allServicesOptions}
    />
  );
}
