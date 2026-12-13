"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";

export function HeroScene({ className = "w-full h-auto" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const grad = `hero-g-${uid}`;
  const softGrad = `hero-sg-${uid}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full"
    >
      <svg
        viewBox="0 0 480 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={grad} x1="40" y1="40" x2="440" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1432FF" />
            <stop offset="52%" stopColor="#8F12E6" />
            <stop offset="100%" stopColor="#F200A6" />
          </linearGradient>
          <linearGradient id={softGrad} x1="0" y1="0" x2="480" y2="400" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1432FF" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#F200A6" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        {/* Subtle Architectural Grid Backdrop */}
        <rect x="20" y="20" width="440" height="360" rx="32" fill="#F8F8FA" stroke="#E4E4E7" strokeWidth="1.5" />
        <g stroke="#E4E4E7" strokeWidth="1" strokeDasharray="4 6">
          <line x1="20" y1="140" x2="460" y2="140" />
          <line x1="20" y1="260" x2="460" y2="260" />
          <line x1="166" y1="20" x2="166" y2="380" />
          <line x1="313" y1="20" x2="313" y2="380" />
        </g>

        {/* Ambient Soft Brand Glow */}
        <circle cx="340" cy="120" r="95" fill={`url(#${softGrad})`} />

        {/* Main Floating Web Interface Card */}
        <g>
          <rect x="56" y="72" width="248" height="176" rx="20" fill="#FFFFFF" stroke="#09090B" strokeWidth="2" />
          <line x1="56" y1="106" x2="304" y2="106" stroke="#E4E4E7" strokeWidth="1.5" />
          <circle cx="78" cy="89" r="4" fill="#09090B" />
          <circle cx="92" cy="89" r="4" fill="#E4E4E7" />
          <circle cx="106" cy="89" r="4" fill="#E4E4E7" />

          {/* Wireframe content inside main window */}
          <rect x="78" y="126" width="110" height="12" rx="6" fill="#09090B" />
          <rect x="78" y="148" width="160" height="8" rx="4" fill="#E4E4E7" />
          <rect x="78" y="164" width="128" height="8" rx="4" fill="#E4E4E7" />
          <rect x="78" y="190" width="84" height="32" rx="16" fill={`url(#${grad})`} />
          <path d="M114 206H126M122 202L126 206L122 210" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          {/* Mini preview widget on right of browser */}
          <rect x="210" y="126" width="72" height="96" rx="14" fill="#F4F4F6" stroke="#E4E4E7" strokeWidth="1.5" />
          <circle cx="246" cy="162" r="18" stroke={`url(#${grad})`} strokeWidth="2.5" />
          <circle cx="246" cy="162" r="7" fill={`url(#${grad})`} />
          <rect x="226" y="194" width="40" height="6" rx="3" fill="#09090B" />
        </g>

        {/* Floating Obsidian Growth / Acquisition Card (Bottom Right) */}
        <g>
          <rect x="224" y="210" width="204" height="132" rx="22" fill="#09090B" />
          <text x="248" y="242" fill="#FFFFFF" fillOpacity="0.6" fontSize="11" fontWeight="700" fontFamily="Montserrat, sans-serif" letterSpacing="2">
            ACQUISITION
          </text>
          {/* Ascending bar + curve */}
          <rect x="248" y="294" width="18" height="24" rx="5" fill="#FFFFFF" fillOpacity="0.2" />
          <rect x="276" y="280" width="18" height="38" rx="5" fill="#FFFFFF" fillOpacity="0.35" />
          <rect x="304" y="266" width="18" height="52" rx="5" fill="#FFFFFF" fillOpacity="0.55" />
          <rect x="332" y="250" width="18" height="68" rx="5" fill={`url(#${grad})`} />
          <path d="M255 282L286 266L314 270L348 238L392 228" stroke={`url(#${grad})`} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="392" cy="228" r="6" fill="#FFFFFF" />
          <circle cx="392" cy="228" r="3" fill={`url(#${grad})`} />
        </g>

        {/* Floating AI Spark Badge (Top Right) */}
        <g>
          <rect x="334" y="54" width="94" height="94" rx="24" fill="#FFFFFF" stroke="#09090B" strokeWidth="2" />
          <circle cx="381" cy="101" r="28" stroke={`url(#${grad})`} strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="3 4" />
          <path
            d="M381 79L386 96L403 101L386 106L381 123L376 106L359 101L376 96L381 79Z"
            fill={`url(#${grad})`}
          />
        </g>

        {/* Floating Mobile Pill Card (Bottom Left) */}
        <g>
          <rect x="56" y="274" width="144" height="68" rx="20" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.5" />
          <circle cx="90" cy="308" r="16" fill={`url(#${grad})`} fillOpacity="0.14" />
          <path d="M84 308L88.5 312.5L96.5 303.5" stroke={`url(#${grad})`} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="116" y="298" width="60" height="8" rx="4" fill="#09090B" />
          <rect x="116" y="313" width="42" height="6" rx="3" fill="#A1A1AA" />
        </g>
      </svg>
    </motion.div>
  );
}

export function AboutScene({ className = "w-full h-auto" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const grad = `about-g-${uid}`;

  return (
    <svg
      viewBox="0 0 360 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={grad} x1="40" y1="20" x2="320" y2="260" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1432FF" />
          <stop offset="52%" stopColor="#8F12E6" />
          <stop offset="100%" stopColor="#F200A6" />
        </linearGradient>
      </defs>

      <rect x="12" y="12" width="336" height="256" rx="28" fill="#F8F8FA" stroke="#E4E4E7" strokeWidth="1.5" />
      <circle cx="180" cy="140" r="88" stroke="#09090B" strokeOpacity="0.12" strokeWidth="1.5" strokeDasharray="5 6" />
      <circle cx="180" cy="140" r="60" stroke="#09090B" strokeOpacity="0.3" strokeWidth="2" />
      <circle cx="180" cy="140" r="32" fill={`url(#${grad})`} fillOpacity="0.14" stroke={`url(#${grad})`} strokeWidth="2.5" />
      <circle cx="180" cy="140" r="10" fill={`url(#${grad})`} />

      {/* Compass / Rudder Precision Spokes */}
      <path d="M180 34V64M180 216V246M74 140H104M256 140H286" stroke="#09090B" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M105 65L126 86M234 194L255 215M255 65L234 86M126 194L105 215" stroke={`url(#${grad})`} strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7" />
      <circle cx="180" cy="34" r="5" fill="#09090B" />
      <circle cx="286" cy="140" r="5" fill={`url(#${grad})`} />
      <circle cx="180" cy="246" r="5" fill="#09090B" />
      <circle cx="74" cy="140" r="5" fill={`url(#${grad})`} />
    </svg>
  );
}

export default HeroScene;

