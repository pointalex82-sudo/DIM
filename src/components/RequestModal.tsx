"use client";

import React, { useState, useEffect } from "react";
import {
  X,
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
  const [website, setWebsite] = useState("");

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
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/50 backdrop-blur-md">
      <div className="relative w-full max-w-lg my-auto bg-white rounded-3xl overflow-hidden shadow-2xl border border-black/[0.06] text-[#1D1D1F]">
        <div className="h-1.5 w-full dim-gradient-bg" />

        <div className="p-6 sm:p-8">
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F5F5F7] hover:bg-[#1D1D1F] hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {generatedDoc ? (
            <div className="py-5 text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl dim-gradient-bg text-white flex items-center justify-center mb-4 shadow-lg">
                <Check className="w-7 h-7 stroke-[3]" />
              </div>

              <h3 className="font-display font-semibold text-2xl tracking-[-0.025em]">
                Votre fiche projet est prête.
              </h3>

              <div className="mt-3.5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F5F7] text-xs sm:text-sm font-medium">
                <FileText className="w-4 h-4 text-dim-pink shrink-0" />
                <span className="truncate max-w-[230px] sm:max-w-[300px]">
                  {generatedDoc.fileName}
                </span>
              </div>

              {generatedDoc.emailSent && (
                <p className="mt-2 text-xs font-medium text-emerald-600">
                  Copie envoyée à {SITE_SETTINGS.email}
                </p>
              )}

              <div className="mt-6 w-full space-y-2.5">
                <button
                  onClick={handleWhatsAppSend}
                  className="w-full py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm sm:text-base font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Envoyer sur WhatsApp</span>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={handleMailSend}
                    className="w-full py-3 rounded-full bg-[#1D1D1F] hover:opacity-90 text-white text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 transition-opacity"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Par Mail</span>
                  </button>

                  <button
                    onClick={() =>
                      downloadPdfFile(generatedDoc.pdfBase64, generatedDoc.fileName)
                    }
                    className="w-full py-3 rounded-full bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <FileDown className="w-4 h-4" />
                    <span>PDF</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-3 pr-10 mb-6">
                <img
                  src="/brand/logo-dim.jpg"
                  alt="DIM"
                  className="w-10 h-10 aspect-square object-contain rounded-xl shrink-0"
                />
                <div className="min-w-0">
                  <span className="block text-xs font-semibold dim-gradient-text truncate">
                    {serviceName || "Nouveau projet"}
                  </span>
                  <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-[-0.02em]">
                    Démarrer votre projet
                  </h3>
                </div>
              </div>

              {error && (
                <div className="mb-4 px-4 py-3 rounded-2xl bg-rose-50 text-rose-700 text-sm font-medium flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5">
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
                    <label className="block text-xs font-medium text-[#6E6E73] mb-1">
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
                        className="w-full appearance-none px-4 py-3 pr-10 rounded-2xl bg-[#F5F5F7] border border-transparent focus:border-[#1D1D1F] focus:bg-white text-[#1D1D1F] font-medium text-base focus:outline-none transition-all"
                      >
                        <option value="">Choisir une prestation</option>
                        {availableServices.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#6E6E73] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-medium text-[#6E6E73] mb-1">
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
                    <label className="block text-xs font-medium text-[#6E6E73] mb-1">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-medium text-[#6E6E73] mb-1">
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
                    <label className="block text-xs font-medium text-[#6E6E73] mb-1">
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
                  <label className="block text-xs font-medium text-[#6E6E73] mb-1">
                    Votre besoin *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={needDesc}
                    onChange={(e) => setNeedDesc(e.target.value)}
                    placeholder="Site web, Acquisition, Coaching..."
                    className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] border border-transparent focus:border-[#1D1D1F] focus:bg-white text-[#1D1D1F] placeholder:text-[#86868B] text-base focus:outline-none transition-all resize-none"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-full bg-[#1D1D1F] hover:opacity-90 text-white text-sm sm:text-base font-medium transition-opacity disabled:opacity-50"
                  >
                    {loading ? "Génération de la fiche..." : "Générer ma fiche PDF"}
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
