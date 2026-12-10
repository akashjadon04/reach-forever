import React from "react";
import { cn } from "@/lib/utils";

export interface HoverFeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  badge?: string;
}

export function FeatureHoverGrid({
  items,
  colsClassName = "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
}: {
  items: HoverFeatureItem[];
  colsClassName?: string;
}) {
  return (
    <div
      className={cn(
        "relative z-10 grid overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm",
        colsClassName,
      )}
    >
      {items.map((feature, index) => (
        <div
          key={feature.title}
          className={cn(
            "group/feature relative flex flex-col border-b border-black/8 p-7 transition-colors md:border-r lg:border-b-0",
            index === items.length - 1 && "md:border-r-0",
          )}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-violet-100/70 via-indigo-50/30 to-transparent opacity-0 transition duration-300 group-hover/feature:opacity-100"
          />
          <div className="relative z-10 mb-4 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-violet-200 bg-violet-50 text-violet-700 transition group-hover/feature:bg-violet-700 group-hover/feature:text-white">
              {feature.icon}
            </div>
            {feature.badge && (
              <span className="rounded-full border border-black/10 bg-[#f5f5f7] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#6e6e73]">
                {feature.badge}
              </span>
            )}
          </div>
          <div className="relative z-10 mb-2 pl-3 text-base font-bold text-[#1d1d1f]">
            <span className="absolute inset-y-0 left-0 w-1 rounded-r-full bg-black/15 transition-all duration-200 group-hover/feature:scale-y-125 group-hover/feature:bg-violet-700" />
            <span className="inline-block transition duration-200 group-hover/feature:translate-x-1">
              {feature.title}
            </span>
          </div>
          <p className="relative z-10 pl-3 text-sm leading-relaxed text-[#424245]">
            {feature.description}
          </p>
        </div>
      ))}
    </div>
  );
}
