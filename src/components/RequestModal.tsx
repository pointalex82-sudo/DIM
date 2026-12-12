"use client";

import React, { useState, useEffect } from "react";
import { X, ArrowUpRight, Check, MessageCircle, AlertCircle, ChevronDown } from "lucide-react";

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

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setServiceId(initialServiceId || "");
    setServiceName(initialServiceName || "");
  }, [initialServiceId, initialServiceName, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !email.trim() || !phone.trim() || !needDesc.trim()) {
      setError("Champs requis manquants.");
      return;
    }

    setLoading(true);
    try {
      const selectedObj = availableServices.find((s) => s.id === serviceId);
      const effectiveServiceName = selectedObj
        ? selectedObj.title
        : serviceName || "Demande";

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
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur d'envoi.");
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || "Erreur.");
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Bonjour DIM ! Demande : ${serviceName || "Projet"}\nNom : ${fullName}\nTel : ${phone}`
    );
    window.open(`https://wa.me/22896065418?text=${text}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#09090B]/75 backdrop-blur-md">
      <div className="relative w-full max-w-xl my-auto bg-white rounded-[32px] overflow-hidden shadow-[0_32px_90px_-20px_rgba(0,0,0,0.45)] border border-[#E4E4E7] text-[#09090B]">
        {/* Top Signature Brand Gradient Strip */}
        <div className="h-2 w-full dim-gradient-bg" />

        <div className="p-6 sm:p-9">
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="absolute top-7 right-6 w-11 h-11 rounded-2xl border-2 border-[#E4E4E7] hover:border-[#09090B] hover:bg-[#09090B] hover:text-white flex items-center justify-center transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {success ? (
            <div className="py-10 text-center flex flex-col items-center">
              <div className="w-20 h-20 rounded-3xl dim-gradient-bg text-white flex items-center justify-center mb-6 shadow-xl">
                <Check className="w-10 h-10 stroke-[3]" />
              </div>
              <h3 className="font-display font-extrabold text-4xl tracking-tight text-[#09090B]">
                REÇU<span className="dim-gradient-text">.</span>
              </h3>
              <p className="mt-3 px-4 py-1.5 rounded-full bg-dim-surface font-heading font-bold text-sm uppercase tracking-wider text-[#09090B]">
                Réponse sous 24h
              </p>

              <button
                onClick={handleWhatsApp}
                className="mt-8 w-full py-4 rounded-2xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-heading font-bold text-base sm:text-lg flex items-center justify-center gap-2.5 shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Continuer sur WhatsApp</span>
                <ArrowUpRight className="w-5 h-5" />
              </button>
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
                    className="group w-full py-4 sm:py-4.5 rounded-2xl bg-[#09090B] hover:dim-gradient-bg text-white font-heading font-bold text-base sm:text-lg flex items-center justify-center gap-2 shadow-lg transition-all duration-300 disabled:opacity-50"
                  >
                    <span>{loading ? "Envoi..." : "Envoyer"}</span>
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
