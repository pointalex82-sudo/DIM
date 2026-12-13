"use client";

import React from "react";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "full" | "compact" | "mark";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  href?: string | null;
}

const SIZE_MAP = {
  sm: "w-8 h-8 sm:w-9 sm:h-9",
  md: "w-9 h-9 sm:w-11 sm:h-11",
  lg: "w-12 h-12 sm:w-16 sm:h-16",
  xl: "w-20 h-20 sm:w-32 sm:h-32",
};

const TEXT_MAP = {
  sm: "text-lg sm:text-xl",
  md: "text-lg sm:text-2xl",
  lg: "text-2xl sm:text-3xl",
  xl: "text-3xl sm:text-4xl",
};

export function BrandLogo({
  variant = "compact",
  size = "md",
  className = "",
  href = "/",
}: BrandLogoProps) {
  const inner = (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      {/* Official DIM logo — preserved 100% untouched */}
      <img
        src="/brand/logo-dim.jpg"
        alt="DIM — Digital Influence Marketing"
        className={`${SIZE_MAP[size]} aspect-square object-contain rounded-lg sm:rounded-xl shrink-0 shadow-sm`}
      />
      {variant !== "mark" && (
        <span
          className={`font-display font-extrabold tracking-[-0.05em] text-[#09090B] leading-none ${TEXT_MAP[size]}`}
        >
          DIM<span className="dim-gradient-text">.</span>
        </span>
      )}
    </span>
  );

  if (href === null) return inner;

  return (
    <Link href={href} className="inline-flex items-center focus:outline-none">
      {inner}
    </Link>
  );
}

export default BrandLogo;
