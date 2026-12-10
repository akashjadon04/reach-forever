import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export interface AnimatedListProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  visibleCount?: number;
}

export function AnimatedList({
  children,
  className = "",
  delay = 2200,
  visibleCount = 4,
}: AnimatedListProps) {
  const items = React.Children.toArray(children);
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const timer = window.setInterval(() => {
      setCursor((prev) => (prev + 1) % items.length);
    }, delay);
    return () => window.clearInterval(timer);
  }, [items.length, delay]);

  const windowItems: Array<{ key: number; node: React.ReactNode }> = [];
  for (let i = 0; i < Math.min(visibleCount, items.length); i++) {
    const idx = (cursor - i + items.length * 10) % items.length;
    windowItems.push({ key: cursor - i, node: items[idx] });
  }

  return (
    <div className={`flex flex-col gap-3 overflow-hidden ${className}`}>
      <AnimatePresence initial={false} mode="popLayout">
        {windowItems.map(({ key, node }) => (
          <motion.div
            key={key}
            layout
            initial={{ opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="w-full"
          >
            {node}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
