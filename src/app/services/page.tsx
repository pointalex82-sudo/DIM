import React from "react";
import ServicesClient from "./ServicesClient";
import { CORE_SERVICES } from "@/data/dim-data";

export const metadata = {
  title: "Services | DIM",
  description:
    "Sites web professionnels, landing pages de conversion, systèmes d’acquisition et solutions web sur-mesure.",
};

export default function ServicesPage() {
  return <ServicesClient initialServices={CORE_SERVICES} />;
}
