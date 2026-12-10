"use client";
import { useMotionTemplate, useMotionValue, motion } from "motion/react";
import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export const EvervaultCard = ({
  text,
  subtitle,
  className,
}: {
  text?: string;
  subtitle?: string;
  className?: string;
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [randomString, setRandomString] = useState("");

  useEffect(() => {
    setRandomString(generateRandomString(1400));
  }, []);

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
    setRandomString(generateRandomString(1400));
  }

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center rounded-3xl border border-black/10 bg-white p-1.5 shadow-sm",
        className,
      )}
    >
      <div
        onMouseMove={onMouseMove}
        className="group/card relative flex h-full min-h-[260px] w-full items-center justify-center overflow-hidden rounded-[20px] bg-[#0f0f15]"
      >
        <CardPattern mouseX={mouseX} mouseY={mouseY} randomString={randomString} />
        <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
          <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-white/20 bg-black/60 font-bold text-white shadow-2xl backdrop-blur-md">
            <span className="text-2xl tracking-tight text-white">{text}</span>
          </div>
          {subtitle && (
            <p className="mt-4 max-w-xs text-xs font-medium text-neutral-300">{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
};

function CardPattern({
  mouseX,
  mouseY,
  randomString,
}: {
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
  randomString: string;
}) {
  const maskImage = useMotionTemplate`radial-gradient(240px at ${mouseX}px ${mouseY}px, white, transparent)`;
  const style = { maskImage, WebkitMaskImage: maskImage };

  return (
    <div className="pointer-events-none">
      <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(rgba(139,92,246,0.22)_1px,transparent_1px)] [background-size:16px_16px] opacity-60" />
      <motion.div
        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-fuchsia-600 opacity-0 backdrop-blur-xl transition duration-500 group-hover/card:opacity-80"
        style={style}
      />
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 mix-blend-overlay transition duration-500 group-hover/card:opacity-100"
        style={style}
      >
        <p className="absolute inset-x-0 h-full break-words whitespace-pre-wrap font-mono text-[11px] font-bold text-white">
          {randomString}
        </p>
      </motion.div>
    </div>
  );
}

const characters = "REACHFOREVER0123456789%XROI";
export const generateRandomString = (length: number) => {
  let result = "";
  for (let i = 0; i < length; i++) {
    result += characters.charAt((i * 17 + Math.floor(Math.random() * 19)) % characters.length);
  }
  return result;
};
