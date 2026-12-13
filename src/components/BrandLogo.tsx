"use client";

import React from "react";
import Link from "next/link";

interface BrandLogoProps {
  variant?: "full" | "compact" | "mark";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  href?: string | null;
}

/**
 * Container + image sizes calibrated to the exact untouched 1024x1024 transparent PNG
 * so the full official logo renders crisp and large with zero pixel clipping and zero edits.
 */
const BOX_MAP = {
  sm: "w-[104px] h-[44px] sm:w-[116px] sm:h-[50px]",
  md: "w-[116px] h-[50px] sm:w-[144px] sm:h-[60px]",
  lg: "w-[164px] h-[72px] sm:w-[200px] sm:h-[86px]",
  xl: "w-[200px] h-[88px] sm:w-[244px] sm:h-[106px]",
};

const IMG_MAP = {
  sm: "w-[152px] h-[152px] sm:w-[168px] sm:h-[168px]",
  md: "w-[166px] h-[166px] sm:w-[204px] sm:h-[204px]",
  lg: "w-[240px] h-[240px] sm:w-[290px] sm:h-[290px]",
  xl: "w-[290px] h-[290px] sm:w-[356px] sm:h-[356px]",
};

export function BrandLogo({
  size = "md",
  className = "",
  href = "/",
}: BrandLogoProps) {
  const inner = (
    <span
      className={`relative inline-flex items-center justify-center overflow-hidden select-none shrink-0 ${BOX_MAP[size]} ${className}`}
    >
      {/* Official DIM logo — preserved 100% untouched */}
      <img
        src="/brand/logo-dim.png"
        alt="Digital Influence Marketing"
        className={`${IMG_MAP[size]} max-w-none object-contain shrink-0 pointer-events-none`}
      />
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
