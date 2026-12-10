import { useEffect, useState } from "react";
import { motion } from "motion/react";

export interface StackCardItem {
  id: string | number;
  name: string;
  designation: string;
  metric: string;
  content: string;
  avatar?: string;
}

export function CardStack({
  items,
  offset = 10,
  scaleFactor = 0.055,
}: {
  items: StackCardItem[];
  offset?: number;
  scaleFactor?: number;
}) {
  const [cards, setCards] = useState<StackCardItem[]>(items);

  useEffect(() => {
    setCards(items);
  }, [items]);

  useEffect(() => {
    if (cards.length <= 1) return;
    const interval = window.setInterval(() => {
      setCards((prevCards) => {
        const copy = [...prevCards];
        const last = copy.pop();
        if (last) copy.unshift(last);
        return copy;
      });
    }, 4800);
    return () => window.clearInterval(interval);
  }, [cards.length]);

  const cycleNext = () => {
    setCards((prevCards) => {
      const copy = [...prevCards];
      const first = copy.shift();
      if (first) copy.push(first);
      return copy;
    });
  };

  return (
    <div className="relative h-80 w-full sm:h-64">
      {cards.slice(0, 4).map((card, index) => (
        <motion.div
          key={card.id}
          onClick={cycleNext}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              cycleNext();
            }
          }}
          className="absolute inset-0 flex cursor-pointer flex-col justify-between rounded-3xl border border-black/10 bg-white p-6 shadow-xl shadow-black/[0.06]"
          style={{ transformOrigin: "top center" }}
          animate={{
            top: index * -offset,
            scale: 1 - index * scaleFactor,
            zIndex: cards.length - index,
            opacity: index < 3 ? 1 - index * 0.14 : 0.45,
          }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              {card.avatar && (
                <img
                  src={card.avatar}
                  alt={card.name}
                  className="h-10 w-10 rounded-full border border-black/10 object-cover object-top"
                />
              )}
              <div>
                <p className="text-sm font-bold text-[#1d1d1f]">{card.name}</p>
                <p className="text-xs font-medium text-[#6e6e73]">{card.designation}</p>
              </div>
            </div>
            <span className="shrink-0 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-[11px] font-bold text-violet-700">
              {card.metric}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[#424245] sm:text-base">
            &ldquo;{card.content}&rdquo;
          </p>

          <div className="flex items-center justify-between border-t border-black/6 pt-3 text-[11px] font-semibold text-[#6e6e73]">
            <span>Verified Reach Forever Client Outcome</span>
            <span className="text-violet-700">Tap deck to cycle →</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
