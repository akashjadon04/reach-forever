import { useEffect, useRef, useState } from "react";
import { Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react";

interface StudioVideoPlayerProps {
  src: string;
  poster?: string;
  badge?: string;
  title?: string;
  autoPlay?: boolean;
  loop?: boolean;
  compact?: boolean;
  aspect?: "portrait" | "landscape";
  className?: string;
  onExpand?: () => void;
}

export default function StudioVideoPlayer({
  src,
  poster,
  badge,
  title,
  autoPlay = false,
  loop = true,
  compact = false,
  aspect = "portrait",
  className = "",
  onExpand,
}: StudioVideoPlayerProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(!autoPlay);
  const [nearViewport, setNearViewport] = useState(false);

  // Defer video network stream until within 300px of viewport and pause cleanly when offscreen
  useEffect(() => {
    const container = wrapRef.current;
    const el = videoRef.current;
    if (!container || !el) return;

    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearViewport(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    preloadObserver.observe(container);

    const playObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !el.paused) {
          el.pause();
          setPaused(true);
        } else if (entry.isIntersecting && autoPlay && el.paused) {
          setNearViewport(true);
          el.play()
            .then(() => setPaused(false))
            .catch(() => {});
        }
      },
      { threshold: 0.12 },
    );
    playObserver.observe(container);
    return () => {
      preloadObserver.disconnect();
      playObserver.disconnect();
    };
  }, [autoPlay, src]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = muted;
  }, [src, muted]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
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

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    const nextMuted = !muted;
    if (!nextMuted) {
      document.querySelectorAll("video").forEach((other) => {
        if (other !== el) other.muted = true;
      });
    }
    el.muted = nextMuted;
    setMuted(nextMuted);
    if (el.paused) {
      el.play()
        .then(() => setPaused(false))
        .catch(() => {});
    }
  };

  return (
    <div
      ref={wrapRef}
      className={`relative w-full overflow-hidden bg-[#101015] ${
        aspect === "landscape" ? "aspect-[1280/670]" : "aspect-[9/16]"
      } ${className}`}
    >
      <video
        ref={videoRef}
        src={nearViewport ? src : undefined}
        poster={poster}
        loop={loop}
        muted={muted}
        playsInline
        preload={nearViewport ? "metadata" : "none"}
        className="h-full w-full object-cover"
      />

      {/* Top Tag Bar */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-1 bg-gradient-to-b from-black/75 via-black/30 to-transparent ${
          compact ? "p-1.5" : "p-2 sm:p-3"
        }`}
      >
        {badge ? (
          <span
            className={`truncate rounded-full bg-white/95 font-bold uppercase tracking-wider text-[#1d1d1f] shadow ${
              compact
                ? "max-w-[74%] px-2 py-0.5 text-[8.5px]"
                : "max-w-[70%] px-2 py-0.5 text-[9px] sm:px-2.5 sm:py-1 sm:text-[10px]"
            }`}
          >
            {badge}
          </span>
        ) : (
          <span />
        )}
        {onExpand && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExpand();
            }}
            aria-label="Open full-size video"
            className={`pointer-events-auto flex shrink-0 items-center justify-center rounded-full bg-black/75 text-white backdrop-blur-md transition hover:bg-violet-700 ${
              compact ? "h-6 w-6" : "h-7 w-7 sm:h-8 sm:w-8"
            }`}
          >
            <Maximize2 className={compact ? "h-3 w-3" : "h-3.5 w-3.5"} />
          </button>
        )}
      </div>

      {/* Bottom Controls & Title */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col bg-gradient-to-t from-black/90 via-black/45 to-transparent text-white ${
          compact ? "gap-1 p-1.5 pt-6" : "gap-1.5 p-2 pt-8 sm:gap-2 sm:p-3 sm:pt-10"
        }`}
      >
        <div className={`pointer-events-auto flex items-center ${compact ? "gap-1" : "gap-1.5"}`}>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={paused ? "Play reel" : "Pause reel"}
            className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-full bg-white/25 font-bold text-white backdrop-blur-md transition hover:bg-violet-600 ${
              compact ? "h-6 w-6 text-[9.5px]" : "h-8 px-3 text-[11px]"
            }`}
          >
            {paused ? <Play className="h-3 w-3 fill-white" /> : <Pause className="h-3 w-3" />}
            {!compact && <span>{paused ? "Play" : "Pause"}</span>}
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute sound" : "Mute sound"}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full font-bold backdrop-blur-md transition ${
              compact ? "h-6 px-2 text-[9.5px]" : "h-8 px-3 text-[11px]"
            } ${
              muted ? "bg-white/25 text-white hover:bg-violet-600" : "bg-emerald-600 text-white"
            }`}
          >
            {muted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
            <span>{muted ? "Unmute" : "Sound On"}</span>
          </button>
        </div>

        {title && (
          <div className="line-clamp-2 text-xs font-bold leading-snug text-white">
            {title}
          </div>
        )}
      </div>
    </div>
  );
}
