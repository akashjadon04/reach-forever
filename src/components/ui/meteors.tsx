import { useMemo } from "react";
import { motion } from "motion/react";

export function Meteors({ number = 16 }: { number?: number }) {
  const meteors = useMemo(
    () =>
      Array.from({ length: number }, (_, idx) => ({
        id: idx,
        left: `${Math.round((idx / number) * 100)}%`,
        delay: (idx * 0.37) % 3.2,
        duration: 2.6 + (idx % 4) * 0.55,
      })),
    [number],
  );

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {meteors.map((m) => (
        <motion.span
          key={m.id}
          initial={{ top: "-8%", x: 0, opacity: 0 }}
          animate={{ top: "110%", x: -240, opacity: [0, 0.9, 0] }}
          transition={{
            repeat: Infinity,
            duration: m.duration,
            delay: m.delay,
            ease: "linear",
          }}
          style={{ left: m.left }}
          className="absolute h-0.5 w-0.5 rotate-[215deg] rounded-full bg-violet-300 shadow-[0_0_6px_2px_rgba(167,139,250,0.45)]"
        >
          <span className="pointer-events-none absolute top-1/2 h-[1px] w-[54px] -translate-y-1/2 bg-gradient-to-r from-violet-300/80 to-transparent" />
        </motion.span>
      ))}
    </div>
  );
}
