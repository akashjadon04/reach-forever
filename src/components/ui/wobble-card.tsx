"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export const WobbleCard = ({
  children,
  containerClassName,
  className,
}: {
  children: React.ReactNode;
  containerClassName?: string;
  className?: string;
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const { clientX, clientY } = event;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (clientX - (rect.left + rect.width / 2)) / 22;
    const y = (clientY - (rect.top + rect.height / 2)) / 22;
    setMousePosition({ x, y });
  };

  return (
    <motion.section
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => {
        setIsHovering(false);
        setMousePosition({ x: 0, y: 0 });
      }}
      style={{
        transform: isHovering
          ? `translate3d(${mousePosition.x}px, ${mousePosition.y}px, 0) scale3d(1.01, 1.01, 1)`
          : "translate3d(0px, 0px, 0) scale3d(1, 1, 1)",
        transition: "transform 0.14s ease-out",
      }}
      className={cn(
        "relative mx-auto w-full overflow-hidden rounded-3xl bg-[#1d1d1f]",
        containerClassName,
      )}
    >
      <div
        className="relative h-full overflow-hidden sm:rounded-3xl"
        style={{
          backgroundImage:
            "radial-gradient(88% 100% at top, rgba(255,255,255,0.16), rgba(255,255,255,0))",
          boxShadow:
            "0 10px 32px rgba(34, 42, 53, 0.12), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.05), 0 24px 80px rgba(47, 48, 55, 0.12)",
        }}
      >
        <motion.div
          style={{
            transform: isHovering
              ? `translate3d(${-mousePosition.x * 0.8}px, ${-mousePosition.y * 0.8}px, 0) scale3d(1.02, 1.02, 1)`
              : "translate3d(0px, 0px, 0) scale3d(1, 1, 1)",
            transition: "transform 0.14s ease-out",
          }}
          className={cn("relative h-full px-6 py-10 sm:px-8", className)}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px)",
              backgroundSize: "14px 14px",
              maskImage: "radial-gradient(ellipse at center, #fff 35%, transparent 80%)",
            }}
          />
          <div className="relative z-10 h-full">{children}</div>
        </motion.div>
      </div>
    </motion.section>
  );
};
