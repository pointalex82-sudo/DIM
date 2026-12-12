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
  sm: "w-9 h-9",
  md: "w-11 h-11",
  lg: "w-16 h-16",
  xl: "w-28 h-28 sm:w-36 sm:h-36",
};

const TEXT_MAP = {
  sm: "text-xl",
  md: "text-2xl",
  lg: "text-3xl",
  xl: "text-4xl",
};

export function BrandLogo({
  variant = "compact",
  size = "md",
  className = "",
  href = "/",
}: BrandLogoProps) {
  const inner = (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Official DIM logo — preserved 100% untouched */}
      <img
        src="/brand/logo-dim.jpg"
        alt="DIM — Digital Influence Marketing"
        className={`${SIZE_MAP[size]} aspect-square object-contain rounded-xl shrink-0 shadow-sm`}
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

