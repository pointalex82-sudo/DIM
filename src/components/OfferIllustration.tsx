"use client";

import React, { useId } from "react";

export type IllustrationKind =
  | "ia"
  | "ads"
  | "outils"
  | "contenu"
  | "landing"
  | "funnel"
  | "growth"
  | "webpro"
  | "vitrine"
  | "custom"
  | "spark";

interface OfferIllustrationProps {
  kind: IllustrationKind;
  className?: string;
}

export function OfferIllustration({
  kind,
  className = "w-14 h-14 sm:w-16 sm:h-16",
}: OfferIllustrationProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `dim-grad-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1432FF" />
          <stop offset="52%" stopColor="#8F12E6" />
          <stop offset="100%" stopColor="#F200A6" />
        </linearGradient>
      </defs>

      {/* 1. INTELLIGENCE ARTIFICIELLE — Neural Core + Synapses */}
      {kind === "ia" && (
        <g>
          <circle cx="32" cy="32" r="24" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1.5" strokeDasharray="3 4" />
          <path d="M32 10V19M32 45V54M10 32H19M45 32H54" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeOpacity="0.45" />
          <path d="M16.5 16.5L22.5 22.5M41.5 41.5L47.5 47.5M47.5 16.5L41.5 22.5M22.5 41.5L16.5 47.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.3" />
          <rect x="20" y="20" width="24" height="24" rx="7" fill={`url(#${gradId})`} fillOpacity="0.14" stroke={`url(#${gradId})`} strokeWidth="2" />
          <path
            d="M32 24.5L34.2 29.8L39.5 32L34.2 34.2L32 39.5L29.8 34.2L24.5 32L29.8 29.8L32 24.5Z"
            fill={`url(#${gradId})`}
          />
          <circle cx="32" cy="10" r="2.5" fill="currentColor" />
          <circle cx="54" cy="32" r="2.5" fill={`url(#${gradId})`} />
          <circle cx="32" cy="54" r="2.5" fill="currentColor" />
          <circle cx="10" cy="32" r="2.5" fill={`url(#${gradId})`} />
        </g>
      )}

      {/* 2. FACEBOOK ADS — Precision Target + Rising Signal */}
      {kind === "ads" && (
        <g>
          <circle cx="30" cy="34" r="21" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.75" />
          <circle cx="30" cy="34" r="13.5" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.75" />
          <circle cx="30" cy="34" r="6" fill={`url(#${gradId})`} />
          <path d="M32 32L51 13" stroke={`url(#${gradId})`} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M42 13H51V22" stroke={`url(#${gradId})`} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="14" cy="18" r="2.5" fill="currentColor" fillOpacity="0.35" />
        </g>
      )}

      {/* 3. OUTILS — Modular Connected Blocks / Workflow */}
      {kind === "outils" && (
        <g>
          <rect x="10" y="10" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="36" y="10" width="18" height="18" rx="5" fill={`url(#${gradId})`} fillOpacity="0.16" stroke={`url(#${gradId})`} strokeWidth="2" />
          <rect x="10" y="36" width="18" height="18" rx="5" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.8" />
          <rect x="36" y="36" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M28 19H36M19 28V36M45 28V36" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.6" strokeDasharray="2 2" />
          <circle cx="45" cy="19" r="3.2" fill={`url(#${gradId})`} />
          <circle cx="19" cy="19" r="2.5" fill="currentColor" />
          <circle cx="45" cy="45" r="2.5" fill="currentColor" />
        </g>
      )}

      {/* 4. CONTENU — Short Video / Reels Frame + Spark */}
      {kind === "contenu" && (
        <g>
          <rect x="14" y="8" width="32" height="48" rx="8" stroke="currentColor" strokeWidth="1.8" />
          <line x1="25" y1="13" x2="35" y2="13" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="30" cy="32" r="9.5" fill={`url(#${gradId})`} fillOpacity="0.16" stroke={`url(#${gradId})`} strokeWidth="2" />
          <path d="M27.5 28L34.5 32L27.5 36V28Z" fill={`url(#${gradId})`} />
          <path d="M51 15L52.6 18.8L56.4 20.4L52.6 22L51 25.8L49.4 22L45.6 20.4L49.4 18.8L51 15Z" fill={`url(#${gradId})`} />
          <line x1="22" y1="48" x2="38" y2="48" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}

      {/* 5. LANDING PAGE DE CONVERSION — Focused Frame + Click CTA */}
      {kind === "landing" && (
        <g>
          <rect x="8" y="11" width="48" height="42" rx="8" stroke="currentColor" strokeWidth="1.8" />
          <line x1="8" y1="21" x2="56" y2="21" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" />
          <circle cx="15" cy="16" r="1.6" fill="currentColor" fillOpacity="0.45" />
          <circle cx="21" cy="16" r="1.6" fill="currentColor" fillOpacity="0.45" />
          <line x1="16" y1="30" x2="38" y2="30" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="16" y1="36" x2="30" y2="36" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
          <rect x="16" y="41" width="18" height="6" rx="3" fill={`url(#${gradId})`} />
          <path d="M42 36L52 44L47 45.2L45.5 50L42 36Z" fill={`url(#${gradId})`} />
        </g>
      )}

      {/* 6. SYSTÈME COMPLET D'ACQUISITION CLIENT — Precision Funnel */}
      {kind === "funnel" && (
        <g>
          <path
            d="M11 13H53L38 33V48L26 53V33L11 13Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="17" y1="21" x2="47" y2="21" stroke={`url(#${gradId})`} strokeWidth="2" strokeLinecap="round" />
          <line x1="23" y1="29" x2="41" y2="29" stroke={`url(#${gradId})`} strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7" />
          <circle cx="22" cy="8" r="2.2" fill={`url(#${gradId})`} />
          <circle cx="32" cy="7" r="2.6" fill="currentColor" />
          <circle cx="42" cy="8" r="2.2" fill={`url(#${gradId})`} />
          <circle cx="32" cy="57" r="3" fill={`url(#${gradId})`} />
        </g>
      )}

      {/* 7. SYSTÈME D'ACQUISITION — Ascending Growth Trajectory */}
      {kind === "growth" && (
        <g>
          <rect x="11" y="38" width="8" height="16" rx="3" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.8" />
          <rect x="24" y="29" width="8" height="25" rx="3" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.8" />
          <rect x="37" y="19" width="8" height="35" rx="3" fill={`url(#${gradId})`} fillOpacity="0.16" stroke={`url(#${gradId})`} strokeWidth="2" />
          <path d="M12 29L25 20L36 23L52 10" stroke={`url(#${gradId})`} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M44 10H52V18" stroke={`url(#${gradId})`} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {/* 8. SITES WEB PROFESSIONNELS — Desktop + Mobile Responsive */}
      {kind === "webpro" && (
        <g>
          <rect x="8" y="12" width="38" height="30" rx="6" stroke="currentColor" strokeWidth="1.8" />
          <line x1="8" y1="20" x2="46" y2="20" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" />
          <rect x="14" y="25" width="14" height="11" rx="2.5" fill={`url(#${gradId})`} fillOpacity="0.2" stroke={`url(#${gradId})`} strokeWidth="1.6" />
          <line x1="32" y1="27" x2="40" y2="27" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="32" y1="33" x2="38" y2="33" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="38" y="24" width="18" height="29" rx="4.5" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="47" cy="48" r="1.5" fill={`url(#${gradId})`} />
          <line x1="43" y1="31" x2="51" y2="31" stroke={`url(#${gradId})`} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {/* 9. SITES VITRINES — Clean Showcase Grid */}
      {kind === "vitrine" && (
        <g>
          <rect x="9" y="11" width="46" height="42" rx="8" stroke="currentColor" strokeWidth="1.8" />
          <rect x="15" y="18" width="34" height="13" rx="4" fill={`url(#${gradId})`} fillOpacity="0.18" stroke={`url(#${gradId})`} strokeWidth="1.8" />
          <rect x="15" y="36" width="15" height="11" rx="3" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.6" />
          <rect x="34" y="36" width="15" height="11" rx="3" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.6" />
          <circle cx="22" cy="24.5" r="2.2" fill={`url(#${gradId})`} />
        </g>
      )}

      {/* 10. SOLUTIONS WEB PERSONNALISÉES — Code + System Layers */}
      {kind === "custom" && (
        <g>
          <path d="M22 22L12 32L22 42" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M42 22L52 32L42 42" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36 16L28 48" stroke={`url(#${gradId})`} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="14" cy="14" r="2.5" fill={`url(#${gradId})`} />
          <circle cx="50" cy="50" r="2.5" fill={`url(#${gradId})`} />
        </g>
      )}

      {/* 11. SUR-MESURE — Precision Diamond Spark */}
      {kind === "spark" && (
        <g>
          <path
            d="M32 8L38.5 25.5L56 32L38.5 38.5L32 56L25.5 38.5L8 32L25.5 25.5L32 8Z"
            fill={`url(#${gradId})`}
            fillOpacity="0.16"
            stroke={`url(#${gradId})`}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="4.5" fill={`url(#${gradId})`} />
          <circle cx="15" cy="15" r="2" fill="currentColor" fillOpacity="0.4" />
          <circle cx="49" cy="49" r="2" fill="currentColor" fillOpacity="0.4" />
        </g>
      )}
    </svg>
  );
}

export function getServiceIllustration(slug: string, icon?: string): IllustrationKind {
  if (icon === "ia") return "ia";
  if (icon === "ads") return "ads";
  if (icon === "outils") return "outils";
  if (icon === "contenu") return "contenu";
  if (slug.includes("landing")) return "landing";
  if (slug.includes("complet")) return "funnel";
  if (slug.includes("acquisition")) return "growth";
  if (slug.includes("professionnels")) return "webpro";
  if (slug.includes("vitrines")) return "vitrine";
  if (slug.includes("personnalis") || slug.includes("sur-mesure")) return "custom";
  return "spark";
}

export default OfferIllustration;

