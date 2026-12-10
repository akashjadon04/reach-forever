import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export function Ripple({
  mainCircleSize = 150,
  mainCircleOpacity = 0.24,
  numCircles = 6,
  className = "",
}: {
  mainCircleSize?: number;
  mainCircleOpacity?: number;
  numCircles?: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,white,transparent)]",
        className,
      )}
    >
      {Array.from({ length: numCircles }, (_, i) => {
        const size = mainCircleSize + i * 62;
        const opacity = Math.max(0.04, mainCircleOpacity - i * 0.032);
        return (
          <motion.div
            key={i}
            animate={{ scale: [1, 1.07, 1] }}
            transition={{
              repeat: Infinity,
              duration: 3.4,
              delay: i * 0.22,
              ease: "easeInOut",
            }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-500/35 bg-violet-500/10 shadow-xl"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              opacity,
            }}
          />
        );
      })}
    </div>
  );
}
