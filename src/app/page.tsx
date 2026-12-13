import React from "react";
import HomeClient from "./HomeClient";
import { SERVICES, PORTFOLIO, SITE_SETTINGS } from "@/data/dim-data";

export default function HomePage() {
  const topServices = SERVICES.slice(0, 6);
  const allServicesOptions = SERVICES.map((s) => ({ id: s.id, title: s.title }));

  return (
    <HomeClient
      services={topServices}
      portfolio={PORTFOLIO.slice(0, 4)}
      settings={SITE_SETTINGS}
      availableServices={allServicesOptions}
    />
  );
}
