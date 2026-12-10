import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

type Tab = {
  title: string;
  value: string;
  content?: string | React.ReactNode | any;
};

export const Tabs = ({
  tabs: propTabs,
  containerClassName,
  activeTabClassName,
  tabClassName,
  contentClassName,
}: {
  tabs: Tab[];
  containerClassName?: string;
  activeTabClassName?: string;
  tabClassName?: string;
  contentClassName?: string;
}) => {
  const [active, setActive] = useState<Tab>(propTabs[0]);

  return (
    <div className="w-full">
      <div
        className={cn(
          "relative flex w-full max-w-full flex-wrap items-center gap-2 overflow-visible",
          containerClassName,
        )}
      >
        {propTabs.map((tab) => {
          const isActive = active.value === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActive(tab)}
              className={cn(
                "relative cursor-pointer rounded-full border border-black/8 bg-white px-4 py-2 text-xs font-semibold transition sm:text-sm",
                tabClassName,
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="rf-active-system-tab"
                  transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  className={cn(
                    "absolute inset-0 rounded-full bg-violet-700",
                    activeTabClassName,
                  )}
                />
              )}
              <span
                className={cn(
                  "relative z-10 block transition-colors",
                  isActive ? "text-white" : "text-[#1d1d1f]",
                )}
              >
                {tab.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Normal-flow card stack container — prevents collapsing height or overlapping sections below */}
      <div className={cn("relative mt-8 w-full", contentClassName)}>
        <div
          aria-hidden="true"
          className="pointer-events-none mx-4 -mb-2 h-3 rounded-t-3xl border border-b-0 border-black/6 bg-white/70"
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={active.value}
            initial={{ opacity: 0, y: 12, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.99 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="relative z-10 w-full"
          >
            {active.content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
