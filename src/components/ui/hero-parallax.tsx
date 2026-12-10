"use client";
import React, { useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ChevronLeft, ChevronRight, Hand } from "lucide-react";

export interface ParallaxProduct {
  title: string;
  subtitle?: string;
  metric?: string;
  link: string;
  thumbnail: string;
  videoSrc?: string;
  useVideoFrame?: boolean;
}

export const HeroParallax = ({
  products,
  headerTitle,
  headerSubtitle,
  onSelect,
}: {
  products: ParallaxProduct[];
  headerTitle?: React.ReactNode;
  headerSubtitle?: string;
  onSelect?: (product: ParallaxProduct) => void;
}) => {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const thirdRow = products.slice(10, 15);
  const ref = useRef<HTMLDivElement>(null);

  // Start as soon as the section enters the bottom of the viewport so scroll begins at card #1, never half-passed
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "end start"],
  });

  const springConfig = { stiffness: 240, damping: 32, bounce: 0 };

  // Keep horizontal scroll glide smooth & centered from the start (never pushed off-screen initially)
  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [60, -240]),
    springConfig,
  );
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [-80, 220]),
    springConfig,
  );
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.35], [16, 0]),
    springConfig,
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0.7, 1]),
    springConfig,
  );
  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.35], [-8, 0]),
    springConfig,
  );
  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 0.35], [-36, 0]),
    springConfig,
  );
  const scale = useSpring(
    useTransform(scrollYProgress, [0, 0.32], [0.94, 1]),
    springConfig,
  );

  return (
    <div
      ref={ref}
      className="relative flex flex-col overflow-x-clip bg-[#fbfbfd] py-16 antialiased md:py-24"
    >
      <Header title={headerTitle} subtitle={headerSubtitle} />

      {/* 3D Perspective Stage (use overflow-x: clip only — never overflow: hidden — so mobile/tablet keep full 3D depth) */}
      <div
        className="relative mt-6 w-full overflow-x-clip"
        style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
      >
        <motion.div
          style={{
            rotateX,
            rotateZ,
            translateY,
            scale,
            opacity,
            transformStyle: "preserve-3d",
          }}
          className="space-y-8 md:space-y-12"
        >
          <ParallaxRow
            label="Layer 01 · Verified Instagram Authorities"
            products={firstRow}
            scrollTranslate={translateX}
            onSelect={onSelect}
          />
          <ParallaxRow
            label="Layer 02 · Client Accounts & Regional Dominance"
            products={secondRow}
            scrollTranslate={translateXReverse}
            onSelect={onSelect}
          />
          <ParallaxRow
            label="Layer 03 · Playable Original Reels & Case Proofs"
            products={thirdRow}
            scrollTranslate={translateX}
            onSelect={onSelect}
          />
        </motion.div>
      </div>
    </div>
  );
};

function ParallaxRow({
  label,
  products,
  scrollTranslate,
  onSelect,
}: {
  label: string;
  products: ParallaxProduct[];
  scrollTranslate: MotionValue<number>;
  onSelect?: (product: ParallaxProduct) => void;
}) {
  const dragX = useMotionValue(0);
  const [dragging, setDragging] = useState(false);
  const wasDraggedRef = useRef(false);

  const nudge = (delta: number) => {
    const next = Math.max(-780, Math.min(240, dragX.get() + delta));
    animate(dragX, next, { type: "spring", stiffness: 260, damping: 28 });
  };

  return (
    <div className="relative" style={{ transformStyle: "preserve-3d" }}>
      <div className="mx-auto mb-3 flex max-w-7xl items-center justify-between px-5">
        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6e6e73]">
          {label}
          <span className="hidden items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-violet-700 shadow-xs sm:inline-flex">
            <Hand className="h-3 w-3" /> Drag or Scroll
          </span>
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => nudge(260)}
            aria-label={`Slide ${label} left`}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#1d1d1f] shadow-xs transition hover:bg-violet-700 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => nudge(-260)}
            aria-label={`Slide ${label} right`}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#1d1d1f] shadow-xs transition hover:bg-violet-700 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Scroll-driven horizontal glide layer containing manually draggable card strip */}
      <motion.div style={{ x: scrollTranslate, transformStyle: "preserve-3d" }}>
        <motion.div
          drag="x"
          dragConstraints={{ left: -820, right: 240 }}
          dragElastic={0.14}
          style={{ x: dragX, transformStyle: "preserve-3d" }}
          onDragStart={() => {
            wasDraggedRef.current = true;
            setDragging(true);
          }}
          onDragEnd={() => {
            setDragging(false);
            window.setTimeout(() => {
              wasDraggedRef.current = false;
            }, 80);
          }}
          className={`flex w-max touch-pan-y select-none gap-5 px-5 sm:gap-8 md:px-12 ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {products.map((product) => (
            <ProductCard
              key={product.title}
              product={product}
              onSelect={() => {
                if (!wasDraggedRef.current) onSelect?.(product);
              }}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

export const Header = ({
  title,
  subtitle,
}: {
  title?: React.ReactNode;
  subtitle?: string;
}) => {
  return (
    <div className="relative z-20 mx-auto w-full max-w-7xl px-5 pb-4 pt-6 md:pb-8">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/95 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-violet-700 shadow-xs">
        Verified Client Proof Wall
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-[#1d1d1f] md:text-6xl">
        {title || (
          <>
            320+ Brands Scaled <br /> Across Punjab &amp; India.
          </>
        )}
      </h2>
      <p className="mt-4 max-w-2xl text-base text-[#424245] md:text-xl">
        {subtitle ||
          "Every card below is a verified creator profile or original client reel built by Reach Forever. Drag any layer horizontally or click a card to inspect in full screen."}
      </p>
    </div>
  );
};

export const ProductCard = ({
  product,
  onSelect,
}: {
  product: ParallaxProduct;
  onSelect?: () => void;
}) => {
  return (
    <motion.div
      whileHover={{ y: -12, rotateY: -4 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className="group/product relative aspect-[9/17] w-[12.25rem] shrink-0 overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.12)] sm:w-[14.25rem] md:w-[16rem]"
    >
      <button
        type="button"
        onClick={onSelect}
        className="block h-full w-full cursor-pointer text-left"
      >
        <img
          src={product.thumbnail}
          height="800"
          width="420"
          draggable={false}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover/product:scale-[1.03]"
          alt={product.title}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
        {product.metric && (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#1d1d1f] shadow backdrop-blur-md">
            {product.metric}
          </span>
        )}
        {product.videoSrc && (
          <span className="absolute right-3 top-3 rounded-full bg-violet-600 px-2.5 py-1 text-[10px] font-semibold text-white shadow">
            ▶ Play Reel
          </span>
        )}
        <div className="absolute bottom-3.5 left-4 right-4 text-white">
          <h3 className="line-clamp-2 text-sm font-bold leading-snug">{product.title}</h3>
          {product.subtitle && (
            <p className="mt-0.5 line-clamp-1 text-[11px] text-white/80">{product.subtitle}</p>
          )}
        </div>
      </button>
    </motion.div>
  );
};
