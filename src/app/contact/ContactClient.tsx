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
  const [website, setWebsite] = useState("");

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
      setError("Veuillez remplir les champs requis.");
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
    <div className="bg-white text-[#1D1D1F] pt-28 sm:pt-36 pb-24 sm:pb-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Calm Header */}
        <MotionReveal className="max-w-2xl mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm font-semibold dim-gradient-text mb-2">
            Contact
          </p>
          <h1 className="font-display font-semibold text-3xl sm:text-5xl tracking-[-0.035em] leading-[1.08] text-[#1D1D1F]">
            Parlons de votre projet.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#6E6E73]">
            Réponse rapide sous 24h, sur WhatsApp ou par e-mail.
          </p>
        </MotionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10">
          {/* Left: Clean Contact Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <MotionReveal>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-card rounded-2xl sm:rounded-3xl p-6 flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-xs font-medium text-[#6E6E73]">WhatsApp</span>
                  <p className="font-display font-semibold text-lg sm:text-xl text-[#1D1D1F] mt-0.5">
                    {whatsappDisplay}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
              </a>
            </MotionReveal>

            <MotionReveal delay={0.04}>
              <div className="rounded-2xl sm:rounded-3xl bg-[#F5F5F7] p-6 space-y-2.5">
                <span className="text-xs font-medium text-[#6E6E73] block">
                  Téléphone
                </span>
                <div className="flex flex-col gap-1.5">
                  <a
                    href="tel:+22879652929"
                    className="flex items-center justify-between py-1.5 font-display font-semibold text-base sm:text-lg text-[#1D1D1F] hover:text-[#1432FF] transition-colors"
                  >
                    <span>{primaryPhone}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#86868B]" />
                  </a>
                  <a
                    href="tel:+22896065418"
                    className="flex items-center justify-between py-1.5 font-display font-semibold text-base sm:text-lg text-[#1D1D1F] hover:text-[#1432FF] transition-colors"
                  >
                    <span>{secondaryPhone}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#86868B]" />
                  </a>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.08}>
              <a
                href={`mailto:${emailDisplay}`}
                className="studio-card rounded-2xl sm:rounded-3xl p-6 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <span className="text-xs font-medium text-[#6E6E73]">Email</span>
                  <p className="font-display font-semibold text-sm sm:text-base text-[#1D1D1F] mt-0.5 break-all">
                    {emailDisplay}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#86868B] shrink-0" />
              </a>
            </MotionReveal>

            <MotionReveal delay={0.12}>
              <div className="grid grid-cols-2 gap-4">
                <a
                  href={SITE_SETTINGS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-card rounded-2xl sm:rounded-3xl p-5 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <InstagramIcon className="w-4 h-4 shrink-0" />
                    <span className="text-sm font-medium truncate">Instagram</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#86868B] shrink-0" />
                </a>

                <a
                  href={SITE_SETTINGS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-card rounded-2xl sm:rounded-3xl p-5 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <LinkedinIcon className="w-4 h-4 shrink-0" />
                    <span className="text-sm font-medium truncate">LinkedIn</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#86868B] shrink-0" />
                </a>
              </div>
            </MotionReveal>
          </div>

          {/* Right: Clean Apple Form Card + PDF Export */}
          <MotionReveal delay={0.06} className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E8E8ED] bg-white overflow-hidden shadow-[0_18px_50px_-24px_rgba(0,0,0,0.08)]">
              <div className="h-1.5 w-full dim-gradient-bg" />

              <div className="p-6 sm:p-10">
                {generatedDoc ? (
                  <div className="py-6 text-center flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl dim-gradient-bg text-white flex items-center justify-center mb-5 shadow-lg">
                      <Check className="w-8 h-8 stroke-[3]" />
                    </div>
                    <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.025em]">
                      Votre fiche projet est prête.
                    </h2>

                    <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5F5F7] text-xs sm:text-sm font-medium text-[#1D1D1F]">
                      <FileText className="w-4 h-4 text-dim-pink shrink-0" />
                      <span className="truncate max-w-[240px] sm:max-w-[340px]">
                        {generatedDoc.fileName}
                      </span>
                    </div>

                    {generatedDoc.emailSent && (
                      <p className="mt-2.5 text-xs font-medium text-emerald-600">
                        Copie envoyée à {emailDisplay}
                      </p>
                    )}

                    <div className="mt-7 w-full max-w-md space-y-3">
                      <button
                        onClick={handleWhatsAppSend}
                        className="w-full py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm sm:text-base font-medium inline-flex items-center justify-center gap-2 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Envoyer sur WhatsApp</span>
                      </button>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button
                          onClick={handleMailSend}
                          className="w-full py-3 rounded-full bg-[#1D1D1F] hover:opacity-90 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-opacity"
                        >
                          <Mail className="w-4 h-4" />
                          <span>Envoyer par Mail</span>
                        </button>

                        <button
                          onClick={() =>
                            downloadPdfFile(generatedDoc.pdfBase64, generatedDoc.fileName)
                          }
                          className="w-full py-3 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
                        >
                          <FileDown className="w-4 h-4" />
                          <span>Télécharger PDF</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-3.5 mb-7">
                      <img
                        src="/brand/logo-dim.jpg"
                        alt="DIM"
                        className="w-10 h-10 aspect-square object-contain rounded-xl shrink-0"
                      />
                      <div>
                        <span className="block text-xs font-semibold dim-gradient-text">
                          Fiche projet PDF
                        </span>
                        <h2 className="font-display font-semibold text-xl sm:text-2xl tracking-[-0.02em]">
                          Démarrer votre projet
                        </h2>
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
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
                        <div className="px-4 py-3 rounded-2xl bg-rose-50 text-rose-700 text-sm font-medium flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{error}</span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-[#6E6E73] mb-1.5">
                            Nom *
                          </label>
                          <input
                            type="text"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Votre nom"
                            className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] border border-transparent focus:border-[#1D1D1F] focus:bg-white text-[#1D1D1F] placeholder:text-[#86868B] text-base focus:outline-none transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#6E6E73] mb-1.5">
                            Entreprise
                          </label>
                          <input
                            type="text"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Optionnel"
                            className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] border border-transparent focus:border-[#1D1D1F] focus:bg-white text-[#1D1D1F] placeholder:text-[#86868B] text-base focus:outline-none transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-[#6E6E73] mb-1.5">
                            Email *
                          </label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="nom@email.com"
                            className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] border border-transparent focus:border-[#1D1D1F] focus:bg-white text-[#1D1D1F] placeholder:text-[#86868B] text-base focus:outline-none transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#6E6E73] mb-1.5">
                            WhatsApp *
                          </label>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+228 ..."
                            className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] border border-transparent focus:border-[#1D1D1F] focus:bg-white text-[#1D1D1F] placeholder:text-[#86868B] text-base focus:outline-none transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#6E6E73] mb-1.5">
                          Prestation
                        </label>
                        <div className="relative">
                          <select
                            value={serviceId}
                            onChange={(e) => setServiceId(e.target.value)}
                            className="w-full appearance-none px-4 py-3 pr-10 rounded-2xl bg-[#F5F5F7] border border-transparent focus:border-[#1D1D1F] focus:bg-white text-[#1D1D1F] font-medium text-base focus:outline-none transition-all"
                          >
                            <option value="">Choisir une prestation</option>
                            {services.map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.title}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="w-4 h-4 text-[#6E6E73] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#6E6E73] mb-1.5">
                          Votre besoin *
                        </label>
                        <textarea
                          required
                          rows={3}
                          value={needDesc}
                          onChange={(e) => setNeedDesc(e.target.value)}
                          placeholder="Décrivez brièvement votre projet..."
                          className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] border border-transparent focus:border-[#1D1D1F] focus:bg-white text-[#1D1D1F] placeholder:text-[#86868B] text-base focus:outline-none transition-all resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 rounded-full bg-[#1D1D1F] hover:opacity-90 text-white text-sm sm:text-base font-medium transition-opacity disabled:opacity-50"
                      >
                        {loading ? "Génération de la fiche..." : "Générer ma fiche PDF"}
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
