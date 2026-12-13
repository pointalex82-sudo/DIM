"use client";

import React, { useEffect, useState, useRef } from "react";

interface Pulse {
  id: number;
  x: number;
  y: number;
  variant: number;
}

/**
 * Global DIM interactive click-aura:
 * - Every click/tap emits a subtle prismatic DIM light ripple (#1432FF -> #8F12E6 -> #F200A6)
 * - Sweeps an electric hairline beam along the top edge
 * - Broadcasts `dim:click-pulse` so live Theme 2 & 4 visual stages animate in sync
 */
export function DimClickAura() {
  const [pulses, setPulses] = useState<Pulse[]>([]);
  const [beamKey, setBeamKey] = useState(0);
  const nextId = useRef(1);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;

      const id = nextId.current++;
      const variant = id % 3;
      const pulse: Pulse = {
        id,
        x: e.clientX,
        y: e.clientY,
        variant,
      };

      setPulses((prev) => [...prev.slice(-4), pulse]);
      setBeamKey(id);

      // Notify looping visual stages when clicking interactive elements or canvas
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("button, a, [data-dim-stage]")
      );
      window.dispatchEvent(
        new CustomEvent("dim:click-pulse", {
          detail: { x: e.clientX, y: e.clientY, isInteractive },
        })
      );

      window.setTimeout(() => {
        setPulses((prev) => prev.filter((p) => p.id !== id));
      }, 620);
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Top prismatic hairline sweep on each click */}
      {beamKey > 0 && (
        <div
          key={beamKey}
          className="dim-beam-sweep fixed top-0 left-0 right-0 h-[2.5px]"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, #1432FF 28%, #8F12E6 55%, #F200A6 82%, transparent 100%)",
          }}
        />
      )}

      {/* Expanding prismatic ripples at exact click coordinates */}
      {pulses.map((p) => {
        const ringColor =
          p.variant === 0
            ? "rgba(20, 50, 255, 0.55)"
            : p.variant === 1
            ? "rgba(143, 18, 230, 0.55)"
            : "rgba(242, 0, 166, 0.55)";

        return (
          <React.Fragment key={p.id}>
            <span
              className="dim-click-core fixed rounded-full"
              style={{
                left: p.x,
                top: p.y,
                width: 44,
                height: 44,
                background:
                  "radial-gradient(circle, rgba(20,50,255,0.28) 0%, rgba(143,18,230,0.18) 45%, rgba(242,0,166,0) 75%)",
              }}
            />
            <span
              className="dim-click-ring fixed rounded-full"
              style={{
                left: p.x,
                top: p.y,
                width: 58,
                height: 58,
                border: `1.5px solid ${ringColor}`,
                boxShadow: `0 0 18px -2px ${ringColor}`,
              }}
            />
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default DimClickAura;

