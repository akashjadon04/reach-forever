"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useTransform, useScroll, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

export const TracingBeam = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  const contentRef = useRef<HTMLDivElement>(null);
  const [svgHeight, setSvgHeight] = useState(400);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const measure = () => setSvgHeight(Math.max(200, el.offsetHeight));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const y1 = useSpring(useTransform(scrollYProgress, [0, 0.85], [40, svgHeight]), {
    stiffness: 420,
    damping: 70,
  });
  const y2 = useSpring(useTransform(scrollYProgress, [0, 1], [40, Math.max(80, svgHeight - 160)]), {
    stiffness: 420,
    damping: 70,
  });

  return (
    <motion.div ref={ref} className={cn("relative mx-auto h-full w-full max-w-5xl", className)}>
      <div className="pointer-events-none absolute top-3 -left-3 hidden md:block lg:-left-12">
        <div className="ml-[27px] flex h-4 w-4 items-center justify-center rounded-full border border-violet-300 bg-white shadow-sm">
          <div className="h-2 w-2 rounded-full bg-violet-600" />
        </div>
        <svg
          viewBox={`0 0 20 ${svgHeight}`}
          width="20"
          height={svgHeight}
          className="ml-4 block"
          aria-hidden="true"
        >
          <path
            d={`M 1 0V -36 l 18 24 V ${svgHeight * 0.8} l -18 24V ${svgHeight}`}
            fill="none"
            stroke="#9091A0"
            strokeOpacity="0.18"
          />
          <path
            d={`M 1 0V -36 l 18 24 V ${svgHeight * 0.8} l -18 24V ${svgHeight}`}
            fill="none"
            stroke="url(#rf-tracing-gradient)"
            strokeWidth="1.5"
            className="motion-reduce:hidden"
          />
          <defs>
            <motion.linearGradient
              id="rf-tracing-gradient"
              gradientUnits="userSpaceOnUse"
              x1="0"
              x2="0"
              y1={y1}
              y2={y2}
            >
              <stop stopColor="#8b5cf6" stopOpacity="0" />
              <stop stopColor="#7c3aed" />
              <stop offset="0.35" stopColor="#4f46e5" />
              <stop offset="1" stopColor="#ec4899" stopOpacity="0" />
            </motion.linearGradient>
          </defs>
        </svg>
      </div>
      <div ref={contentRef}>{children}</div>
    </motion.div>
  );
};
