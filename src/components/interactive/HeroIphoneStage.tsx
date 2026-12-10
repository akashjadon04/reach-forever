import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
} from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  Power,
  Rotate3d,
  Volume2,
  VolumeX,
} from "lucide-react";
import { ALL_ORIGINAL_REELS, type VideoReelItem } from "../../data/agency";
import { Iphone } from "../ui/iphone";

interface HeroIphoneStageProps {
  onExpand?: (reel: VideoReelItem) => void;
  phoneClassName?: string;
}

export default function HeroIphoneStage({
  onExpand,
  phoneClassName = "w-[225px] sm:w-[245px]",
}: HeroIphoneStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(stageRef, { once: true, margin: "-40px" });

  const [index, setIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [showBackFace, setShowBackFace] = useState(false);
  const [screenOn, setScreenOn] = useState(false);
  const [bootPhase, setBootPhase] = useState<"off" | "booting" | "live">("off");
  const bootTimerRef = useRef<number | null>(null);

  const current = ALL_ORIGINAL_REELS[index];

  // Pointer-reactive 3D steel gimbal (rests at realistic studio angle -9deg / 4deg)
  const rotY = useMotionValue(-9);
  const rotX = useMotionValue(4);
  const smoothY = useSpring(rotY, { stiffness: 170, damping: 22 });
  const smoothX = useSpring(rotX, { stiffness: 170, damping: 22 });

  useMotionValueEvent(smoothY, "change", (latest) => {
    const nextBack = Math.abs(latest) > 90;
    setShowBackFace((prev) => (prev === nextBack ? prev : nextBack));
  });

  // OLED Power-On Boot Sequence when entering view or clicking Power button
  const triggerBootSequence = () => {
    if (bootTimerRef.current !== null) {
      window.clearTimeout(bootTimerRef.current);
    }
    setScreenOn(true);
    setBootPhase("booting");
    bootTimerRef.current = window.setTimeout(() => {
      setBootPhase("live");
      bootTimerRef.current = null;
    }, 850);
  };

  useEffect(() => {
    return () => {
      if (bootTimerRef.current !== null) {
        window.clearTimeout(bootTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isInView && !screenOn && bootPhase === "off") {
      const t = window.setTimeout(triggerBootSequence, 180);
      return () => window.clearTimeout(t);
    }
  }, [isInView]);

  useEffect(() => {
    rotY.set(flipped ? 180 : -9);
    rotX.set(flipped ? 2 : 4);
  }, [flipped, rotY, rotX]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = muted;
    if (screenOn) {
      el.play()
        .then(() => setPaused(false))
        .catch(() => setPaused(true));
    } else {
      el.pause();
    }
  }, [index, muted, screenOn]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (!screenOn) {
      triggerBootSequence();
      return;
    }
    if (el.paused) {
      el.play()
        .then(() => setPaused(false))
        .catch(() => {});
    } else {
      el.pause();
      setPaused(true);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    const nextMuted = !muted;
    if (!nextMuted && el) {
      document.querySelectorAll("video").forEach((other) => {
        if (other !== el) other.muted = true;
      });
    }
    setMuted(nextMuted);
    if (el) {
      el.muted = nextMuted;
      if (el.paused) {
        el.play()
          .then(() => setPaused(false))
          .catch(() => {});
      }
    }
  };

  const togglePower = () => {
    if (bootTimerRef.current !== null) {
      window.clearTimeout(bootTimerRef.current);
      bootTimerRef.current = null;
    }
    if (screenOn) {
      setScreenOn(false);
      setBootPhase("off");
    } else {
      setFlipped(false);
      triggerBootSequence();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (flipped) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rotY.set(-9 + nx * 24);
    rotX.set(4 - ny * 14);
  };

  const handlePointerLeave = () => {
    rotY.set(flipped ? 180 : -9);
    rotX.set(flipped ? 2 : 4);
  };

  const prev = () => {
    if (!screenOn) triggerBootSequence();
    setFlipped(false);
    setIndex((i) => (i - 1 + ALL_ORIGINAL_REELS.length) % ALL_ORIGINAL_REELS.length);
  };

  const next = () => {
    if (!screenOn) triggerBootSequence();
    setFlipped(false);
    setIndex((i) => (i + 1) % ALL_ORIGINAL_REELS.length);
  };

  return (
    <div
      ref={stageRef}
      className="relative z-20 flex flex-col items-center gap-3 scroll-mt-28"
    >
      {/* 3D Gimbal Perspective Wrapper */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={phoneClassName}
        style={{ perspective: "1300px" }}
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
          style={{
            rotateY: smoothY,
            rotateX: smoothX,
            transformStyle: "preserve-3d",
          }}
        >
          <Iphone isFlipped={showBackFace}>
            <div className="relative h-full w-full bg-[#060609]">
              <video
                key={current.id}
                ref={videoRef}
                src={current.src}
                poster={current.poster}
                autoPlay
                loop
                muted={muted}
                playsInline
                preload="metadata"
                className={`h-full w-full object-cover transition-opacity duration-500 ${
                  bootPhase === "live" ? "opacity-100" : "opacity-0"
                }`}
              />

              {/* Apple OLED Turning-On Boot Overlay */}
              <AnimatePresence>
                {bootPhase !== "live" && (
                  <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    onClick={togglePower}
                    className="absolute inset-0 z-10 flex cursor-pointer flex-col items-center justify-center bg-[#06060a]/95 px-4 text-center"
                  >
                    <motion.div
                      animate={
                        bootPhase === "booting"
                          ? { scale: [0.85, 1.08, 1], opacity: [0.4, 1, 1] }
                          : { scale: 1, opacity: 0.7 }
                      }
                      transition={{ duration: 0.65 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full border border-violet-400/40 bg-violet-600/20 shadow-[0_0_40px_rgba(139,92,246,0.45)]"
                    >
                      <img
                        src="/assets/rf_small.png"
                        alt="Reach Forever Boot"
                        className="h-10 w-10 rounded-full"
                      />
                    </motion.div>
                    <span className="mt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-200">
                      {bootPhase === "booting" ? "Booting Growth OS..." : "Tap Power to Wake"}
                    </span>
                    <div className="mt-2 h-1 w-24 overflow-hidden rounded-full bg-white/15">
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: bootPhase === "booting" ? "100%" : "0%" }}
                        transition={{ duration: 0.75, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-violet-500 to-emerald-400"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent px-3 pb-3 pt-10 text-white">
                <div className="truncate text-[10px] font-bold uppercase tracking-wider text-violet-300">
                  #{current.num} · {current.client}
                </div>
                <div className="line-clamp-1 text-xs font-bold leading-snug">{current.metric}</div>
              </div>
            </div>
          </Iphone>
        </motion.div>
      </div>

      {/* External Non-Overlapping Interactive Control Dock (including Power & 360° Titanium Flip) */}
      <div className="relative z-30 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-black/10 bg-white px-2.5 py-1.5 shadow-sm">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous reel"
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] transition hover:bg-violet-700 hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <span className="px-1 text-[11px] font-bold whitespace-nowrap text-[#1d1d1f]">
          {index + 1} / {ALL_ORIGINAL_REELS.length}
        </span>

        <button
          type="button"
          onClick={next}
          aria-label="Next reel"
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] transition hover:bg-violet-700 hover:text-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <span className="h-4 w-px bg-black/10" />

        <button
          type="button"
          onClick={togglePlay}
          aria-label={paused ? "Play reel" : "Pause reel"}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] transition hover:bg-violet-700 hover:text-white"
        >
          {paused ? <Play className="h-3.5 w-3.5 fill-current" /> : <Pause className="h-3.5 w-3.5" />}
        </button>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute sound" : "Mute sound"}
          className={`inline-flex h-8 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-3 text-[11px] font-bold transition ${
            muted
              ? "bg-[#1d1d1f] text-white hover:bg-violet-700"
              : "bg-emerald-600 text-white"
          }`}
        >
          {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          <span>{muted ? "Unmute" : "Sound On"}</span>
        </button>

        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          aria-label="Flip 3D iPhone 360 degrees"
          title="Inspect Titanium Back"
          className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition ${
            flipped ? "bg-violet-700 text-white" : "bg-[#f5f5f7] text-[#1d1d1f] hover:bg-violet-700 hover:text-white"
          }`}
        >
          <Rotate3d className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={togglePower}
          aria-label={screenOn ? "Sleep display" : "Turn on display"}
          title="Sleep / Wake OLED Boot"
          className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition ${
            screenOn ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white" : "bg-rose-50 text-rose-700"
          }`}
        >
          <Power className="h-3.5 w-3.5" />
        </button>

        {onExpand && (
          <button
            type="button"
            onClick={() => onExpand(current)}
            aria-label="Expand reel fullscreen"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] transition hover:bg-violet-700 hover:text-white"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
