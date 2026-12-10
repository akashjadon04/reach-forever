import { useId, type HTMLAttributes, type ReactNode } from "react";

const PHONE_WIDTH = 433;
const PHONE_HEIGHT = 882;
const SCREEN_X = 21.25;
const SCREEN_Y = 19.25;
const SCREEN_WIDTH = 389.5;
const SCREEN_HEIGHT = 843.5;
const SCREEN_RADIUS = 55.75;

const LEFT_PCT = (SCREEN_X / PHONE_WIDTH) * 100;
const TOP_PCT = (SCREEN_Y / PHONE_HEIGHT) * 100;
const WIDTH_PCT = (SCREEN_WIDTH / PHONE_WIDTH) * 100;
const HEIGHT_PCT = (SCREEN_HEIGHT / PHONE_HEIGHT) * 100;
const RADIUS_H = (SCREEN_RADIUS / SCREEN_WIDTH) * 100;
const RADIUS_V = (SCREEN_RADIUS / SCREEN_HEIGHT) * 100;

export interface IphoneProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  videoSrc?: string;
  children?: ReactNode;
  isFlipped?: boolean;
}

const STEEL_DEPTH_LAYERS = [8, 5, 2, 0, -2, -5, -8];

export function Iphone({
  src,
  videoSrc,
  children,
  isFlipped = false,
  className = "",
  style,
  ...props
}: IphoneProps) {
  const rawId = useId().replace(/:/g, "");
  const punchId = `screenPunch-${rawId}`;
  const steelFrameGrad = `steelFrame-${rawId}`;
  const steelEdgeGrad = `steelEdge-${rawId}`;
  const hasVideo = !!videoSrc;
  const hasMedia = hasVideo || !!src || !!children;

  return (
    <div
      className={`relative inline-block w-full align-middle leading-none ${className}`}
      style={{
        aspectRatio: `${PHONE_WIDTH}/${PHONE_HEIGHT}`,
        transformStyle: "preserve-3d",
        ...style,
      }}
      {...props}
    >
      {/* Brushed Surgical Steel / Titanium Stacked Extrusion Chassis */}
      {STEEL_DEPTH_LAYERS.map((z, idx) => (
        <div
          key={z}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            transform: `translateZ(${z}px)`,
            borderRadius: "16.5% / 8.2%",
            background:
              idx % 2 === 0
                ? "linear-gradient(135deg, #c7c7cc 0%, #52525b 38%, #e4e4e7 55%, #3f3f46 82%, #a1a1aa 100%)"
                : "linear-gradient(135deg, #3f3f46 0%, #a1a1aa 50%, #27272a 100%)",
            boxShadow:
              z === -8
                ? "0 28px 55px rgba(15, 23, 42, 0.28)"
                : undefined,
          }}
        />
      ))}

      {/* Back Shell: Natural Titanium Glass + Pro Triple Camera Plateau (visible when rotated past 90deg) */}
      <div
        aria-hidden={!isFlipped}
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center overflow-hidden p-[6%]"
        style={{
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          transform: "rotateY(180deg) translateZ(12px)",
          zIndex: isFlipped ? 30 : 0,
          visibility: isFlipped ? "visible" : "hidden",
          borderRadius: "16.5% / 8.2%",
          background:
            "linear-gradient(148deg, #3a3a44 0%, #1d1d24 46%, #2c2c35 76%, #40404a 100%)",
          boxShadow:
            "inset 0 0 0 3px #b4b4bc, inset 0 0 32px rgba(255,255,255,0.14), 0 28px 55px rgba(15, 23, 42, 0.28)",
        }}
      >
        {/* Pro Camera Plateau */}
        <div className="absolute left-[7%] top-[4.5%] grid h-[27%] w-[48%] grid-cols-2 grid-rows-2 gap-2 rounded-[26%] border border-white/20 bg-black/70 p-2.5 shadow-2xl">
          {[0, 1, 2].map((lens) => (
            <div
              key={lens}
              className={`flex items-center justify-center rounded-full border border-[#c7c7cc]/60 bg-[#09090d] shadow-inner ${
                lens === 2 ? "col-start-2 row-span-2 self-center aspect-square" : "aspect-square"
              }`}
            >
              <div className="flex h-[58%] w-[58%] items-center justify-center rounded-full border border-indigo-400/35 bg-gradient-to-br from-slate-800 via-black to-violet-950">
                <div className="h-[34%] w-[34%] rounded-full bg-indigo-400/25" />
              </div>
            </div>
          ))}
          {/* True Tone Flash & LiDAR Scanner inside Plateau */}
          <div className="absolute right-[13%] top-[9%] h-2.5 w-2.5 rounded-full border border-amber-200/50 bg-amber-100/80 shadow-[0_0_8px_rgba(253,230,138,0.5)]" />
          <div className="absolute bottom-[9%] right-[13%] h-2.5 w-2.5 rounded-full border border-white/20 bg-zinc-950 shadow-inner" />
        </div>

        {/* Center Embroidered Titanium Emblem */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-lg backdrop-blur">
            <img
              src="/assets/rf_small.png"
              alt="Reach Forever"
              className="h-9 w-9 rounded-full"
            />
          </div>
          <span className="mt-3 text-[11px] font-bold uppercase tracking-[0.22em] text-white">
            Reach Forever Pro
          </span>
          <span className="mt-1 text-[8px] font-medium uppercase tracking-[0.18em] text-zinc-400">
            Grade-5 Titanium Edition
          </span>
        </div>
      </div>

      {/* Front OLED Screen Surface */}
      <div
        aria-hidden={isFlipped}
        className="absolute inset-0"
        style={{
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          transform: "translateZ(12px)",
          zIndex: isFlipped ? 0 : 20,
          visibility: isFlipped ? "hidden" : "visible",
          opacity: isFlipped ? 0 : 1,
          pointerEvents: isFlipped ? "none" : "auto",
        }}
      >
        {children && (
          <div
            className="absolute z-0 overflow-hidden bg-[#08080b]"
            style={{
              left: `${LEFT_PCT}%`,
              top: `${TOP_PCT}%`,
              width: `${WIDTH_PCT}%`,
              height: `${HEIGHT_PCT}%`,
              borderRadius: `${RADIUS_H}% / ${RADIUS_V}%`,
            }}
          >
            {children}
          </div>
        )}

        {!children && hasVideo && (
          <div
            className="pointer-events-none absolute z-0 overflow-hidden bg-[#08080b]"
            style={{
              left: `${LEFT_PCT}%`,
              top: `${TOP_PCT}%`,
              width: `${WIDTH_PCT}%`,
              height: `${HEIGHT_PCT}%`,
              borderRadius: `${RADIUS_H}% / ${RADIUS_V}%`,
            }}
          >
            <video
              className="block size-full object-cover"
              src={videoSrc}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
            />
          </div>
        )}

        {!children && !hasVideo && src && (
          <div
            className="pointer-events-none absolute z-0 overflow-hidden bg-[#08080b]"
            style={{
              left: `${LEFT_PCT}%`,
              top: `${TOP_PCT}%`,
              width: `${WIDTH_PCT}%`,
              height: `${HEIGHT_PCT}%`,
              borderRadius: `${RADIUS_H}% / ${RADIUS_V}%`,
            }}
          >
            <img
              src={src}
              alt=""
              className="block size-full object-cover object-top"
            />
          </div>
        )}

        {/* Ceramic Shield Glass Subtle Specular Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-[1]"
          style={{
            left: `${LEFT_PCT}%`,
            top: `${TOP_PCT}%`,
            width: `${WIDTH_PCT}%`,
            height: `${HEIGHT_PCT}%`,
            borderRadius: `${RADIUS_H}% / ${RADIUS_V}%`,
            background:
              "linear-gradient(128deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.03) 26%, transparent 52%, rgba(255,255,255,0.06) 100%)",
          }}
        />

        {/* Machined Titanium Front Frame & Dynamic Island SVG */}
        <svg
          viewBox={`0 0 ${PHONE_WIDTH} ${PHONE_HEIGHT}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute inset-0 z-[2] size-full"
        >
          <g mask={hasMedia ? `url(#${punchId})` : undefined}>
            {/* Brushed outer steel chamfer */}
            <path
              d="M2 73C2 32.6832 34.6832 0 75 0H357C397.317 0 430 32.6832 430 73V809C430 849.317 397.317 882 357 882H75C34.6832 882 2 849.317 2 809V73Z"
              fill={`url(#${steelEdgeGrad})`}
            />
            {/* Steel Action / Volume / Power Hardware Buttons */}
            <path d="M0 171C0 170.448 0.447715 170 1 170H3V204H1C0.447715 204 0 203.552 0 203V171Z" fill="#a1a1aa" />
            <path d="M1 234C1 233.448 1.44772 233 2 233H3.5V300H2C1.44772 300 1 299.552 1 299V234Z" fill="#a1a1aa" />
            <path d="M1 319C1 318.448 1.44772 318 2 318H3.5V385H2C1.44772 385 1 384.552 1 384V319Z" fill="#a1a1aa" />
            <path d="M430 279H432C432.552 279 433 279.448 433 280V384C433 384.552 432.552 385 432 385H430V279Z" fill="#a1a1aa" />
            {/* Dark Anodized OLED Inner Bezel */}
            <path
              d="M6 74C6 35.3401 37.3401 4 76 4H356C394.66 4 426 35.3401 426 74V808C426 846.66 394.66 878 356 878H76C37.3401 878 6 846.66 6 808V74Z"
              fill={`url(#${steelFrameGrad})`}
            />
          </g>

          {/* Top Earpiece Grille */}
          <path
            opacity="0.7"
            d="M174 6H258V6.5C258 7.60457 257.105 8.5 256 8.5H176C174.895 8.5 174 7.60457 174 6.5V6Z"
            fill="#27272a"
          />

          {/* Metallic Inner Screen Rim */}
          <path
            d={`M${SCREEN_X} 75C${SCREEN_X} 44.2101 46.2101 ${SCREEN_Y} 77 ${SCREEN_Y}H355C385.79 ${SCREEN_Y} 410.75 44.2101 410.75 75V807C410.75 837.79 385.79 862.75 355 862.75H77C46.2101 862.75 ${SCREEN_X} 837.79 ${SCREEN_X} 807V75Z`}
            stroke="#52525b"
            strokeWidth="1.2"
            fill="none"
            mask={hasMedia ? `url(#${punchId})` : undefined}
          />

          {/* Dynamic Island Optics */}
          <path
            d="M154 48.5C154 38.2827 162.283 30 172.5 30H259.5C269.717 30 278 38.2827 278 48.5C278 58.7173 269.717 67 259.5 67H172.5C162.283 67 154 58.7173 154 48.5Z"
            fill="#09090d"
          />
          <circle cx="259.5" cy="48.5" r="10.5" fill="#18181f" />
          <circle cx="259.5" cy="48.5" r="5" fill="#1e293b" />
          <circle cx="261" cy="47" r="1.8" fill="#6366f1" fillOpacity="0.45" />

          <defs>
            <linearGradient id={steelEdgeGrad} x1="0" y1="0" x2="433" y2="882" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#d4d4d8" />
              <stop offset="30%" stopColor="#71717a" />
              <stop offset="55%" stopColor="#f4f4f5" />
              <stop offset="80%" stopColor="#52525b" />
              <stop offset="100%" stopColor="#a1a1aa" />
            </linearGradient>
            <linearGradient id={steelFrameGrad} x1="6" y1="4" x2="426" y2="878" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#27272c" />
              <stop offset="50%" stopColor="#121216" />
              <stop offset="100%" stopColor="#222228" />
            </linearGradient>
            <mask id={punchId} maskUnits="userSpaceOnUse">
              <rect x="0" y="0" width={PHONE_WIDTH} height={PHONE_HEIGHT} fill="white" />
              <rect
                x={SCREEN_X}
                y={SCREEN_Y}
                width={SCREEN_WIDTH}
                height={SCREEN_HEIGHT}
                rx={SCREEN_RADIUS}
                ry={SCREEN_RADIUS}
                fill="black"
              />
            </mask>
          </defs>
        </svg>
      </div>
    </div>
  );
}
