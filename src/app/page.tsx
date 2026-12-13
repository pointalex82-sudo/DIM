import React from "react";
import HomeClient from "./HomeClient";
import { CORE_SERVICES, SERVICES, PORTFOLIO, SITE_SETTINGS } from "@/data/dim-data";

export default function HomePage() {
  const allServicesOptions = SERVICES.map((s) => ({ id: s.id, title: s.title }));

  return (
    <HomeClient
      services={CORE_SERVICES}
      portfolio={PORTFOLIO.slice(0, 4)}
      settings={SITE_SETTINGS}
      availableServices={allServicesOptions}
    />
  );
}
