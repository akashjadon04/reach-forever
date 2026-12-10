import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Film,
  Globe2,
  Instagram,
  Layers,
  MessageCircle,
  Play,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  ACQUISITION_CHANNELS,
  AGENCY_CONTACT,
  AGENCY_MEDIA,
  ALL_ORIGINAL_REELS,
  CASE_STUDIES,
  CLIENT_PROOFS,
  DEDUPED_REVIEWS,
  ENGINE_METRICS,
  FEATURED_WEB_DEMO,
  FOUNDER_PROFILE,
  GROWTH_PLANS,
  HEADLINE_STATS,
  type RouteKey,
} from "../../data/agency";
import { HeroHighlight } from "../ui/hero-highlight";
import { ContainerScroll } from "../ui/container-scroll-animation";
import { ShimmerButton } from "../ui/shimmer-button";
import { NumberTicker } from "../ui/number-ticker";
import { BorderBeam } from "../ui/border-beam";
import { HeroParallax, type ParallaxProduct } from "../ui/hero-parallax";
import { MacbookScroll } from "../ui/macbook-scroll";
import { Carousel, Card as AppleCarouselCard } from "../ui/apple-cards-carousel";
import { Timeline } from "../ui/timeline";
import { AnimatedTestimonials } from "../ui/animated-testimonials";
import { ScrollVelocityContainer, ScrollVelocityRow } from "../ui/scroll-based-velocity";
import { OrbitingCircles } from "../ui/orbiting-circles";
import { GlareCard } from "../ui/glare-card";
import { WobbleCard } from "../ui/wobble-card";
import { Globe3D } from "../ui/globe-3d";
import { InteractiveHoverButton } from "../ui/interactive-hover-button";
import GrowthCompareBlock from "../shared/GrowthCompareBlock";
import StudioVideoPlayer from "../interactive/StudioVideoPlayer";
import HeroIphoneStage from "../interactive/HeroIphoneStage";
import type { LightboxItem } from "../interactive/ReelLightbox";

interface HomeViewProps {
  onNavigate: (route: RouteKey) => void;
  onOpenLightbox: (item: LightboxItem) => void;
  onSelectPlan?: (planName: string) => void;
}

const HERO_ROTATING_WORDS = ["Ad Spend", "Local Clicks", "Traffic", "Viral Reels"];

const PARALLAX_SHOWCASE: ParallaxProduct[] = [
  ...CLIENT_PROOFS.map((p) => ({
    title: p.client,
    subtitle: `${p.location} · ${p.channel}`,
    metric: p.headlineMetric,
    link: "#/reviews",
    thumbnail: p.image,
  })),
  ...ALL_ORIGINAL_REELS.slice(0, 6).map((r) => ({
    title: r.title,
    subtitle: `${r.client} · ${r.location}`,
    metric: r.metric,
    link: "#/reviews",
    thumbnail: r.poster,
    videoSrc: r.src,
  })),
];

