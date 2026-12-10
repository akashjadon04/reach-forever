"use client";
import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";
import {
  IconBrightnessDown,
  IconBrightnessUp,
  IconCaretRightFilled,
  IconCaretUpFilled,
  IconChevronUp,
  IconMicrophone,
  IconMoon,
  IconPlayerSkipForward,
  IconPlayerTrackNext,
  IconPlayerTrackPrev,
  IconTable,
  IconVolume,
  IconVolume2,
  IconVolume3,
  IconSearch,
  IconWorld,
  IconCommand,
  IconCaretLeftFilled,
  IconCaretDownFilled,
} from "@tabler/icons-react";

export const MacbookScroll = ({
  src,
  screenContent,
  showGradient,
  title,
  badge,
}: {
  src?: string;
  screenContent?: React.ReactNode;
  showGradient?: boolean;
  title?: string | React.ReactNode;
  badge?: React.ReactNode;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.45,
  });

  // Closed brushed aluminum cover (-114deg) -> hinges upright (0deg) -> settles in studio posture
  const lidRotateX = useTransform(smoothProgress, [0, 0.5, 0.9, 1], [-114, -4, 0, 0]);
  const lidZ = useTransform(smoothProgress, [0, 0.45], [8, 0]);
  const baseRotateX = useTransform(smoothProgress, [0, 0.55, 1], [54, 48, 44]);
  const laptopScale = useTransform(smoothProgress, [0, 0.5, 0.95], [0.92, 0.98, 1.03]);
  const dimOpacity = useTransform(smoothProgress, [0.05, 0.35, 0.55], [0.85, 0.25, 0]);
  const screenGlassOpacity = useTransform(smoothProgress, [0.25, 0.75], [0, 0.42]);
  const headingY = useTransform(smoothProgress, [0, 0.45], [0, -10]);

  // Subtle tactile 3D pointer yaw on desktop hover
  const tiltY = useMotionValue(0);
  const smoothTiltY = useSpring(tiltY, { stiffness: 160, damping: 24 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    tiltY.set(nx * 10);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      style={{ height: prefersReduced ? "auto" : "200vh" }}
    >
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={() => tiltY.set(0)}
        className={cn(
          "flex w-full flex-col items-center justify-center overflow-x-clip px-3 pt-16 pb-4 sm:pt-18",
          !prefersReduced && "sticky top-0 h-[100svh]",
        )}
      >
        <motion.div
          style={prefersReduced ? undefined : { y: headingY }}
          className="mb-3 text-center text-2xl font-bold text-[#1d1d1f] sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl"
        >
          {title || <span>Engineered to outperform every funnel.</span>}
        </motion.div>

        <div className="flex w-full items-center justify-center">
          <div className="origin-center scale-[0.58] sm:scale-[0.75] md:scale-[0.84] lg:scale-[0.88] xl:scale-[0.94]">
            <motion.div
              style={{
                perspective: "1500px",
                transformStyle: "preserve-3d",
                scale: prefersReduced ? 1 : laptopScale,
                rotateY: prefersReduced ? 0 : smoothTiltY,
              }}
              className="relative flex flex-col items-center"
            >
              {/* Hinged Aluminum Top Lid (unibody CNC bezel + outer silver lid + Retina display) */}
              <motion.div
                style={{
                  transformOrigin: "bottom center",
                  transformStyle: "preserve-3d",
                  rotateX: prefersReduced ? 0 : lidRotateX,
                  z: prefersReduced ? 0 : lidZ,
                }}
                className="relative z-20 h-[20.5rem] w-[33rem] rounded-t-[1.25rem] rounded-b-lg bg-[#0d0d11] p-2.5 shadow-[0_28px_70px_rgba(15,23,42,0.28)] ring-1 ring-white/20"
              >
                {/* Outer brushed silver aluminum shell facing viewer when clamshell starts closed */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateX(180deg) translateZ(3px)",
                  }}
                  className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center rounded-[1.25rem] border border-black/15 bg-gradient-to-br from-[#f2f2f6] via-[#e4e4ea] to-[#c7c7cf] shadow-inner"
                >
                  <img
                    src="/assets/rf_small.png"
                    alt="Reach Forever Studio Aluminum Shell"
                    className="h-14 w-14 rounded-full border border-black/10 shadow-md"
                  />
                  <span className="mt-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#424245]">
                    Reach Forever Studio
                  </span>
                </div>

                {/* Machined metallic rim thickness */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[1.25rem] ring-1 ring-inset ring-white/15"
                />

                {/* MacBook Pro Camera Notch */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 left-1/2 z-30 flex h-3.5 w-24 -translate-x-1/2 items-center justify-center rounded-b-lg bg-[#0b0b0f]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1e293b] ring-1 ring-cyan-400/30" />
                </div>

                {/* Inner Illuminated Retina Screen */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "translateZ(3px)",
                    transformStyle: "preserve-3d",
                  }}
                  className="relative h-full w-full overflow-hidden rounded-xl bg-[#f5f5f7] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)]"
                >
                  {screenContent ? (
                    screenContent
                  ) : (
                    <img
                      src={src as string}
                      alt="Reach Forever Growth OS"
                      className="h-full w-full bg-white object-contain"
                    />
                  )}

                  {/* Subtle diagonal retina glass sheen */}
                  <motion.div
                    aria-hidden="true"
                    style={{ opacity: prefersReduced ? 0.25 : screenGlassOpacity }}
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.22)_0%,transparent_42%,rgba(255,255,255,0.06)_72%,transparent_100%)]"
                  />

                  <motion.div
                    style={{ opacity: prefersReduced ? 0 : dimOpacity }}
                    className="pointer-events-none absolute inset-0 bg-[#0b0b0f]"
                  />
                </div>
              </motion.div>

              {/* Connected CNC Aluminum Unibody Keyboard Deck — unclipped Force Touch Trackpad + Hinge Barrel */}
              <motion.div
                style={{
                  transformOrigin: "top center",
                  rotateX: prefersReduced ? 44 : baseRotateX,
                }}
                className="relative z-10 -mt-1 w-[34.5rem] rounded-b-[1.5rem] rounded-t-md border border-black/15 bg-gradient-to-b from-[#d8d8df] via-[#e8e8ee] to-[#d0d0d7] pb-3 shadow-[0_32px_65px_rgba(15,23,42,0.22),inset_0_-3px_0_rgba(0,0,0,0.16)]"
              >
                {/* Black Anodized Display Hinge Barrel */}
                <div className="relative h-3.5 w-full bg-[#1d1d1f]">
                  <div className="mx-auto h-full w-[78%] bg-[#09090b]" />
                </div>

                {/* Dual Stereo Speakers + Backlit Magic Keyboard */}
                <div className="relative flex items-stretch px-2 pt-2">
                  <div className="mx-auto w-[8%] overflow-hidden">
                    <SpeakerGrid />
                  </div>
                  <div className="mx-auto w-[84%]">
                    <Keypad />
                  </div>
                  <div className="mx-auto w-[8%] overflow-hidden">
                    <SpeakerGrid />
                  </div>
                </div>

                {/* Unclipped Force Touch Trackpad & Ergonomic Palm Rest */}
                <div className="mt-2 px-4">
                  <Trackpad />
                </div>

                {/* Machined Front Thumb Scoop Notch */}
                <div className="absolute inset-x-0 bottom-0 mx-auto h-2 w-24 rounded-t-2xl bg-gradient-to-b from-[#9ca3af]/60 to-[#d1d5db]/80" />

                {showGradient && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 w-full bg-gradient-to-t from-black/10 via-transparent to-transparent" />
                )}
                {badge && <div className="absolute bottom-2.5 left-4 z-30">{badge}</div>}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Trackpad = () => {
  return (
    <div
      className="mx-auto h-[4.5rem] w-[42%] rounded-xl border border-black/10 bg-gradient-to-b from-[#e4e4e9] to-[#dcdce2]"
      style={{
        boxShadow: "inset 0 1px 3px rgba(0,0,0,0.08), 0 1px 0 rgba(255,255,255,0.65)",
      }}
    ></div>
  );
};

