import React from "react";
import ServicesClient from "./ServicesClient";
import { SERVICES } from "@/data/dim-data";

export const metadata = {
  title: "Nos Services & Solutions Digitales | DIM",
  description:
    "Découvrez le catalogue des prestations de Digital Influence Marketing : Landing Page de Conversion, Acquisition Client, Sites Web, Coaching IA.",
};

export default function ServicesPage() {
  return <ServicesClient initialServices={SERVICES} />;
}
