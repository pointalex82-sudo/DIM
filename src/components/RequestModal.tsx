"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  ArrowUpRight,
  Check,
  MessageCircle,
  AlertCircle,
  ChevronDown,
  FileDown,
  Mail,
  FileText,
} from "lucide-react";
import { SITE_SETTINGS } from "@/data/dim-data";
import {
  downloadPdfFile,
  sharePdfViaWhatsApp,
  sendSummaryViaMail,
} from "@/lib/shareDocument";

interface ServiceOption {
  id: string;
  title: string;
}

interface RequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
  initialServiceName?: string;
  availableServices?: ServiceOption[];
}

interface GeneratedDoc {
  reference: string;
  fileName: string;
  pdfBase64: string;
  emailSent: boolean;
}

export function RequestModal({
  isOpen,
  onClose,
  initialServiceId = "",
  initialServiceName = "",
  availableServices = [],
}: RequestModalProps) {
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceId, setServiceId] = useState(initialServiceId);
  const [serviceName, setServiceName] = useState(initialServiceName);
  const [needDesc, setNeedDesc] = useState("");
  const [website, setWebsite] = useState(""); // invisible honeypot

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedDoc, setGeneratedDoc] = useState<GeneratedDoc | null>(null);

  useEffect(() => {
    setServiceId(initialServiceId || "");
    setServiceName(initialServiceName || "");
  }, [initialServiceId, initialServiceName, isOpen]);

  if (!isOpen) return null;

  const effectiveServiceName = (() => {
    const found = availableServices.find((s) => s.id === serviceId);
    return found ? found.title : serviceName || "Nouveau Projet DIM";
  })();

  const buildSummaryText = (ref: string) =>
    `Bonjour DIM !\nVoici ma fiche projet (${ref})\n\n• Prestation : ${effectiveServiceName}\n• Nom : ${fullName}\n${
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
          serviceName: effectiveServiceName,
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
      whatsappDigits: SITE_SETTINGS.whatsappDigits,
      summaryText: buildSummaryText(generatedDoc.reference),
    });
  };

  const handleMailSend = () => {
    if (!generatedDoc) return;
    sendSummaryViaMail({
      base64: generatedDoc.pdfBase64,
      fileName: generatedDoc.fileName,
      toEmail: SITE_SETTINGS.email,
      subject: `[DIM · ${generatedDoc.reference}] ${effectiveServiceName} — ${fullName}`,
      bodyText: `${buildSummaryText(generatedDoc.reference)}\n\n(Fiche PDF téléchargée : ${generatedDoc.fileName} — à joindre à cet e-mail.)`,
    });
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-[#09090B]/75 backdrop-blur-md">
      <div className="relative w-full max-w-xl my-auto bg-white rounded-3xl sm:rounded-[32px] overflow-hidden shadow-[0_32px_90px_-20px_rgba(0,0,0,0.45)] border border-[#E4E4E7] text-[#09090B]">
        {/* Top Signature Brand Gradient Strip */}
        <div className="h-1.5 sm:h-2 w-full dim-gradient-bg" />

        <div className="p-5 sm:p-9">
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="absolute top-5 sm:top-7 right-4 sm:right-6 w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl border border-[#E4E4E7] sm:border-2 hover:border-[#09090B] hover:bg-[#09090B] hover:text-white flex items-center justify-center transition-all"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {generatedDoc ? (
            <div className="py-6 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl dim-gradient-bg text-white flex items-center justify-center mb-5 shadow-xl">
                <Check className="w-9 h-9 stroke-[3]" />
              </div>

              <h3 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#09090B]">
                FICHE PRÊTE<span className="dim-gradient-text">.</span>
              </h3>

              {/* Styled PDF Document Preview Pill */}
              <div className="mt-4 inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-dim-surface border border-dim-line text-sm font-heading font-bold text-[#09090B]">
                <FileText className="w-4 h-4 text-dim-pink shrink-0" />
                <span className="truncate max-w-[240px] sm:max-w-[320px]">
                  {generatedDoc.fileName}
                </span>
              </div>

              {generatedDoc.emailSent && (
                <p className="mt-2.5 text-xs font-heading font-bold uppercase tracking-wider text-emerald-600">
                  Copie envoyée à {SITE_SETTINGS.email}
                </p>
              )}

              <div className="mt-7 w-full space-y-3">
                <button
                  onClick={handleWhatsAppSend}
                  className="w-full py-4 rounded-2xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-heading font-bold text-base sm:text-lg flex items-center justify-center gap-2.5 shadow-lg transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Envoyer sur WhatsApp</span>
                  <ArrowUpRight className="w-5 h-5" />
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleMailSend}
                    className="w-full py-3.5 rounded-2xl bg-[#09090B] hover:dim-gradient-bg text-white font-heading font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Envoyer par Mail</span>
                  </button>

                  <button
                    onClick={() =>
                      downloadPdfFile(generatedDoc.pdfBase64, generatedDoc.fileName)
                    }
                    className="w-full py-3.5 rounded-2xl border-2 border-[#09090B] text-[#09090B] hover:bg-[#09090B] hover:text-white font-heading font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all"
                  >
                    <FileDown className="w-4 h-4" />
                    <span>Télécharger PDF</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div>
              {/* Header with untouched official DIM Logo */}
              <div className="flex items-center gap-4 pr-12 mb-7">
                <img
                  src="/brand/logo-dim.jpg"
                  alt="DIM"
                  className="w-12 h-12 aspect-square object-contain rounded-xl shadow-sm shrink-0"
                />
                <div className="min-w-0">
                  <span className="block font-heading font-bold text-xs uppercase tracking-[0.16em] dim-gradient-text truncate">
                    {serviceName || "NOUVEAU PROJET"}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#09090B] leading-tight">
                    DÉMARRER<span className="dim-gradient-text">.</span>
                  </h3>
                </div>
              </div>

              {error && (
                <div className="mb-5 px-4 py-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-bold flex items-center gap-2.5">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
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

                {availableServices.length > 0 && (
                  <div>
                    <label className="block font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#09090B] mb-2">
                      Prestation
                    </label>
                    <div className="relative">
                      <select
                        value={serviceId}
                        onChange={(e) => {
                          setServiceId(e.target.value);
                          const found = availableServices.find(
                            (s) => s.id === e.target.value
                          );
                          if (found) setServiceName(found.title);
                        }}
                        className="w-full appearance-none px-4 py-3.5 pr-11 rounded-2xl bg-[#FAFAFB] border-2 border-[#E4E4E7] hover:border-[#09090B]/40 focus:border-[#09090B] focus:bg-white text-[#09090B] font-heading font-bold text-base focus:outline-none transition-all"
                      >
                        <option value="">Sélectionner une prestation</option>
                        {availableServices.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-5 h-5 text-[#09090B] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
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
                      className="w-full px-4 py-3.5 rounded-2xl bg-[#FAFAFB] border-2 border-[#E4E4E7] hover:border-[#09090B]/40 focus:border-[#09090B] focus:bg-white text-[#09090B] placeholder:text-[#71717A] font-medium text-base focus:outline-none transition-all"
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
                      className="w-full px-4 py-3.5 rounded-2xl bg-[#FAFAFB] border-2 border-[#E4E4E7] hover:border-[#09090B]/40 focus:border-[#09090B] focus:bg-white text-[#09090B] placeholder:text-[#71717A] font-medium text-base focus:outline-none transition-all"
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
                      className="w-full px-4 py-3.5 rounded-2xl bg-[#FAFAFB] border-2 border-[#E4E4E7] hover:border-[#09090B]/40 focus:border-[#09090B] focus:bg-white text-[#09090B] placeholder:text-[#71717A] font-medium text-base focus:outline-none transition-all"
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
                      className="w-full px-4 py-3.5 rounded-2xl bg-[#FAFAFB] border-2 border-[#E4E4E7] hover:border-[#09090B]/40 focus:border-[#09090B] focus:bg-white text-[#09090B] placeholder:text-[#71717A] font-medium text-base focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-heading font-bold text-xs uppercase tracking-[0.14em] text-[#09090B] mb-2">
                    Objectif *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={needDesc}
                    onChange={(e) => setNeedDesc(e.target.value)}
                    placeholder="Site web, Ads, Coaching..."
                    className="w-full px-4 py-3.5 rounded-2xl bg-[#FAFAFB] border-2 border-[#E4E4E7] hover:border-[#09090B]/40 focus:border-[#09090B] focus:bg-white text-[#09090B] placeholder:text-[#71717A] font-medium text-base focus:outline-none transition-all resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="group w-full py-4 rounded-2xl bg-[#09090B] hover:dim-gradient-bg text-white font-heading font-bold text-base sm:text-lg flex items-center justify-center gap-2 shadow-lg transition-all duration-300 disabled:opacity-50"
                  >
                    <span>{loading ? "Génération de la fiche..." : "Générer ma fiche & Envoyer"}</span>
                    {!loading && (
                      <ArrowUpRight className="w-5 h-5 stroke-[2.5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default RequestModal;
