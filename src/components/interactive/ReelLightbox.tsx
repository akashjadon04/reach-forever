import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, MapPin, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import type { VideoReelItem } from "../../data/agency";

export interface LightboxItem {
  title: string;
  subtitle?: string;
  metric?: string;
  videoSrc?: string;
  imageSrc?: string;
  description?: string;
  reel?: VideoReelItem;
}

interface ReelLightboxProps {
  item: LightboxItem | null;
  onClose: () => void;
  onBook: () => void;
}

export default function ReelLightbox({ item, onClose, onBook }: ReelLightboxProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setMuted(false);
    setPaused(false);
  }, [item?.videoSrc, item?.imageSrc]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const next = !muted;
    el.muted = next;
    setMuted(next);
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play()
        .then(() => setPaused(false))
        .catch(() => {});
    } else {
      el.pause();
      setPaused(true);
    }
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-xl sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-3xl border border-white/15 bg-white shadow-2xl md:grid-cols-12 md:overflow-hidden"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Preview"
              className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-black/85 text-white transition hover:bg-violet-700"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative flex min-h-[360px] flex-col items-center justify-center bg-[#09090c] p-3 md:col-span-7 md:min-h-[560px]">
              {item.videoSrc ? (
                <>
                  <video
                    ref={videoRef}
                    src={item.videoSrc}
                    poster={item.imageSrc}
                    controls
                    autoPlay
                    muted={muted}
                    playsInline
                    className="max-h-[78vh] w-full rounded-xl object-contain"
                  />
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={paused ? "Play video" : "Pause video"}
                      className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/15 px-3.5 text-xs font-bold text-white transition hover:bg-violet-700"
                    >
                      {paused ? <Play className="h-3.5 w-3.5 fill-white" /> : <Pause className="h-3.5 w-3.5" />}
                      <span>{paused ? "Play" : "Pause"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={muted ? "Unmute sound" : "Mute sound"}
                      className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-xs font-bold text-white transition ${
                        muted ? "bg-white/15 hover:bg-violet-700" : "bg-emerald-600"
                      }`}
                    >
                      {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                      <span>{muted ? "Unmute Audio" : "Sound On"}</span>
                    </button>
                  </div>
                </>
              ) : (
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  className="max-h-[82vh] w-full rounded-xl object-contain"
                />
              )}
            </div>

            <div className="flex flex-col justify-between p-6 md:col-span-5 md:p-8">
              <div>
                {item.metric && (
                  <span className="inline-block rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-violet-700">
                    {item.metric}
                  </span>
                )}
                <h3 className="mt-4 text-2xl font-bold leading-snug text-[#1d1d1f]">
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#6e6e73]">
                    <MapPin className="h-3.5 w-3.5 text-violet-600" />
                    {item.subtitle}
                  </p>
                )}
                <p className="mt-5 text-sm leading-relaxed text-[#424245] md:text-base">
                  {item.description ||
                    "Produced and scaled inside Reach Forever's full-funnel performance studio — pairing retention-first storytelling with conversion tracking."}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-black/8 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBook();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-700 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:brightness-110"
                >
                  Build My Growth Campaign
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-black/12 px-4 py-2.5 text-sm font-semibold text-[#1d1d1f] hover:bg-[#f5f5f7]"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
