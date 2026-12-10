"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export type FocusCardItem = {
  title: string;
  subtitle?: string;
  src: string;
};

export const Card = React.memo(
  ({
    card,
    index,
    hovered,
    setHovered,
    onSelect,
  }: {
    card: FocusCardItem;
    index: number;
    hovered: number | null;
    setHovered: React.Dispatch<React.SetStateAction<number | null>>;
    onSelect?: (card: FocusCardItem) => void;
  }) => (
    <button
      type="button"
      onClick={() => onSelect?.(card)}
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "rounded-3xl relative border border-black/10 bg-white overflow-hidden aspect-[9/19] w-full text-left cursor-pointer transition-all duration-300 ease-out shadow-sm flex flex-col",
        hovered !== null && hovered !== index && "blur-[2px] scale-[0.98]"
      )}
    >
      <div className="relative w-full flex-1 overflow-hidden bg-[#f5f5f7]">
        <img
          src={card.src}
          alt={card.title}
          className="object-cover object-top h-full w-full"
        />
      </div>
      <div className="w-full shrink-0 border-t border-black/8 bg-white px-4 py-3">
        {card.subtitle && (
          <span className="block text-[10px] font-bold uppercase tracking-wider text-violet-700 mb-0.5">
            {card.subtitle}
          </span>
        )}
        <div className="text-sm font-bold text-[#1d1d1f] line-clamp-1">
          {card.title}
        </div>
      </div>
    </button>
  )
);

Card.displayName = "Card";

export function FocusCards({
  cards,
  onSelect,
}: {
  cards: FocusCardItem[];
  onSelect?: (card: FocusCardItem) => void;
}) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto w-full">
      {cards.map((card, index) => (
        <Card
          key={card.title}
          card={card}
          index={index}
          hovered={hovered}
          setHovered={setHovered}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
