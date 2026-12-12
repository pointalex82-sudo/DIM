"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Dynamic top brand-gradient sweep on every page change */}
      <motion.div
        initial={{ scaleX: 0, opacity: 1, transformOrigin: "left" }}
        animate={{ scaleX: [0, 1, 1], opacity: [1, 1, 0] }}
        transition={{ duration: 0.7, times: [0, 0.55, 1], ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 h-[3px] dim-gradient-bg z-[100] pointer-events-none"
      />

      {/* Crisp kinetic page entrance */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.52,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </>
  );
}