export const Keypad = () => {
  return (
    <div className="mx-1 h-full [transform:translateZ(0)] rounded-md bg-[#050505] p-1 [will-change:transform]">
      {/* First Row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn
          className="w-10 items-end justify-start pb-[2px] pl-[4px]"
          childrenClassName="items-start"
        >
          esc
        </KBtn>
        <KBtn>
          <IconBrightnessDown className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F1</span>
        </KBtn>
        <KBtn>
          <IconBrightnessUp className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F2</span>
        </KBtn>
        <KBtn>
          <IconTable className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F3</span>
        </KBtn>
        <KBtn>
          <IconSearch className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F4</span>
        </KBtn>
        <KBtn>
          <IconMicrophone className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F5</span>
        </KBtn>
        <KBtn>
          <IconMoon className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F6</span>
        </KBtn>
        <KBtn>
          <IconPlayerTrackPrev className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F7</span>
        </KBtn>
        <KBtn>
          <IconPlayerSkipForward className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F8</span>
        </KBtn>
        <KBtn>
          <IconPlayerTrackNext className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F9</span>
        </KBtn>
        <KBtn>
          <IconVolume3 className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F10</span>
        </KBtn>
        <KBtn>
          <IconVolume2 className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F11</span>
        </KBtn>
        <KBtn>
          <IconVolume className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F12</span>
        </KBtn>
        <KBtn>
          <div className="h-4 w-4 rounded-full bg-gradient-to-b from-neutral-900 from-20% via-black via-50% to-neutral-900 to-95% p-px">
            <div className="h-full w-full rounded-full bg-black" />
          </div>
        </KBtn>
      </div>

      {/* Second row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn>
          <span className="block">~</span>
          <span className="mt-1 block">`</span>
        </KBtn>
        <KBtn>
          <span className="block">!</span>
          <span className="block">1</span>
        </KBtn>
        <KBtn>
          <span className="block">@</span>
          <span className="block">2</span>
        </KBtn>
        <KBtn>
          <span className="block">#</span>
          <span className="block">3</span>
        </KBtn>
        <KBtn>
          <span className="block">$</span>
          <span className="block">4</span>
        </KBtn>
        <KBtn>
          <span className="block">%</span>
          <span className="block">5</span>
        </KBtn>
        <KBtn>
          <span className="block">^</span>
          <span className="block">6</span>
        </KBtn>
        <KBtn>
          <span className="block">&</span>
          <span className="block">7</span>
        </KBtn>
        <KBtn>
          <span className="block">*</span>
          <span className="block">8</span>
        </KBtn>
        <KBtn>
          <span className="block">(</span>
          <span className="block">9</span>
        </KBtn>
        <KBtn>
          <span className="block">)</span>
          <span className="block">0</span>
        </KBtn>
        <KBtn>
          <span className="block">&mdash;</span>
          <span className="block">_</span>
        </KBtn>
        <KBtn>
          <span className="block">+</span>
          <span className="block"> = </span>
        </KBtn>
        <KBtn
          className="w-10 items-end justify-end pr-[4px] pb-[2px]"
          childrenClassName="items-end"
        >
          delete
        </KBtn>
      </div>

      {/* Third row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn
          className="w-10 items-end justify-start pb-[2px] pl-[4px]"
          childrenClassName="items-start"
        >
          tab
        </KBtn>
        <KBtn>
          <span className="block">Q</span>
        </KBtn>
        <KBtn>
          <span className="block">W</span>
        </KBtn>
        <KBtn>
          <span className="block">E</span>
        </KBtn>
        <KBtn>
          <span className="block">R</span>
        </KBtn>
        <KBtn>
          <span className="block">T</span>
        </KBtn>
        <KBtn>
          <span className="block">Y</span>
        </KBtn>
        <KBtn>
          <span className="block">U</span>
        </KBtn>
        <KBtn>
          <span className="block">I</span>
        </KBtn>
        <KBtn>
          <span className="block">O</span>
        </KBtn>
        <KBtn>
          <span className="block">P</span>
        </KBtn>
        <KBtn>
          <span className="block">{`{`}</span>
          <span className="block">{`[`}</span>
        </KBtn>
        <KBtn>
          <span className="block">{`}`}</span>
          <span className="block">{`]`}</span>
        </KBtn>
        <KBtn>
          <span className="block">{`|`}</span>
          <span className="block">{`\\`}</span>
        </KBtn>
      </div>

      {/* Fourth Row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn
          className="w-[2.8rem] items-end justify-start pb-[2px] pl-[4px]"
          childrenClassName="items-start"
        >
          caps lock
        </KBtn>
        <KBtn>
          <span className="block">A</span>
        </KBtn>
        <KBtn>
          <span className="block">S</span>
        </KBtn>
        <KBtn>
          <span className="block">D</span>
        </KBtn>
        <KBtn>
          <span className="block">F</span>
        </KBtn>
        <KBtn>
          <span className="block">G</span>
        </KBtn>
        <KBtn>
          <span className="block">H</span>
        </KBtn>
        <KBtn>
          <span className="block">J</span>
        </KBtn>
        <KBtn>
          <span className="block">K</span>
        </KBtn>
        <KBtn>
          <span className="block">L</span>
        </KBtn>
        <KBtn>
          <span className="block">{`:`}</span>
          <span className="block">{`;`}</span>
        </KBtn>
        <KBtn>
          <span className="block">{`"`}</span>
          <span className="block">{`'`}</span>
        </KBtn>
        <KBtn
          className="w-[2.85rem] items-end justify-end pr-[4px] pb-[2px]"
          childrenClassName="items-end"
        >
          return
        </KBtn>
      </div>

      {/* Fifth Row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn
          className="w-[3.65rem] items-end justify-start pb-[2px] pl-[4px]"
          childrenClassName="items-start"
        >
          shift
        </KBtn>
        <KBtn>
          <span className="block">Z</span>
        </KBtn>
        <KBtn>
          <span className="block">X</span>
        </KBtn>
        <KBtn>
          <span className="block">C</span>
        </KBtn>
        <KBtn>
          <span className="block">V</span>
        </KBtn>
        <KBtn>
          <span className="block">B</span>
        </KBtn>
        <KBtn>
          <span className="block">N</span>
        </KBtn>
        <KBtn>
          <span className="block">M</span>
        </KBtn>
        <KBtn>
          <span className="block">{`<`}</span>
          <span className="block">{`,`}</span>
        </KBtn>
        <KBtn>
          <span className="block">{`>`}</span>
          <span className="block">{`.`}</span>
        </KBtn>
        <KBtn>
          <span className="block">{`?`}</span>
          <span className="block">{`/`}</span>
        </KBtn>
        <KBtn
          className="w-[3.65rem] items-end justify-end pr-[4px] pb-[2px]"
          childrenClassName="items-end"
        >
          shift
        </KBtn>
      </div>

      {/* sixth Row */}
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn className="" childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-end pr-1">
            <span className="block">fn</span>
          </div>
          <div className="flex w-full justify-start pl-1">
            <IconWorld className="h-[6px] w-[6px]" />
          </div>
        </KBtn>
        <KBtn className="" childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-end pr-1">
            <IconChevronUp className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">control</span>
          </div>
        </KBtn>
        <KBtn className="" childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-end pr-1">
            <OptionKey className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">option</span>
          </div>
        </KBtn>
        <KBtn
          className="w-8"
          childrenClassName="h-full justify-between py-[4px]"
        >
          <div className="flex w-full justify-end pr-1">
            <IconCommand className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">command</span>
          </div>
        </KBtn>
        <KBtn className="w-[8.2rem]"></KBtn>
        <KBtn
          className="w-8"
          childrenClassName="h-full justify-between py-[4px]"
        >
          <div className="flex w-full justify-start pl-1">
            <IconCommand className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">command</span>
          </div>
        </KBtn>
        <KBtn className="" childrenClassName="h-full justify-between py-[4px]">
          <div className="flex w-full justify-start pl-1">
            <OptionKey className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">option</span>
          </div>
        </KBtn>
        <div className="mt-[2px] flex h-6 w-[4.9rem] flex-col items-center justify-end rounded-[4px] p-[0.5px]">
          <KBtn className="h-3 w-6">
            <IconCaretUpFilled className="h-[6px] w-[6px]" />
          </KBtn>
          <div className="flex">
            <KBtn className="h-3 w-6">
              <IconCaretLeftFilled className="h-[6px] w-[6px]" />
            </KBtn>
            <KBtn className="h-3 w-6">
              <IconCaretDownFilled className="h-[6px] w-[6px]" />
            </KBtn>
            <KBtn className="h-3 w-6">
              <IconCaretRightFilled className="h-[6px] w-[6px]" />
            </KBtn>
          </div>
        </div>
      </div>
    </div>
  );
};

