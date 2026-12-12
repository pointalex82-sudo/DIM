import React from "react";
import prisma from "@/lib/prisma";
import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact & Devis | Digital Influence Marketing (DIM)",
  description:
    "Contactez l'équipe de Digital Influence Marketing pour discuter de votre projet digital, demander un devis ou initier un accompagnement.",
};

export const revalidate = 0;

export default async function ContactPage() {
  const [settings, services] = await Promise.all([
    prisma.siteSettings.findUnique({ where: { id: "default" } }),
    prisma.service.findMany({
      where: { isActive: true },
      select: { id: true, title: true },
      orderBy: { order: "asc" },
    }),
  ]);

  return <ContactClient settings={settings} services={services} />;
}

