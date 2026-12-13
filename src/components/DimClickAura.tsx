"use client";

import React, { useEffect, useState, useRef } from "react";

interface Pulse {
  id: number;
  x: number;
  y: number;
  variant: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface FloatingOrb {
  baseX: number;
  baseY: number;
  radius: number;
  speedX: number;
  speedY: number;
  phase: number;
  hue: "blue" | "violet" | "magenta";
}

const COLORS = ["#1432FF", "#8F12E6", "#F200A6"];

/**
 * Global Theme 4 Circulating Light Engine + Click-Reactive Prismatic Aura:
 * 1. Flowing silky liquid-glass ribbons & luminous crystal orbs continuously circulate across the interface
 * 2. Reacts organically to cursor movement & surges with electric energy + floating crystal sparks on EVERY click
 * 3. Keeps text 100% crisp and legible via subtle, airy optical blending
 */
export function DimClickAura() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [pulses, setPulses] = useState<Pulse[]>([]);
  const [beamKey, setBeamKey] = useState(0);
  const nextId = useRef(1);

  const stateRef = useRef({
    mouseX: -1000,
    mouseY: -1000,
    energy: 0,
    sparks: [] as Spark[],
    orbs: [
      { baseX: 0.14, baseY: 0.22, radius: 170, speedX: 0.23, speedY: 0.17, phase: 0.4, hue: "blue" },
      { baseX: 0.86, baseY: 0.34, radius: 195, speedX: 0.19, speedY: 0.25, phase: 2.1, hue: "magenta" },
      { baseX: 0.52, baseY: 0.78, radius: 185, speedX: 0.21, speedY: 0.18, phase: 4.3, hue: "violet" },
    ] as FloatingOrb[],
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const onPointerMove = (e: PointerEvent) => {
      stateRef.current.mouseX = e.clientX;
      stateRef.current.mouseY = e.clientY;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;

      const id = nextId.current++;
      const variant = id % 3;
      setPulses((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY, variant }]);
      setBeamKey(id);

      // Surge Theme 4 circulating ribbons & emit crystal light sparks
      stateRef.current.energy = Math.min(1.6, stateRef.current.energy + 1.0);
      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.4;
        const speed = 1.6 + Math.random() * 3.4;
        stateRef.current.sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 34 + Math.random() * 24,
          size: 2 + Math.random() * 3.2,
          color: COLORS[i % 3],
        });
      }

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest("button, a, [data-dim-stage]"));
      window.dispatchEvent(
        new CustomEvent("dim:click-pulse", {
          detail: { x: e.clientX, y: e.clientY, isInteractive },
        })
      );

      window.setTimeout(() => {
        setPulses((prev) => prev.filter((p) => p.id !== id));
      }, 640);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    let rafId = 0;
    let t = 0;

    const draw = () => {
      const st = stateRef.current;
      st.energy *= 0.945;
      const speedMult = 1 + st.energy * 2.4;
      t += 0.0085 * speedMult;

      ctx.clearRect(0, 0, width, height);

      // 1. Soft circulating Theme 4 prismatic crystal orbs drifting across screen edges
      for (const orb of st.orbs) {
        const ox =
          width * orb.baseX +
          Math.sin(t * orb.speedX * 4 + orb.phase) * (width * 0.16);
        const oy =
          height * orb.baseY +
          Math.cos(t * orb.speedY * 4 + orb.phase) * (height * 0.14);

        const r = orb.radius * (1 + st.energy * 0.2);
        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, r);

        const alpha = 0.075 + st.energy * 0.055;
        if (orb.hue === "blue") {
          grad.addColorStop(0, `rgba(20, 50, 255, ${alpha})`);
          grad.addColorStop(0.55, `rgba(143, 18, 230, ${alpha * 0.45})`);
          grad.addColorStop(1, "rgba(20, 50, 255, 0)");
        } else if (orb.hue === "magenta") {
          grad.addColorStop(0, `rgba(242, 0, 166, ${alpha})`);
          grad.addColorStop(0.55, `rgba(143, 18, 230, ${alpha * 0.45})`);
          grad.addColorStop(1, "rgba(242, 0, 166, 0)");
        } else {
          grad.addColorStop(0, `rgba(143, 18, 230, ${alpha})`);
          grad.addColorStop(0.55, `rgba(20, 50, 255, ${alpha * 0.45})`);
          grad.addColorStop(1, "rgba(143, 18, 230, 0)");
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ox, oy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Flowing silky Theme 4 liquid-glass light ribbons circulating across the viewport
      const ribbonCount = 3;
      for (let k = 0; k < ribbonCount; k++) {
        ctx.beginPath();
        const baseY = height * (0.24 + k * 0.28);
        const amp = (36 + k * 16) * (1 + st.energy * 0.45);
        const freq = 0.0022 + k * 0.0005;

        for (let x = -40; x <= width + 40; x += 28) {
          const wave =
            Math.sin(x * freq + t * (1.2 + k * 0.25) + k * 1.9) * amp +
            Math.cos(x * freq * 0.55 - t * 0.9 + k) * (amp * 0.45);

          // Gentle magnetic attraction toward cursor
          let pull = 0;
          if (st.mouseX > 0) {
            const dx = x - st.mouseX;
            const dy = baseY + wave - st.mouseY;
            const dist = Math.hypot(dx, dy);
            if (dist < 260) {
              pull = ((260 - dist) / 260) * (st.mouseY - (baseY + wave)) * 0.16;
            }
          }

          const y = baseY + wave + pull;
          if (x === -40) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const lineGrad = ctx.createLinearGradient(0, 0, width, 0);
        const lineAlpha = 0.14 + st.energy * 0.22;
        lineGrad.addColorStop(0, "rgba(20, 50, 255, 0)");
        lineGrad.addColorStop(0.25, `rgba(20, 50, 255, ${lineAlpha})`);
        lineGrad.addColorStop(0.55, `rgba(143, 18, 230, ${lineAlpha * 1.15})`);
        lineGrad.addColorStop(0.82, `rgba(242, 0, 166, ${lineAlpha})`);
        lineGrad.addColorStop(1, "rgba(242, 0, 166, 0)");

        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 1.4 + st.energy * 1.8;
        ctx.stroke();
      }

      // 3. Click-spawned crystal light sparks drifting smoothly across the interface
      for (let i = st.sparks.length - 1; i >= 0; i--) {
        const sp = st.sparks[i];
        sp.life++;
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.96;
        sp.vy *= 0.96;

        const progress = sp.life / sp.maxLife;
        if (progress >= 1) {
          st.sparks.splice(i, 1);
          continue;
        }

        const alpha = Math.sin(progress * Math.PI) * 0.85;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = sp.color;
        ctx.shadowColor = sp.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * (1 - progress * 0.45), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    if (!prefersReduced) {
      rafId = window.requestAnimationFrame(draw);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <>
      {/* Background circulating Theme 4 liquid-light layer behind page content */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      />

      {/* Foreground click prismatic ripples + top sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      >
        {beamKey > 0 && (
          <div
            key={beamKey}
            className="dim-beam-sweep fixed top-0 left-0 right-0 h-[3px]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, #1432FF 25%, #8F12E6 52%, #F200A6 80%, transparent 100%)",
            }}
          />
        )}

        {pulses.map((p) => {
          const ringColor =
            p.variant === 0
              ? "rgba(20, 50, 255, 0.6)"
              : p.variant === 1
              ? "rgba(143, 18, 230, 0.6)"
              : "rgba(242, 0, 166, 0.6)";

          return (
            <React.Fragment key={p.id}>
              <span
                className="dim-click-core fixed rounded-full"
                style={{
                  left: p.x,
                  top: p.y,
                  width: 52,
                  height: 52,
                  background:
                    "radial-gradient(circle, rgba(20,50,255,0.32) 0%, rgba(143,18,230,0.2) 45%, rgba(242,0,166,0) 75%)",
                }}
              />
              <span
                className="dim-click-ring fixed rounded-full"
                style={{
                  left: p.x,
                  top: p.y,
                  width: 66,
                  height: 66,
                  border: `1.5px solid ${ringColor}`,
                  boxShadow: `0 0 22px -2px ${ringColor}`,
                }}
              />
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
}

export default DimClickAura;
