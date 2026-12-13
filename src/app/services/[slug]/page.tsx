import React from "react";
import { notFound } from "next/navigation";
import ServiceDetailClient from "./ServiceDetailClient";
import { SERVICES } from "@/data/dim-data";

interface PageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: PageProps) {
  const service = SERVICES.find((s) => s.slug === params.slug);
  if (!service) return { title: "Prestation non trouvée | DIM" };

  return {
    title: `${service.title} | DIM`,
    description: service.shortDesc,
  };
}

export default function ServiceDetailPage({ params }: PageProps) {
  const service = SERVICES.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const allServices = SERVICES.map((s) => ({
    id: s.id,
    title: s.title,
    slug: s.slug,
  }));

  return <ServiceDetailClient service={service} allServices={allServices} />;
}
