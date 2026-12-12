import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import prisma from "@/lib/prisma";
import ServiceDetailClient from "./ServiceDetailClient";

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: PageProps) {
  const service = await prisma.service.findUnique({
    where: { slug: params.slug },
  });

  if (!service) return { title: "Prestation non trouvée | DIM" };

  return {
    title: `${service.title} | DIM Solutions Digitales`,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const service = await prisma.service.findUnique({
    where: { slug: params.slug },
  });

  if (!service) notFound();

  const allServices = await prisma.service.findMany({
    where: { isActive: true },
    select: { id: true, title: true, slug: true },
    orderBy: { order: "asc" },
  });

  return <ServiceDetailClient service={service} allServices={allServices} />;
}

