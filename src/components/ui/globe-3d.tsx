"use client";

import { useEffect, useRef } from "react";
import createGlobe, { type COBEOptions } from "cobe";
import { useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

const MOVEMENT_DAMPING = 1400;

const JALANDHAR_HQ: [number, number] = [31.326, 75.5762];

const REACH_GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  devicePixelRatio: 2,
  phi: 0.55,
  theta: 0.28,
  dark: 0,
  diffuse: 1.35,
  mapSamples: 16000,
  mapBrightness: 6,
  mapBaseBrightness: 0.14,
  baseColor: [0.89, 0.9, 0.96],
  markerColor: [109 / 255, 40 / 255, 217 / 255],
  glowColor: [0.92, 0.9, 1],
  arcColor: [109 / 255, 40 / 255, 217 / 255],
  arcWidth: 0.65,
  arcHeight: 0.28,
  markers: [
    { location: JALANDHAR_HQ, size: 0.12 },
    { location: [31.634, 74.8723], size: 0.08 }, // Amritsar
    { location: [30.901, 75.8573], size: 0.08 }, // Ludhiana
    { location: [30.7333, 76.7794], size: 0.08 }, // Chandigarh / Mohali
    { location: [28.6139, 77.209], size: 0.08 }, // Delhi NCR
    { location: [12.9716, 77.5946], size: 0.07 }, // Bangalore
    { location: [25.2048, 55.2708], size: 0.07 }, // Dubai
    { location: [51.5072, -0.1276], size: 0.07 }, // London
    { location: [43.6532, -79.3832], size: 0.07 }, // Toronto
  ],
  arcs: [
    { from: JALANDHAR_HQ, to: [28.6139, 77.209] },
    { from: JALANDHAR_HQ, to: [12.9716, 77.5946] },
    { from: JALANDHAR_HQ, to: [25.2048, 55.2708] },
    { from: JALANDHAR_HQ, to: [51.5072, -0.1276] },
    { from: JALANDHAR_HQ, to: [43.6532, -79.3832] },
  ],
};

export function Globe3D({
  className,
  config = REACH_GLOBE_CONFIG,
}: {
  className?: string;
  config?: COBEOptions;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phiRef = useRef(0.9);
  const widthRef = useRef(0);
  const pointerInteracting = useRef<number | null>(null);
  const visibleRef = useRef(true);

  const r = useMotionValue(0);
  const rs = useSpring(r, {
    mass: 1,
    damping: 30,
    stiffness: 100,
  });

  const updatePointerInteraction = (value: number | null) => {
    pointerInteracting.current = value;
    if (canvasRef.current) {
      canvasRef.current.style.cursor = value !== null ? "grabbing" : "grab";
    }
  };

  const updateMovement = (clientX: number) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current;
      r.set(r.get() + delta / MOVEMENT_DAMPING);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onResize = () => {
      if (canvasRef.current) {
        widthRef.current = canvasRef.current.offsetWidth || 380;
      }
    };
    window.addEventListener("resize", onResize);
    onResize();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(canvas);

    let globe: ReturnType<typeof createGlobe> | null = null;
    let rafId = 0;

    try {
      globe = createGlobe(canvas, {
        ...config,
        width: (widthRef.current || 380) * 2,
        height: (widthRef.current || 380) * 2,
      });
      canvas.style.opacity = "1";

      const tick = () => {
        if (globe && visibleRef.current) {
          if (pointerInteracting.current === null && !prefersReduced) {
            phiRef.current += 0.004;
          }
          const w = (widthRef.current || 380) * 2;
          globe.update({
            phi: phiRef.current + rs.get(),
            width: w,
            height: w,
          });
        }
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    } catch {
      // Headless WebGL unavailable fallback keeps clean container
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      globe?.destroy();
      window.removeEventListener("resize", onResize);
    };
  }, [rs, config]);

  return (
    <div className={cn("relative mx-auto aspect-square w-full max-w-[380px]", className)}>
      <canvas
        className="size-full opacity-0 transition-opacity duration-500 contain-[layout_paint_size]"
        ref={canvasRef}
        onPointerDown={(e) => {
          pointerInteracting.current = e.clientX;
          updatePointerInteraction(e.clientX);
        }}
        onPointerUp={() => updatePointerInteraction(null)}
        onPointerOut={() => updatePointerInteraction(null)}
        onMouseMove={(e) => updateMovement(e.clientX)}
        onTouchMove={(e) => e.touches[0] && updateMovement(e.touches[0].clientX)}
      />
    </div>
  );
}
