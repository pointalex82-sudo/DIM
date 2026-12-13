import React from "react";
import RealisationsClient from "./RealisationsClient";
import { PORTFOLIO, SERVICES } from "@/data/dim-data";

export const metadata = {
  title: "Projets & Réalisations | DIM",
  description:
    "Découvrez les projets de Digital Influence Marketing (DIM) et lancez le vôtre en 1 clic.",
};

export default function RealisationsPage() {
  const allServicesOptions = SERVICES.map((s) => ({ id: s.id, title: s.title }));

  return (
    <RealisationsClient
      initialPortfolio={PORTFOLIO}
      availableServices={allServicesOptions}
    />
  );
}
