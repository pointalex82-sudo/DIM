import React from "react";
import ServicesClient from "./ServicesClient";
import { CORE_SERVICES } from "@/data/dim-data";

export const metadata = {
  title: "Services | DIM",
  description:
    "Landing Page de Conversion, Systèmes d’Acquisition Client, Sites Web Professionnels et Solutions Sur-Mesure.",
};

export default function ServicesPage() {
  return <ServicesClient initialServices={CORE_SERVICES} />;
}
