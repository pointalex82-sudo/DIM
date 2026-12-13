"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  MessageCircle,
  AlertCircle,
  ChevronDown,
  FileDown,
  FileText,
  Mail,
} from "lucide-react";
import { InstagramIcon, LinkedinIcon } from "@/components/SocialIcons";
import { MotionReveal } from "@/components/MotionReveal";
import { SITE_SETTINGS } from "@/data/dim-data";
import {
  downloadPdfFile,
  sharePdfViaWhatsApp,
  sendSummaryViaMail,
} from "@/lib/shareDocument";

interface ContactClientProps {
  settings: any;
  services: { id: string; title: string }[];
}

interface GeneratedDoc {
  reference: string;
  fileName: string;
  pdfBase64: string;
  emailSent: boolean;
}

export default function ContactClient({ settings, services }: ContactClientProps) {
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [needDesc, setNeedDesc] = useState("");
  const [website, setWebsite] = useState(""); // invisible honeypot

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedDoc, setGeneratedDoc] = useState<GeneratedDoc | null>(null);

  const primaryPhone = settings?.primaryPhone || "+228 79652929";
  const secondaryPhone = settings?.secondaryPhone || "+228 96065418";
  const whatsappDisplay = "+228 96065418";
  const whatsappNumber = (settings?.whatsapp || "22896065418").replace(/[^0-9]/g, "");
  const emailDisplay = settings?.email || SITE_SETTINGS.email;

  const selectedServiceName = (() => {
    const found = services.find((s) => s.id === serviceId);
    return found ? found.title : "Contact Direct";
  })();

  const buildSummaryText = (ref: string) =>
    `Bonjour DIM !\nVoici ma fiche projet (${ref})\n\n• Prestation : ${selectedServiceName}\n• Nom : ${fullName}\n${
      company ? `• Entreprise : ${company}\n` : ""
    }• Email : ${email}\n• WhatsApp : ${phone}\n• Objectif : ${needDesc}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !email.trim() || !phone.trim() || !needDesc.trim()) {
      setError("Champs requis manquants.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          company,
          email,
          phone,
          serviceId: serviceId || null,
          serviceName: selectedServiceName,
          needDesc,
          website,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur d'envoi.");
      setGeneratedDoc({
        reference: data.reference,
        fileName: data.fileName,
        pdfBase64: data.pdfBase64,
        emailSent: Boolean(data.emailSent),
      });
    } catch (err: any) {
      setError(err.message || "Erreur.");
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppSend = async () => {
    if (!generatedDoc) return;
    await sharePdfViaWhatsApp({
      base64: generatedDoc.pdfBase64,
      fileName: generatedDoc.fileName,
      whatsappDigits: whatsappNumber,
      summaryText: buildSummaryText(generatedDoc.reference),
    });
  };

  const handleMailSend = () => {
    if (!generatedDoc) return;
    sendSummaryViaMail({
      base64: generatedDoc.pdfBase64,
      fileName: generatedDoc.fileName,
      toEmail: emailDisplay,
      subject: `[DIM · ${generatedDoc.reference}] ${selectedServiceName} — ${fullName}`,
      bodyText: `${buildSummaryText(generatedDoc.reference)}\n\n(Fiche PDF téléchargée : ${generatedDoc.fileName} — à joindre à cet e-mail.)`,
    });
  };

  return (
    <div className="bg-transparent text-[#09090B] pt-24 sm:pt-32 pb-16 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Giant 1-word header */}
        <MotionReveal className="pt-4 sm:pt-6 pb-6 sm:pb-10 border-b border-dim-line sm:border-b-2 flex items-end justify-between gap-4">
          <h1 className="font-display font-extrabold text-3xl sm:text-7xl tracking-[-0.045em] leading-[0.94] uppercase">
            CONTACT<span className="dim-gradient-text">.</span>
          </h1>
          <span className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-dim-surface font-heading font-bold text-xs sm:text-sm uppercase tracking-wider text-[#09090B]">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#25D366]" />
            Réponse 24h
          </span>
        </MotionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 pt-7 sm:pt-12">
          {/* Left: Direct 1-Click Tiles + Socials */}
          <div className="lg:col-span-5 flex flex-col gap-3.5 sm:gap-5">
            <MotionReveal>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="dim-tile group rounded-2xl sm:rounded-3xl p-4 sm:p-7 flex items-center justify-between gap-3 overflow-hidden"
              >
                <div className="min-w-0">
                  <span className="font-heading font-bold text-xs sm:text-sm uppercase tracking-wider opacity-65">
                    WhatsApp
                  </span>
                  <p className="font-display font-extrabold text-lg sm:text-2xl mt-0.5 sm:mt-1">
                    {whatsappDisplay}
                  </p>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-md">
                  <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              </a>
            </MotionReveal>

            <MotionReveal delay={0.04}>
              <div className="rounded-2xl sm:rounded-3xl border border-dim-line sm:border-2 p-4 sm:p-7 bg-white space-y-2 sm:space-y-3">
                <span className="font-heading font-bold text-xs sm:text-sm uppercase tracking-wider text-ink-muted block">
                  Téléphone
                </span>
                <div className="flex flex-col gap-1 sm:gap-2">
                  <a
                    href="tel:+22879652929"
                    className="group flex items-center justify-between py-2 px-3 -mx-3 rounded-xl hover:bg-[#09090B] hover:text-white transition-colors"
                  >
                    <span className="font-display font-extrabold text-base sm:text-2xl">
                      {primaryPhone}
                    </span>
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  </a>
                  <a
                    href="tel:+22896065418"
                    className="group flex items-center justify-between py-2 px-3 -mx-3 rounded-xl hover:bg-[#09090B] hover:text-white transition-colors"
                  >
                    <span className="font-display font-extrabold text-base sm:text-2xl">
                      {secondaryPhone}
                    </span>
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  </a>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.08}>
              <a
                href={`mailto:${emailDisplay}`}
                className="dim-tile group rounded-2xl sm:rounded-3xl p-4 sm:p-7 flex items-center justify-between gap-3 overflow-hidden"
              >
                <div className="min-w-0">
                  <span className="font-heading font-bold text-xs sm:text-sm uppercase tracking-wider opacity-65">
                    Email
                  </span>
                  <p className="font-display font-bold text-sm sm:text-lg mt-0.5 sm:mt-1 break-all sm:truncate">
                    {emailDisplay}
                  </p>
                </div>
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-current/20 sm:border-2 flex items-center justify-center shrink-0">
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </a>
            </MotionReveal>

            {/* Social Media Equal Tiles (Instagram + LinkedIn) */}
            <MotionReveal delay={0.12}>
              <div className="grid grid-cols-2 auto-rows-fr gap-3 sm:gap-4">
                <a
                  href={SITE_SETTINGS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dim-tile rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <InstagramIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                    <span className="font-heading font-bold text-xs sm:text-base truncate">
                      Instagram
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </a>

                <a
                  href={SITE_SETTINGS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dim-tile rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <LinkedinIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                    <span className="font-heading font-bold text-xs sm:text-base truncate">
                      LinkedIn
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </a>
              </div>
            </MotionReveal>
          </div>

          {/* Right: Luxury Editorial Form Card + PDF Document Export */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl sm:rounded-[32px] border sm:border-2 border-[#E4E4E7] bg-white overflow-hidden shadow-[0_20px_50px_-24px_rgba(9,9,11,0.14)]">
              <div className="h-1.5 sm:h-2 w-full dim-gradient-bg" />

              <div className="p-5 sm:p-10">
                {generatedDoc ? (
                  <div className="py-8 text-center flex flex-col items-center">
                    <div className="w-20 h-20 rounded-3xl dim-gradient-bg text-white flex items-center justify-center mb-6 shadow-xl">
                      <Check className="w-10 h-10 stroke-[3]" />
                    </div>
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
                      FICHE PRÊTE<span className="dim-gradient-text">.</span>
                    </h2>

                    <div className="mt-4 inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-dim-surface border border-dim-line text-sm font-heading font-bold text-[#09090B]">
                      <FileText className="w-4 h-4 text-dim-pink shrink-0" />
                      <span className="truncate max-w-[260px] sm:max-w-[360px]">
                        {generatedDoc.fileName}
                      </span>
                    </div>

                    {generatedDoc.emailSent && (
                      <p className="mt-2.5 text-xs font-heading font-bold uppercase tracking-wider text-emerald-600">
                        Copie envoyée à {emailDisplay}
                      </p>
                    )}

                    <div className="mt-8 w-full max-w-md space-y-3">
                      <button
                        onClick={handleWhatsAppSend}
                        className="w-full py-4 rounded-2xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-heading font-bold text-base sm:text-lg inline-flex items-center justify-center gap-2.5 shadow-lg transition-all"
                      >
                        <MessageCircle className="w-5 h-5" />
                        <span>Envoyer sur WhatsApp</span>
                        <ArrowUpRight className="w-5 h-5" />
                      </button>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button
                          onClick={handleMailSend}
                          className="w-full py-3.5 rounded-2xl bg-[#09090B] hover:dim-gradient-bg text-white font-heading font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-all"
                        >
                          <Mail className="w-4 h-4" />
                          <span>Envoyer par Mail</span>
                        </button>

                        <button
                          onClick={() =>
                            downloadPdfFile(generatedDoc.pdfBase64, generatedDoc.fileName)
                          }
                          className="w-full py-3.5 rounded-2xl border-2 border-[#09090B] text-[#09090B] hover:bg-[#09090B] hover:text-white font-heading font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-all"
                        >
                          <FileDown className="w-4 h-4" />
                          <span>Télécharger PDF</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-4 mb-8">
                      <img
                        src="/brand/icon-dim.jpg"
                        alt="DIM"
                        className="w-12 h-12 aspect-square object-contain rounded-xl shadow-sm shrink-0"
                      />
                      <div>
                        <span className="block font-heading font-bold text-xs uppercase tracking-[0.16em] dim-gradient-text">
                          FICHE PROJET PDF
                        </span>
                        <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight">
                          DÉMARRER<span className="dim-gradient-text">.</span>
                        </h2>
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Invisible anti-spam honeypot */}
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        className="hidden"
                        aria-hidden="true"
                      />

                      {error && (
                        <div className="px-4 py-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-bold flex items-center gap-2.5">
                          <AlertCircle className="w-5 h-5 shrink-0" />
                          <span>{error}</span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#09090B] mb-2">
                            Nom *
                          </label>
                          <input
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Votre nom"
                            className="w-full px-4 py-4 rounded-2xl bg-[#FAFAFB] border-2 border-[#E4E4E7] hover:border-[#09090B]/40 focus:border-[#09090B] focus:bg-white text-[#09090B] placeholder:text-[#71717A] font-medium text-base focus:outline-none transition-all"
                          />
                        </div>
                        <div>
                          <label className="block font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#09090B] mb-2">
                            Entreprise
                          </label>
                          <input
                            type="text"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Optionnel"
                            className="w-full px-4 py-4 rounded-2xl bg-[#FAFAFB] border-2 border-[#E4E4E7] hover:border-[#09090B]/40 focus:border-[#09090B] focus:bg-white text-[#09090B] placeholder:text-[#71717A] font-medium text-base focus:outline-none transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#09090B] mb-2">
                            Email *
                          </label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="nom@email.com"
                            className="w-full px-4 py-4 rounded-2xl bg-[#FAFAFB] border-2 border-[#E4E4E7] hover:border-[#09090B]/40 focus:border-[#09090B] focus:bg-white text-[#09090B] placeholder:text-[#71717A] font-medium text-base focus:outline-none transition-all"
                          />
                        </div>
                        <div>
                          <label className="block font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#09090B] mb-2">
                            WhatsApp *
                          </label>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+228 ..."
                            className="w-full px-4 py-4 rounded-2xl bg-[#FAFAFB] border-2 border-[#E4E4E7] hover:border-[#09090B]/40 focus:border-[#09090B] focus:bg-white text-[#09090B] placeholder:text-[#71717A] font-medium text-base focus:outline-none transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#09090B] mb-2">
                          Prestation
                        </label>
                        <div className="relative">
                          <select
                            value={serviceId}
                            onChange={(e) => setServiceId(e.target.value)}
                            className="w-full appearance-none px-4 py-4 pr-11 rounded-2xl bg-[#FAFAFB] border-2 border-[#E4E4E7] hover:border-[#09090B]/40 focus:border-[#09090B] focus:bg-white text-[#09090B] font-heading font-bold text-base focus:outline-none transition-all"
                          >
                            <option value="">Sélectionner une prestation</option>
                            {services.map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.title}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="w-5 h-5 text-[#09090B] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      </div>

                      <div>
                        <label className="block font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#09090B] mb-2">
                          Objectif *
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={needDesc}
                          onChange={(e) => setNeedDesc(e.target.value)}
                          placeholder="Site web, Ads, Coaching..."
                          className="w-full px-4 py-4 rounded-2xl bg-[#FAFAFB] border-2 border-[#E4E4E7] hover:border-[#09090B]/40 focus:border-[#09090B] focus:bg-white text-[#09090B] placeholder:text-[#71717A] font-medium text-base focus:outline-none transition-all resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="group w-full py-4 sm:py-5 rounded-2xl bg-[#09090B] hover:dim-gradient-bg text-white font-heading font-bold text-base sm:text-lg inline-flex items-center justify-center gap-2 shadow-lg transition-all duration-300 disabled:opacity-50"
                      >
                        <span>
                          {loading
                            ? "Génération de la fiche..."
                            : "Générer ma fiche & Envoyer"}
                        </span>
                        {!loading && (
                          <ArrowUpRight className="w-5 h-5 stroke-[2.5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        )}
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </div>
  );
}
