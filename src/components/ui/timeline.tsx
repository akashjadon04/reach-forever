"use client";
import { useScroll, useTransform, motion } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

interface TimelineEntry {
  title: string;
  subtitle?: string;
  badge?: string;
  content: React.ReactNode;
}

export const Timeline = ({
  data,
  heading = "From Zero Visibility to Category Leader in 14 Days.",
  subheading = "Every retainer follows a transparent, measurable execution sequence engineered by our Jalandhar performance studio.",
}: {
  data: TimelineEntry[];
  heading?: string;
  subheading?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setHeight(el.getBoundingClientRect().height);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [data]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 20%", "end 70%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.08], [0, 1]);

  return (
    <div className="w-full bg-white font-sans md:px-10" ref={containerRef}>
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-20 md:px-8 lg:px-10">
        <span className="mb-4 inline-block rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-violet-700">
          14-Day Execution Blueprint
        </span>
        <h2 className="mb-4 max-w-4xl text-3xl font-bold tracking-tight text-[#1d1d1f] md:text-5xl">
          {heading}
        </h2>
        <p className="max-w-2xl text-base text-[#424245] md:text-lg">{subheading}</p>
      </div>

      <div ref={ref} className="relative mx-auto max-w-7xl pb-24">
        {data.map((item, index) => (
          <div key={index} className="flex justify-start pt-10 md:gap-8 md:pt-20">
            <div className="sticky top-28 z-30 flex max-w-xs flex-col items-center self-start md:w-full md:flex-row lg:max-w-sm">
              <div className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full border border-violet-200 bg-white shadow-sm">
                <span className="text-[11px] font-extrabold text-violet-700">0{index + 1}</span>
              </div>
              <div className="hidden md:block md:pl-18">
                {item.badge && (
                  <span className="mb-1 inline-block rounded-full bg-violet-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-violet-700">
                    {item.badge}
                  </span>
                )}
                <h3 className="text-2xl font-bold tracking-tight text-[#1d1d1f] lg:text-3xl">
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p className="mt-1 text-xs font-medium text-[#6e6e73]">{item.subtitle}</p>
                )}
              </div>
            </div>

            <div className="relative w-full pl-16 pr-4 md:pl-4">
              <div className="mb-4 block md:hidden">
                {item.badge && (
                  <span className="mb-1 inline-block rounded-full bg-violet-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-violet-700">
                    {item.badge}
                  </span>
                )}
                <h3 className="text-left text-2xl font-bold text-[#1d1d1f]">{item.title}</h3>
                {item.subtitle && (
                  <p className="mt-0.5 text-xs font-medium text-[#6e6e73]">{item.subtitle}</p>
                )}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                {item.content}
              </motion.div>
            </div>
          </div>
        ))}
        <div
          style={{ height: height + "px" }}
          className="absolute left-8 top-0 w-[2px] overflow-hidden bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-200 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-t from-violet-600 via-indigo-500 to-transparent from-[0%] via-[15%]"
          />
        </div>
      </div>
    </div>
  );
};
