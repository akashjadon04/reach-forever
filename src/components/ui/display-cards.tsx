import React from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DisplayCardItem {
  id?: string;
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  date?: string;
  titleClassName?: string;
  className?: string;
  onClick?: () => void;
}

function DisplayCard({
  className,
  icon = <Sparkles className="size-4 text-violet-600" />,
  title = "Featured",
  description = "Discover amazing content",
  date = "Live Engine",
  titleClassName = "text-violet-700",
  onClick,
}: DisplayCardItem) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "relative flex h-40 w-[16.5rem] -skew-y-[6deg] cursor-pointer select-none flex-col justify-between rounded-2xl border border-black/10 bg-white/95 px-4 py-4 text-left shadow-lg backdrop-blur-md transition-all duration-500 sm:w-[22rem] sm:px-5 hover:border-violet-400 hover:bg-white hover:shadow-2xl [&>*]:flex [&>*]:items-center [&>*]:gap-2.5",
        className,
      )}
    >
      <div>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-violet-200 bg-violet-50">
          {icon}
        </span>
        <p className={cn("text-base font-bold tracking-tight", titleClassName)}>{title}</p>
      </div>
      <p className="line-clamp-2 text-sm font-medium leading-snug text-[#1d1d1f]">
        {description}
      </p>
      <p className="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73]">
        {date}
      </p>
    </button>
  );
}

export function DisplayCards({ cards }: { cards: DisplayCardItem[] }) {
  return (
    <div className="grid [grid-template-areas:'stack'] place-items-center py-6 opacity-100 animate-in fade-in-0 duration-700">
      {cards.map((cardProps, index) => (
        <DisplayCard key={cardProps.id ?? index} {...cardProps} />
      ))}
    </div>
  );
}