export const KBtn = ({
  className,
  children,
  childrenClassName,
  backlit = true,
}: {
  className?: string;
  children?: React.ReactNode;
  childrenClassName?: string;
  backlit?: boolean;
}) => {
  return (
    <div
      className={cn(
        "[transform:translateZ(0)] rounded-[4px] p-[0.5px] [will-change:transform]",
        backlit && "bg-white/[0.2] shadow-xl shadow-white",
      )}
    >
      <div
        className={cn(
          "flex h-6 w-6 items-center justify-center rounded-[3.5px] bg-[#0A090D]",
          className,
        )}
        style={{
          boxShadow:
            "0px -0.5px 2px 0 #0D0D0F inset, -0.5px 0px 2px 0 #0D0D0F inset",
        }}
      >
        <div
          className={cn(
            "flex w-full flex-col items-center justify-center text-[5px] text-neutral-200",
            childrenClassName,
            backlit && "text-white",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export const SpeakerGrid = () => {
  return (
    <div
      className="mt-1 flex h-[138px] gap-[2px] px-[0.5px]"
      style={{
        backgroundImage:
          "radial-gradient(circle, #08080A 0.5px, transparent 0.5px)",
        backgroundSize: "3px 3px",
      }}
    ></div>
  );
};

export const OptionKey = ({ className }: { className: string }) => {
  return (
    <svg
      fill="none"
      version="1.1"
      id="icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      className={className}
    >
      <rect
        stroke="currentColor"
        strokeWidth={2}
        x="18"
        y="5"
        width="10"
        height="2"
      />
      <polygon
        stroke="currentColor"
        strokeWidth={2}
        points="10.6,5 4,5 4,7 9.4,7 18.4,27 28,27 28,25 19.6,25 "
      />
      <rect
        id="_Transparent_Rectangle_"
        className="st0"
        width="32"
        height="32"
        stroke="none"
      />
    </svg>
  );
};
