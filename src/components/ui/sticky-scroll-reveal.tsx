import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

const CARD_GRADIENTS = [
  "linear-gradient(135deg, #6d28d9 0%, #4f46e5 100%)",
  "linear-gradient(135deg, #4f46e5 0%, #0284c7 100%)",
  "linear-gradient(135deg, #7c3aed 0%, #db2777 100%)",
  "linear-gradient(135deg, #059669 0%, #0284c7 100%)",
];

function CharterRow({
  item,
  index,
  isActive,
  onClickSelect,
  onScrollEnter,
}: {
  item: { title: string; description: string };
  index: number;
  isActive: boolean;
  onClickSelect: () => void;
  onScrollEnter: () => void;
}) {
  const rowRef = useRef<HTMLButtonElement>(null);
  const inView = useInView(rowRef, { margin: "-35% 0px -35% 0px" });

  useEffect(() => {
    if (inView) onScrollEnter();
  }, [inView]);

  return (
    <button
      ref={rowRef}
      type="button"
      onClick={onClickSelect}
      className={cn(
        "w-full cursor-pointer rounded-2xl border p-5 text-left transition-all duration-300 sm:p-6",
        isActive
          ? "border-violet-300 bg-violet-50/70 shadow-sm"
          : "border-black/6 bg-[#fbfbfd] opacity-75 hover:opacity-100",
      )}
    >
      <h3
        className={cn(
          "text-lg font-bold transition-colors sm:text-xl",
          isActive ? "text-violet-900" : "text-[#1d1d1f]",
        )}
      >
        {item.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[#424245]">
        {item.description}
      </p>
      <span className="sr-only">Chapter {index + 1}</span>
    </button>
  );
}

export const StickyScroll = ({
  content,
  contentClassName,
}: {
  content: {
    title: string;
    description: string;
    content?: React.ReactNode;
  }[];
  contentClassName?: string;
}) => {
  const [activeCard, setActiveCard] = useState(0);
  const manualLockUntilRef = useRef(0);

  const handleManualSelect = (idx: number) => {
    manualLockUntilRef.current = Date.now() + 1200;
    setActiveCard(idx);
  };

  const handleScrollEnter = (idx: number) => {
    if (Date.now() < manualLockUntilRef.current) return;
    setActiveCard(idx);
  };

  return (
    <div className="relative grid grid-cols-1 items-start gap-6 rounded-3xl border border-black/8 bg-white p-5 shadow-sm sm:p-8 md:grid-cols-12">
      {/* Always-visible Sticky / Top Visual Stage across Mobile, Split-Screen, Tablet, and Desktop */}
      <div
        className={cn(
          "md:sticky md:top-28 md:order-2 md:col-span-5",
          contentClassName,
        )}
      >
        <div
          style={{
            background: CARD_GRADIENTS[activeCard % CARD_GRADIENTS.length],
          }}
          className="relative h-64 w-full overflow-hidden rounded-2xl border border-white/20 shadow-xl transition-all duration-500 sm:h-72 md:h-80"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCard}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16 }}
              className="h-full w-full"
            >
              {content[activeCard]?.content ?? null}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-3 flex justify-center gap-1.5 md:justify-start">
          {content.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              onClick={() => handleManualSelect(idx)}
              aria-label={`Select charter chapter ${idx + 1}`}
              className={cn(
                "h-2 cursor-pointer rounded-full transition-all",
                activeCard === idx
                  ? "w-7 bg-violet-700"
                  : "w-2 bg-black/15 hover:bg-black/30",
              )}
            />
          ))}
        </div>
      </div>

      {/* Natural Page-Scroll / Click Chapters (never traps wheel scroll!) */}
      <div className="space-y-4 md:order-1 md:col-span-7">
        {content.map((item, index) => (
          <CharterRow
            key={item.title}
            item={item}
            index={index}
            isActive={activeCard === index}
            onClickSelect={() => handleManualSelect(index)}
            onScrollEnter={() => handleScrollEnter(index)}
          />
        ))}
      </div>
    </div>
  );
};
