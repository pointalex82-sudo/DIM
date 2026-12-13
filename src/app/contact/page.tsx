import React from "react";
import ContactClient from "./ContactClient";
import { SERVICES, SITE_SETTINGS } from "@/data/dim-data";

export const metadata = {
  title: "Contact & Devis | Digital Influence Marketing (DIM)",
  description:
    "Contactez Digital Influence Marketing pour démarrer votre projet : WhatsApp, téléphone ou fiche projet PDF.",
};

export default function ContactPage() {
  const services = SERVICES.map((s) => ({ id: s.id, title: s.title }));
  return <ContactClient settings={SITE_SETTINGS} services={services} />;
}
