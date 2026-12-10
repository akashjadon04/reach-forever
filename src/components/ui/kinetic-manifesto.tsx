import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function KineticManifesto({
  text,
  accentWords = [],
  className = "",
}: {
  text: string;
  accentWords?: string[];
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const words = text.split(" ");
  const accentSet = new Set(accentWords.map((w) => w.toLowerCase().replace(/[^a-z0-9%]/g, "")));

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el.querySelectorAll(".rf-manifesto-word"),
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.04,
          duration: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            end: "bottom 58%",
            scrub: 0.4,
          },
        },
      );
    });
    return () => mm.revert();
  }, [text]);

  return (
    <div ref={containerRef} className={className}>
      <p className="flex flex-wrap gap-x-2 gap-y-1.5 text-2xl font-bold leading-snug tracking-tight sm:text-4xl">
        {words.map((word, idx) => {
          const normalized = word.toLowerCase().replace(/[^a-z0-9%]/g, "");
          const isAccent = accentSet.has(normalized);
          return (
            <span
              key={`${word}-${idx}`}
              className={`rf-manifesto-word inline-block transition-colors ${
                isAccent
                  ? "bg-gradient-to-r from-violet-700 to-indigo-600 bg-clip-text font-display-serif italic font-normal text-transparent"
                  : "text-[#1d1d1f]"
              }`}
            >
              {word}
            </span>
          );
        })}
      </p>
    </div>
  );
}