export default function HomeView({ onNavigate, onOpenLightbox, onSelectPlan }: HomeViewProps) {
  const [wordIdx, setWordIdx] = useState(0);
  const [monthlySpend, setMonthlySpend] = useState(60000);
  const [macTab, setMacTab] = useState<"reels" | "web" | "proof">("reels");

  useEffect(() => {
    const id = window.setInterval(() => {
      setWordIdx((prev) => (prev + 1) % HERO_ROTATING_WORDS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  const projectedRevenue = Math.round(monthlySpend * 4.8);
  const estimatedLeads = Math.round(monthlySpend / 220);

  const carouselCards = [
    {
      category: ACQUISITION_CHANNELS[0].category,
      title: `${ACQUISITION_CHANNELS[0].title} · ${ACQUISITION_CHANNELS[0].metric}`,
      src: CLIENT_PROOFS[0].image,
      content: (
        <div className="space-y-6 rounded-3xl bg-[#f5f5f7] p-6 md:p-10 text-[#1d1d1f]">
          <p className="text-base md:text-xl leading-relaxed text-[#424245]">
            {ACQUISITION_CHANNELS[0].desc}
          </p>
          <div className="grid gap-3 md:grid-cols-3">
            {ACQUISITION_CHANNELS[0].bullets.map((b) => (
              <div key={b} className="flex items-start gap-2.5 rounded-2xl bg-white p-4 shadow-sm">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-violet-700" />
                <span className="text-sm font-semibold">{b}</span>
              </div>
            ))}
          </div>
          <div className="overflow-hidden rounded-2xl border border-black/10 bg-white p-4">
            <img
              src={CLIENT_PROOFS[0].image}
              alt={CLIENT_PROOFS[0].client}
              className="mx-auto max-h-80 w-full rounded-xl object-contain"
            />
          </div>
          <button
            type="button"
            onClick={() => onNavigate("book")}
            className="inline-flex items-center gap-2 rounded-full bg-violet-700 px-6 py-3 text-sm font-semibold text-white"
          >
            Claim City Exclusivity for Instagram
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      ),
    },
    {
      category: ACQUISITION_CHANNELS[1].category,
      title: `${ACQUISITION_CHANNELS[1].title} · ${ACQUISITION_CHANNELS[1].metric}`,
      src: CLIENT_PROOFS[2].image,
      content: (
        <div className="space-y-6 rounded-3xl bg-[#f5f5f7] p-6 md:p-10 text-[#1d1d1f]">
          <p className="text-base md:text-xl leading-relaxed text-[#424245]">
            {ACQUISITION_CHANNELS[1].desc}
          </p>
          <div className="grid gap-3 md:grid-cols-3">
            {ACQUISITION_CHANNELS[1].bullets.map((b) => (
              <div key={b} className="flex items-start gap-2.5 rounded-2xl bg-white p-4 shadow-sm">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-violet-700" />
                <span className="text-sm font-semibold">{b}</span>
              </div>
            ))}
          </div>
          <div className="mx-auto w-[260px]">
            <StudioVideoPlayer
              src={ALL_ORIGINAL_REELS[0].src}
              poster={ALL_ORIGINAL_REELS[0].poster}
              badge="Verified Client Reel"
              title={ALL_ORIGINAL_REELS[0].title}
              autoPlay
            />
          </div>
        </div>
      ),
    },
    {
      category: CASE_STUDIES[0].code,
      title: `${CASE_STUDIES[0].title} · ${CASE_STUDIES[0].metric}`,
      src: CASE_STUDIES[0].image,
      content: (
        <div className="space-y-6 rounded-3xl bg-[#f5f5f7] p-6 md:p-10 text-[#1d1d1f]">
          <span className="inline-block rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-800">
            {CASE_STUDIES[0].metric} · {CASE_STUDIES[0].metricSub}
          </span>
          <p className="text-base leading-relaxed text-[#424245]">
            <strong className="text-[#1d1d1f]">Bottleneck:</strong> {CASE_STUDIES[0].problem}
          </p>
          <p className="text-base leading-relaxed text-[#424245]">
            <strong className="text-[#1d1d1f]">Engineered Solution:</strong> {CASE_STUDIES[0].solution}
          </p>
          <img
            src={CASE_STUDIES[0].image}
            alt={CASE_STUDIES[0].title}
            className="w-full rounded-2xl object-cover shadow-md"
          />
        </div>
      ),
    },
    {
      category: CASE_STUDIES[1].code,
      title: `${CASE_STUDIES[1].title} · ${CASE_STUDIES[1].metric}`,
      src: CASE_STUDIES[1].image,
      content: (
        <div className="space-y-6 rounded-3xl bg-[#f5f5f7] p-6 md:p-10 text-[#1d1d1f]">
          <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
            {CASE_STUDIES[1].metric} · {CASE_STUDIES[1].metricSub}
          </span>
          <p className="text-base leading-relaxed text-[#424245]">
            <strong className="text-[#1d1d1f]">Bottleneck:</strong> {CASE_STUDIES[1].problem}
          </p>
          <p className="text-base leading-relaxed text-[#424245]">
            <strong className="text-[#1d1d1f]">Engineered Solution:</strong> {CASE_STUDIES[1].solution}
          </p>
          <img
            src={CASE_STUDIES[1].image}
            alt={CASE_STUDIES[1].title}
            className="w-full rounded-2xl object-cover shadow-md"
          />
        </div>
      ),
    },
    {
      category: "Web & 3D Stack",
      title: "Bespoke Conversion Web Architecture · +40% Retention",
      src: FEATURED_WEB_DEMO.poster,
      content: (
        <div className="space-y-6 rounded-3xl bg-[#f5f5f7] p-6 md:p-10 text-[#1d1d1f]">
          <p className="text-base md:text-xl leading-relaxed text-[#424245]">
            {FEATURED_WEB_DEMO.subtitle}
          </p>
          <StudioVideoPlayer
            src={FEATURED_WEB_DEMO.src}
            poster={FEATURED_WEB_DEMO.poster}
            aspect="landscape"
            badge="Web Architecture · 1280×670"
            title={FEATURED_WEB_DEMO.title}
            autoPlay
            className="rounded-2xl"
          />
          <button
            type="button"
            onClick={() => onNavigate("services")}
            className="inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] px-6 py-3 text-sm font-semibold text-white"
          >
            Inspect All Plans &amp; Stack
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  const timelineEntries = [
    {
      badge: "Days 01 – 02 · Discovery & Audit",
      title: "Deep Audit & Strategy",
      subtitle: "Market teardown & exclusivity lock",
      content: (
        <div className="rounded-3xl border border-black/10 bg-[#fbfbfd] p-6 shadow-sm sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-violet-100 px-3 py-1 text-[11px] font-bold text-violet-800">
                  Competitor Ad Tear-Down
                </span>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800">
                  Strict City Exclusivity Lock
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#424245] sm:text-base">
                We audit every rupee currently leaking on boosted posts or slow portals, lock your niche against direct competitors across your Punjab city, and script high-conversion angles before filming begins.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-2xl border border-black/6 bg-white p-3.5">
                  <div className="text-xs font-bold text-[#1d1d1f]">Baseline Benchmarks</div>
                  <div className="mt-1 text-[11px] text-[#6e6e73]">CPA, Local Pack &amp; Reel Retention</div>
                </div>
                <div className="rounded-2xl border border-black/6 bg-white p-3.5">
                  <div className="text-xs font-bold text-violet-700">14-Day Roadmap</div>
                  <div className="mt-1 text-[11px] text-[#6e6e73]">Scripting + Funnel Architecture Signed Off</div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-white p-2 shadow-sm">
                <img
                  src={AGENCY_MEDIA.servicesHeroMain}
                  alt="Marketing Analytics & Audit"
                  className="aspect-[3/2] w-full rounded-xl object-cover"
                />
                <div className="flex items-center justify-between px-2 pt-2 text-[11px] font-semibold text-[#424245]">
                  <span>Attribution Telemetry Audit</span>
                  <span className="text-violet-700">Phase 01</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      badge: "Days 03 – 07 · Production & Code",
      title: "The Build: Web, Reels & Pixels",
      subtitle: "Zero cheap templates · On-site shoots",
      content: (
        <div className="rounded-3xl border border-black/10 bg-[#fbfbfd] p-6 shadow-sm sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-[11px] font-bold text-indigo-800">
                  Sub-Second React Web
                </span>
                <span className="rounded-full bg-fuchsia-100 px-3 py-1 text-[11px] font-bold text-fuchsia-800">
                  3s Thumb-Stop Vertical Reels
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#424245] sm:text-base">
                Our production unit directs on-location Hindi/Punjabi/English authority reels while engineering teams build custom React landing pages wired directly to Meta Pixel, Conversions API, Google Sheets, and instant WhatsApp alerts.
              </p>
              <button
                type="button"
                onClick={() => onNavigate("services")}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/12 bg-white px-4 py-2 text-xs font-semibold text-[#1d1d1f] transition hover:border-violet-600 hover:text-violet-700"
              >
                Explore Tech &amp; Plan Deliverables
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#0b0b0f] shadow-md">
                <StudioVideoPlayer
                  src={FEATURED_WEB_DEMO.src}
                  poster={FEATURED_WEB_DEMO.poster}
                  aspect="landscape"
                  badge="Bespoke Build Showcase"
                  title="Custom React & 3D Experience Engineering"
                  onExpand={() =>
                    onOpenLightbox({
                      title: FEATURED_WEB_DEMO.title,
                      subtitle: "Reach Forever Dev Studio",
                      metric: FEATURED_WEB_DEMO.metric,
                      videoSrc: FEATURED_WEB_DEMO.src,
                      imageSrc: FEATURED_WEB_DEMO.poster,
                      description: FEATURED_WEB_DEMO.subtitle,
                    })
                  }
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      badge: "Days 08 – 14 · Campaign Ignition",
      title: "Launch & 48-Hour Lead Velocity",
      subtitle: "First qualified inquiries within 48h",
      content: (
        <div className="rounded-3xl border border-black/10 bg-[#fbfbfd] p-6 shadow-sm sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800">
                  First Leads in 48 hrs
                </span>
                <span className="rounded-full bg-violet-100 px-3 py-1 text-[11px] font-bold text-violet-800">
                  -60% Lower Cost Per Lead
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#424245] sm:text-base">
                Hyper-local Meta campaigns and Google Search ads go live inside Day 14. Clients track real phone calls and pre-qualified WhatsApp conversations while weak creatives are killed daily in favor of top-ROAS hooks.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="overflow-hidden rounded-2xl border border-black/8 bg-white p-3">
                  <img
                    src={CASE_STUDIES[0].image}
                    alt={CASE_STUDIES[0].title}
                    className="aspect-[16/9] w-full rounded-xl object-cover"
                  />
                  <div className="mt-2 text-xs font-bold text-violet-700">{CASE_STUDIES[0].metric}</div>
                  <div className="text-[11px] text-[#424245]">Delhi NCR Dental Funnel</div>
                </div>
                <div className="overflow-hidden rounded-2xl border border-black/8 bg-white p-3">
                  <img
                    src={CASE_STUDIES[1].image}
                    alt={CASE_STUDIES[1].title}
                    className="aspect-[16/9] w-full rounded-xl object-cover"
                  />
                  <div className="mt-2 text-xs font-bold text-emerald-700">{CASE_STUDIES[1].metric}</div>
                  <div className="text-[11px] text-[#424245]">Punjab Luxury Real Estate</div>
                </div>
              </div>
            </div>
            <div className="mx-auto w-[210px] lg:col-span-5">
              <StudioVideoPlayer
                src={ALL_ORIGINAL_REELS[5].src}
                poster={ALL_ORIGINAL_REELS[5].poster}
                badge={ALL_ORIGINAL_REELS[5].metric}
                title={ALL_ORIGINAL_REELS[5].title}
                onExpand={() =>
                  onOpenLightbox({
                    title: ALL_ORIGINAL_REELS[5].title,
                    subtitle: `${ALL_ORIGINAL_REELS[5].client} · ${ALL_ORIGINAL_REELS[5].location}`,
                    metric: ALL_ORIGINAL_REELS[5].metric,
                    videoSrc: ALL_ORIGINAL_REELS[5].src,
                    imageSrc: ALL_ORIGINAL_REELS[5].poster,
                    description: ALL_ORIGINAL_REELS[5].summary,
                  })
                }
              />
            </div>
          </div>
        </div>
      ),
    },
    {
      badge: "Day 15+ · Compounding Dominance",
      title: "Report, Optimize & Compound",
      subtitle: "Verified 213K+ follower & ₹85L+ store scale",
      content: (
        <div className="rounded-3xl border border-black/10 bg-[#fbfbfd] p-6 shadow-sm sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-violet-100 px-3 py-1 text-[11px] font-bold text-violet-800">
                  4.8× – 10× Full-Funnel ROAS
                </span>
                <span className="rounded-full bg-[#f5f5f7] px-3 py-1 text-[11px] font-bold text-[#1d1d1f]">
                  100% Client Asset Ownership
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#424245] sm:text-base">
                Every winning creative scales effortlessly across Meta retargeting sequences and Google #1 Local Search — turning 950 followers into 228K+ verified community authority and flooding your store calendar month after month.
              </p>
              <div className="grid grid-cols-2 gap-3 rounded-2xl border border-black/8 bg-white p-3">
                <div>
                  <span className="text-[10px] font-bold uppercase text-rose-600">Day 01 Baseline</span>
                  <img
                    src={AGENCY_MEDIA.beforeProfileProof}
                    alt="Before 950 Followers"
                    className="mt-1 aspect-[1490/818] w-full rounded-lg object-contain bg-[#0b0b0f]"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-emerald-700">Scaled Proof</span>
                  <img
                    src={AGENCY_MEDIA.afterProfileProof}
                    alt="After 228K Followers"
                    className="mt-1 aspect-[1490/818] w-full rounded-lg object-contain bg-[#0b0b0f]"
                  />
                </div>
              </div>
            </div>
            <div className="mx-auto w-[210px] lg:col-span-5">
              <StudioVideoPlayer
                src={ALL_ORIGINAL_REELS[0].src}
                poster={ALL_ORIGINAL_REELS[0].poster}
                badge={ALL_ORIGINAL_REELS[0].metric}
                title={ALL_ORIGINAL_REELS[0].title}
                onExpand={() =>
                  onOpenLightbox({
                    title: ALL_ORIGINAL_REELS[0].title,
                    subtitle: `${ALL_ORIGINAL_REELS[0].client} · ${ALL_ORIGINAL_REELS[0].location}`,
                    metric: ALL_ORIGINAL_REELS[0].metric,
                    videoSrc: ALL_ORIGINAL_REELS[0].src,
                    imageSrc: ALL_ORIGINAL_REELS[0].poster,
                    description: ALL_ORIGINAL_REELS[0].summary,
                  })
                }
              />
            </div>
          </div>
        </div>
      ),
    },
  ];

  const testimonialsForStack = [
    {
      quote: FOUNDER_PROFILE.quote,
      name: FOUNDER_PROFILE.name,
      designation: FOUNDER_PROFILE.role,
      src: AGENCY_MEDIA.founderAnsh,
    },
    ...DEDUPED_REVIEWS.slice(0, 5).map((r, i) => ({
      quote: r.quote,
      name: `${r.name} — ${r.metric}`,
      designation: r.role,
      src: CLIENT_PROOFS[i % CLIENT_PROOFS.length].image,
    })),
  ];

  return (
    <div className="bg-[#fbfbfd] text-[#1d1d1f]">
      {/* BAND 1: Apple Keynote Hero + 3D Perspective ContainerScroll Cockpit */}
      <HeroHighlight containerClassName="pt-2 pb-6 md:pb-12">
        <div className="mx-auto max-w-7xl px-3 sm:px-6">
          <ContainerScroll
            titleComponent={
              <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/95 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700 shadow-xs">
                  <Sparkles className="h-3.5 w-3.5 text-violet-600" />
                  Punjab&apos;s #1 Digital Marketing Agency · Google &amp; Meta Specialists
                </span>

                <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#1d1d1f] sm:text-5xl md:text-6xl md:leading-[1.06]">
                  We turn{" "}
                  <span className="relative mx-1 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-violet-100 via-fuchsia-100 to-indigo-100 px-3 py-0.5 text-violet-800">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={HERO_ROTATING_WORDS[wordIdx]}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="inline-block whitespace-nowrap font-display-serif italic font-normal"
                      >
                        {HERO_ROTATING_WORDS[wordIdx]}
                      </motion.span>
                    </AnimatePresence>
                  </span>{" "}
                  <br className="hidden sm:block" />
                  into paying clients.
                </h1>

                <p className="mt-5 max-w-[42rem] text-base leading-relaxed text-[#424245] sm:text-lg">
                  Full-funnel Meta Ads, viral vertical reels, Google #1 SEO, and bespoke ultra-fast websites built to convert ₹1 into ₹5+ trackable pipeline within 14 days.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <ShimmerButton
                    onClick={() => onNavigate("book")}
                    background="linear-gradient(135deg, #6d28d9, #4f46e5)"
                    className="h-12 px-7 text-sm font-semibold shadow-[0_12px_32px_rgba(109,40,217,0.3)]"
                  >
                    <span className="flex items-center gap-2 text-white">
                      Start Growing Now
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </ShimmerButton>

                  <InteractiveHoverButton onClick={() => onNavigate("reviews")} className="h-12">
                    Watch All 16 Reels
                  </InteractiveHoverButton>
                </div>

                {/* Live Ticker Row */}
                <div className="mt-8 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { val: 320, start: 280, suffix: "+", lbl: HEADLINE_STATS[0].label },
                    { val: 10, start: 5, suffix: "×", lbl: HEADLINE_STATS[1].label },
                    { val: 60, start: 42, suffix: "%", lbl: HEADLINE_STATS[2].label },
                    { val: 14, start: 9, suffix: " Days", lbl: HEADLINE_STATS[3].label },
                  ].map((s) => (
                    <div
                      key={s.lbl}
                      className="rounded-2xl border border-black/8 bg-white/95 px-3 py-3 shadow-xs backdrop-blur-md"
                    >
                      <div className="text-2xl font-extrabold tracking-tight text-violet-700 sm:text-3xl">
                        <NumberTicker value={s.val} startValue={s.start} />
                        {s.suffix}
                      </div>
                      <div className="mt-0.5 text-[11px] font-medium text-[#6e6e73]">{s.lbl}</div>
                    </div>
                  ))}
                </div>
              </div>
            }
          >
            {/* Unclipped Responsive Apple Growth Command OS Window */}
            <div className="relative overflow-hidden rounded-[22px] border border-black/10 bg-white shadow-inner sm:rounded-[28px]">
              <BorderBeam size={280} duration={11} colorFrom="#7c3aed" colorTo="#4f46e5" />

              <div className="flex items-center justify-between border-b border-black/8 bg-[#f5f5f7] px-4 py-2.5 sm:px-6 sm:py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                  <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                  <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                </div>
                <div className="rounded-lg border border-black/8 bg-white px-4 py-1 text-[11px] font-semibold text-[#6e6e73] sm:px-8">
                  reachforever.com/growth-command-os
                </div>
                <div className="w-8 sm:w-12" />
              </div>

              <div className="grid grid-cols-1 items-center gap-6 bg-[#fbfbfd] p-4 sm:p-6 lg:grid-cols-12 lg:p-8">
                <div className="flex h-full flex-col justify-between gap-5 lg:col-span-7">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700">
                        Live Attribution Telemetry · Jalandhar HQ
                      </span>
                    </div>
                    <h2 className="mt-2 font-display-serif text-2xl italic font-bold text-[#1d1d1f] sm:text-3xl">
                      Reach Forever Growth Engine
                    </h2>
                    <p className="mt-1.5 text-sm text-[#424245]">
                      Synchronizing Meta Ads, Google #1 Local SEO, and viral vertical cinematography for category leaders.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {ENGINE_METRICS.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-2xl border border-black/8 bg-white p-3.5 shadow-xs sm:p-4"
                      >
                        <div className="text-xl font-extrabold text-violet-700 sm:text-2xl">
                          {m.value}
                        </div>
                        <div className="mt-0.5 text-[11px] font-medium text-[#6e6e73]">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-200 bg-violet-50/75 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={AGENCY_MEDIA.founderAnsh}
                        alt={FOUNDER_PROFILE.name}
                        className="h-10 w-10 rounded-full border border-violet-200 object-cover object-top"
                      />
                      <div>
                        <div className="text-xs font-bold text-[#1d1d1f]">
                          {FOUNDER_PROFILE.name} · {AGENCY_CONTACT.brand}
                        </div>
                        <div className="text-[11px] text-violet-700">
                          {FOUNDER_PROFILE.role} · 100% Client Asset Ownership
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate("services")}
                      className="rounded-full bg-[#1d1d1f] px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-700"
                    >
                      Explore Plans
                    </button>
                  </div>
                </div>

                <div className="flex justify-center lg:col-span-5">
                  <HeroIphoneStage
                    phoneClassName="w-[215px] sm:w-[235px]"
                    onExpand={(reel) =>
                      onOpenLightbox({
                        title: reel.title,
                        subtitle: `${reel.client} · ${reel.location} (${reel.platform})`,
                        metric: reel.metric,
                        videoSrc: reel.src,
                        imageSrc: reel.poster,
                        description: reel.summary,
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </ContainerScroll>
        </div>
      </HeroHighlight>

      {/* BAND 2: HeroParallax — 15 Uncropped Portrait Proofs & True-Thumbnail Reels */}
      <HeroParallax
        products={PARALLAX_SHOWCASE}
        onSelect={(product) =>
          onOpenLightbox({
            title: product.title,
            subtitle: product.subtitle,
            metric: product.metric,
            videoSrc: product.videoSrc,
            imageSrc: product.thumbnail,
          })
        }
      />

      {/* BAND 3: Unchopped 3D MacbookScroll — Hinged Aluminum Clamshell + Layered Screen Modes */}
      <section className="relative border-y border-black/6 bg-[#f5f5f7]">
        <MacbookScroll
          title={
            <div className="px-4">
              <span className="mb-3 inline-block rounded-full border border-violet-200 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-violet-700 shadow-xs">
                Zero Cheap Templates · 3D Growth OS
              </span>
              <div className="text-3xl font-bold tracking-tight text-[#1d1d1f] md:text-5xl">
                Scroll to open our Full-Funnel Engine.
              </div>
            </div>
          }
          showGradient={false}
          screenContent={
            <div className="relative flex h-full w-full flex-col justify-between bg-[#fbfbfd] p-3 text-[#1d1d1f]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/8 pb-1.5">
                <div className="flex items-center gap-1.5">
                  <img src={AGENCY_MEDIA.logoSmall} alt="RF" className="h-4 w-4 rounded-full" />
                  <span className="text-[10px] font-bold sm:text-[11px]">reachforever.com/growth-engine</span>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-black/5 p-0.5 text-[9px] font-bold">
                  {(
                    [
                      ["reels", "Reels Studio"],
                      ["web", "Web 3D"],
                      ["proof", "950 → 228K"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setMacTab(id)}
                      className={`cursor-pointer rounded-full px-2 py-0.5 transition ${
                        macTab === id ? "bg-[#1d1d1f] text-white" : "text-[#424245] hover:text-black"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {macTab === "reels" && (
                <div className="my-1.5 grid flex-1 grid-cols-12 items-center gap-3 overflow-hidden">
                  <div className="col-span-7 flex h-full flex-col justify-between rounded-xl border border-black/6 bg-white p-3 shadow-xs">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-violet-700">
                        Meta Ads + Storefront Reels
                      </div>
                      <h4 className="mt-1 text-xs font-bold leading-snug sm:text-sm">
                        Full-funnel conversion systems converting cold local traffic into booked appointments.
                      </h4>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-2 text-[10px]">
                      <div className="rounded-lg bg-[#f5f5f7] p-2 font-semibold">#1 Google Maps Pack</div>
                      <div className="rounded-lg bg-violet-50 p-2 font-semibold text-violet-800">
                        100% Client Ownership
                      </div>
                    </div>
                  </div>
                  <div className="col-span-5 flex h-full items-center justify-center">
                    <div className="w-[126px] aspect-[9/16]">
                      <StudioVideoPlayer
                        src={ALL_ORIGINAL_REELS[3].src}
                        poster={ALL_ORIGINAL_REELS[3].poster}
                        badge="Sisters"
                        autoPlay
                        compact
                        className="rounded-xl shadow-md"
                        onExpand={() =>
                          onOpenLightbox({
                            title: ALL_ORIGINAL_REELS[3].title,
                            subtitle: `${ALL_ORIGINAL_REELS[3].client} · ${ALL_ORIGINAL_REELS[3].location}`,
                            metric: ALL_ORIGINAL_REELS[3].metric,
                            videoSrc: ALL_ORIGINAL_REELS[3].src,
                            imageSrc: ALL_ORIGINAL_REELS[3].poster,
                            description: ALL_ORIGINAL_REELS[3].summary,
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              )}

              {macTab === "web" && (
                <div className="my-1.5 flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-black/8 bg-[#0b0b0f] p-2">
                  <div className="w-full max-w-[390px]">
                    <StudioVideoPlayer
                      src={FEATURED_WEB_DEMO.src}
                      poster={FEATURED_WEB_DEMO.poster}
                      aspect="landscape"
                      badge="1280×670 Web 3D"
                      autoPlay
                      compact
                      className="rounded-lg"
                      onExpand={() =>
                        onOpenLightbox({
                          title: FEATURED_WEB_DEMO.title,
                          subtitle: "Reach Forever Dev Studio",
                          metric: FEATURED_WEB_DEMO.metric,
                          videoSrc: FEATURED_WEB_DEMO.src,
                          imageSrc: FEATURED_WEB_DEMO.poster,
                          description: FEATURED_WEB_DEMO.subtitle,
                        })
                      }
                    />
                  </div>
                </div>
              )}

              {macTab === "proof" && (
                <div className="my-1.5 grid flex-1 grid-cols-2 items-center gap-2 overflow-hidden">
                  <div className="rounded-xl border border-rose-200 bg-white p-1.5">
                    <div className="mb-1 text-[9px] font-bold uppercase text-rose-600">
                      Before · 950 / 1,120 Followers
                    </div>
                    <img
                      src={AGENCY_MEDIA.beforeProfileProof}
                      alt="Before Proof"
                      className="aspect-[1490/818] w-full rounded-lg object-contain bg-[#0b0b0f]"
                    />
                  </div>
                  <div className="rounded-xl border border-emerald-200 bg-white p-1.5">
                    <div className="mb-1 text-[9px] font-bold uppercase text-emerald-700">
                      After · 228K &amp; 180K Followers
                    </div>
                    <img
                      src={AGENCY_MEDIA.afterProfileProof}
                      alt="After Proof"
                      className="aspect-[1490/818] w-full rounded-lg object-contain bg-[#0b0b0f]"
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between text-[10px] font-semibold text-[#6e6e73]">
                <span>Meta Pixel + Google Sheets CRM</span>
                <span>Strict City Exclusivity</span>
              </div>
            </div>
          }
          badge={
            <a
              href="#/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("services");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#1d1d1f] shadow"
            >
              <img src={AGENCY_MEDIA.logoSmall} alt="RF" className="h-3.5 w-3.5 rounded-full" />
              Engineered in Jalandhar
            </a>
          }
        />
      </section>

      {/* BAND 4: AppleCardsCarousel — Channels & CMS Case Studies */}
      <section className="bg-[#fbfbfd] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <span className="inline-block rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-violet-700">
            The Growth Ecosystem
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1d1d1f] md:text-5xl">
            Get to know our revenue systems.
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[#424245]">
            Tap any card to expand full campaign playbooks, real case studies, and uncropped local screenshots.
          </p>
        </div>

        <Carousel
          items={carouselCards.map((card, index) => (
            <AppleCarouselCard key={card.title} card={card} index={index} layout />
          ))}
        />
      </section>

      {/* BAND 5: Upgraded Timeline — Visual 14-Day Sprint with Live Video & Proofs */}
      <Timeline data={timelineEntries} />

      {/* BAND 6: Open-Source Orbiting Ecosystem + GlareCard + Interactive 3D Globe */}
      <section className="border-t border-black/8 bg-[#f5f5f7] py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 lg:grid-cols-12 lg:items-center">
          {/* MagicUI OrbitingCircles Hub */}
          <div className="lg:col-span-6">
            <div className="relative flex h-[430px] w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-black/8 bg-white p-6 shadow-sm">
              <div className="pointer-events-none z-20 flex flex-col items-center rounded-2xl border border-violet-200 bg-white/95 px-3.5 py-2 shadow-lg backdrop-blur">
                <img
                  src={AGENCY_MEDIA.logoSmall}
                  alt="Reach Forever Core"
                  className="h-9 w-9 rounded-full border border-black/10"
                />
                <span className="mt-1 text-[10px] font-extrabold uppercase tracking-wider text-violet-700">
                  Growth Hub
                </span>
              </div>

              <OrbitingCircles iconSize={38} radius={106} duration={18}>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white shadow-md">
                  <Instagram className="h-4 w-4 text-fuchsia-600" />
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white shadow-md">
                  <Layers className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white shadow-md">
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                </div>
              </OrbitingCircles>

              <OrbitingCircles iconSize={42} radius={164} reverse duration={26}>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white shadow-md">
                  <Globe2 className="h-4 w-4 text-violet-700" />
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white shadow-md">
                  <Code2 className="h-4 w-4 text-indigo-700" />
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white shadow-md">
                  <Film className="h-4 w-4 text-rose-600" />
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white shadow-md">
                  <TrendingUp className="h-4 w-4 text-emerald-700" />
                </div>
              </OrbitingCircles>

              <div className="pointer-events-none absolute bottom-4 inset-x-0 text-center text-xs font-semibold text-[#6e6e73]">
                Meta Ads · Google #1 SEO · Reels · Bespoke React · WhatsApp CRM
              </div>
            </div>
          </div>

          {/* 3D Cobe Globe + GlareCard Highlight */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
            <div className="flex flex-col justify-between rounded-3xl border border-black/8 bg-white p-6 shadow-sm">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-violet-700">
                  Interactive 3D Globe
                </span>
                <h3 className="mt-2 text-xl font-bold text-[#1d1d1f]">
                  Punjab HQ to Global NRI Buyers
                </h3>
                <p className="mt-1 text-xs text-[#424245]">
                  Drag the 3D globe covering Jalandhar, Amritsar, Ludhiana, Chandigarh, Dubai, London &amp; Toronto.
                </p>
              </div>
              <Globe3D className="mt-2 max-w-[240px]" />
            </div>

            <GlareCard className="flex flex-col justify-between p-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-violet-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified Case Ledger
                </span>
                <div className="mt-4 text-4xl font-extrabold tracking-tight text-white">₹85L+</div>
                <div className="text-xs font-medium text-neutral-300">
                  Documented Client Pipeline Generated
                </div>
              </div>
              <div className="space-y-2.5 pt-6 text-xs text-neutral-200">
                <div className="rounded-xl bg-white/10 px-3 py-2">
                  +450% Dental Implants · Delhi NCR
                </div>
                <div className="rounded-xl bg-white/10 px-3 py-2">
                  ₹3.2 Cr Real Estate · Punjab
                </div>
                <div className="rounded-xl bg-white/10 px-3 py-2">
                  228K IG Scale · Tarn Taran &amp; Amritsar
                </div>
              </div>
            </GlareCard>
          </div>
        </div>
      </section>

      {/* BAND 7: Growth Plans By Tier — Clear Actionable Packages */}
      <section className="border-t border-black/8 bg-white py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-violet-700">
                Engineered Growth Plans
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1d1d1f] md:text-5xl">
                Every deliverable mapped cleanly by plan.
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#424245] sm:text-base">
                Zero hidden lock-ins, 100% client code and asset ownership, and strict city-level competitor exclusivity.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("services")}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/12 bg-[#fbfbfd] px-5 py-2.5 text-sm font-semibold text-[#1d1d1f] transition hover:border-violet-600"
            >
              Inspect ROI &amp; Tech Stack
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {GROWTH_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-8 ${
                  plan.highlight
                    ? "border-violet-400 bg-gradient-to-b from-violet-50/60 via-white to-white shadow-xl"
                    : "border-black/10 bg-[#fbfbfd] shadow-sm"
                }`}
              >
                {plan.highlight && (
                  <BorderBeam size={240} duration={8} colorFrom="#7c3aed" colorTo="#4f46e5" />
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                        plan.highlight
                          ? "bg-violet-700 text-white"
                          : "bg-white border border-black/10 text-violet-700"
                      }`}
                    >
                      {plan.badge}
                    </span>
                    <span className="text-[11px] font-semibold text-[#6e6e73]">{plan.cadence}</span>
                  </div>

                  <h3 className="mt-4 text-2xl font-bold text-[#1d1d1f]">{plan.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#424245]">{plan.tagline}</p>

                  <div className="mt-4 rounded-2xl bg-black/[0.03] px-3.5 py-2.5 text-xs font-medium text-[#424245]">
                    <strong className="text-[#1d1d1f]">Best for:</strong> {plan.idealFor}
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {plan.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-xs font-medium text-[#1d1d1f] sm:text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-black/8 pt-5">
                  <div className="mb-4 flex flex-wrap gap-2">
                    {plan.outcomes.map((out) => (
                      <span
                        key={out}
                        className="rounded-lg bg-violet-50 px-2.5 py-1 text-[11px] font-bold text-violet-800"
                      >
                        {out}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => (onSelectPlan ? onSelectPlan(plan.name) : onNavigate("book"))}
                    className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition ${
                      plan.highlight
                        ? "bg-gradient-to-r from-violet-700 to-indigo-600 text-white shadow-md hover:brightness-110"
                        : "bg-[#1d1d1f] text-white hover:bg-violet-700"
                    }`}
                  >
                    Book With {plan.name.split(" ")[0]} Plan
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 8: True Before/After Profile Compare + ROI Estimator + Testimonials */}
      <section className="border-t border-black/8 bg-[#f5f5f7] py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="inline-block rounded-full border border-violet-200 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-violet-700">
                  Real Client Before vs. After
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1d1d1f]">
                  Slide across genuine profile transformations.
                </h2>
              </div>

              <GrowthCompareBlock />

              {/* Compact Interactive ROI Projector */}
              <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#1d1d1f]">
                    <TrendingUp className="h-4 w-4 text-violet-700" />
                    Monthly Ad Spend ROI Projector
                  </div>
                  <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700">
                    Based on 4.8× Avg ROAS
                  </span>
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-xs font-semibold text-[#6e6e73]">
                    <span>Ad Budget: ₹{monthlySpend.toLocaleString("en-IN")}/mo</span>
                    <span className="text-violet-700">~{estimatedLeads} Qualified Leads</span>
                  </div>
                  <input
                    type="range"
                    min={15000}
                    max={250000}
                    step={5000}
                    value={monthlySpend}
                    onChange={(e) => setMonthlySpend(Number(e.target.value))}
                    aria-label="Monthly ad spend projector"
                    className="mt-2 h-2 w-full cursor-pointer accent-violet-700"
                  />
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#f5f5f7] px-4 py-3">
                    <span className="text-xs font-medium text-[#424245]">
                      Projected Gross Monthly Return
                    </span>
                    <span className="text-xl font-extrabold text-[#1d1d1f]">
                      ₹{projectedRevenue.toLocaleString("en-IN")}+
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-black/8 bg-white p-4 shadow-sm sm:p-6">
                <div className="px-4 pt-4">
                  <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">
                    Client Stories &amp; Founder Word
                  </span>
                  <h2 className="mt-2 text-2xl font-bold text-[#1d1d1f] sm:text-3xl">
                    Real voices across Punjab.
                  </h2>
                </div>
                <AnimatedTestimonials testimonials={testimonialsForStack} autoplay />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 9: ScrollBasedVelocity Marquee + Tactile WobbleCard Final Keynote CTA */}
      <section className="overflow-x-clip border-t border-black/8 bg-white py-14">
        <ScrollVelocityContainer className="text-2xl font-extrabold uppercase tracking-[0.16em] text-[#d2d2d7] sm:text-4xl">
          <ScrollVelocityRow baseVelocity={3} direction={1}>
            JALANDHAR · PHAGWARA · AMRITSAR · LUDHIANA · CHANDIGARH · MOHALI · PATIALA · REACH FOREVER ·
          </ScrollVelocityRow>
        </ScrollVelocityContainer>

        <div className="mx-auto mt-14 max-w-5xl px-5">
          <WobbleCard containerClassName="bg-gradient-to-br from-[#161326] via-[#1d1d1f] to-[#2e1065] text-white">
            <div className="text-center">
              <span className="inline-block rounded-full bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-violet-200">
                Strictly 3 New Brands Per Month
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl">
                Ready to lock competitors out of your city?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-neutral-300 md:text-base">
                Book your direct 15-minute growth audit synced directly to Ansh Khatri&apos;s desk or explore all 16 original client reels before deciding.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate("book")}
                  className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 px-7 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
                >
                  Book Strategy Consultancy
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href={AGENCY_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-6 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Instant Audit
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate("reviews")}
                  className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <Play className="h-4 w-4" />
                  Explore All 16 Reels
                </button>
              </div>
            </div>
          </WobbleCard>
        </div>
      </section>
    </div>
  );
}
