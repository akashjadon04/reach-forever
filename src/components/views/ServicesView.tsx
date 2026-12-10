import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Film,
  Layers,
  MapPin,
  MessageCircle,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  AGENCY_MEDIA,
  ENGINEERING_TABS,
  GROWTH_PLANS,
  SERVICE_FAQS,
  SERVICE_PILLARS,
  type RouteKey,
} from "../../data/agency";
import StudioVideoPlayer from "../interactive/StudioVideoPlayer";
import { HeroHighlight } from "../ui/hero-highlight";
import { BorderBeam } from "../ui/border-beam";
import { Tabs } from "../ui/tabs";
import { NumberTicker } from "../ui/number-ticker";
import { DisplayCards, type DisplayCardItem } from "../ui/display-cards";
import { AnimatedList } from "../ui/animated-list";
import { FeatureHoverGrid } from "../ui/feature-hover-grid";

gsap.registerPlugin(ScrollTrigger);

interface ServicesViewProps {
  onNavigate: (route: RouteKey) => void;
  onSelectPlan?: (planName: string) => void;
}

const LIVE_TELEMETRY_EVENTS = [
  {
    id: "ev-1",
    channel: "Meta Conversion API",
    detail: "High-intent catalog checkout attributed · +₹18,400 ROAS pulse",
    time: "12s ago",
    badge: "4.8× ROAS",
    color: "bg-blue-50 text-blue-700 border-blue-200",
    icon: <Layers className="h-4 w-4 text-blue-600" />,
  },
  {
    id: "ev-2",
    channel: "#1 Google Map Pack",
    detail: "Direct click-to-call from Model Town search · Jalandhar",
    time: "41s ago",
    badge: "Rank #1",
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: <MapPin className="h-4 w-4 text-emerald-600" />,
  },
  {
    id: "ev-3",
    channel: "Viral 9:16 Reel Engine",
    detail: "Showroom story crossed 1.2M organic views + 140 DMs",
    time: "2m ago",
    badge: "Viral Spike",
    color: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200",
    icon: <Film className="h-4 w-4 text-fuchsia-600" />,
  },
  {
    id: "ev-4",
    channel: "WhatsApp Sales Concierge",
    detail: "Pre-qualified buyer booked 15-min showroom visit · Amritsar",
    time: "4m ago",
    badge: "Auto-Synced",
    color: "bg-violet-50 text-violet-700 border-violet-200",
    icon: <MessageCircle className="h-4 w-4 text-violet-700" />,
  },
  {
    id: "ev-5",
    channel: "Bespoke React Architecture",
    detail: "Landing page loaded in 0.58s with zero render blocking",
    time: "6m ago",
    badge: "0.58s LCP",
    color: "bg-indigo-50 text-indigo-700 border-indigo-200",
    icon: <Code2 className="h-4 w-4 text-indigo-600" />,
  },
];

export default function ServicesView({ onNavigate, onSelectPlan }: ServicesViewProps) {
  const pillarsRef = useRef<HTMLDivElement>(null);
  const [adSpend, setAdSpend] = useState(50000);
  const [ticketSize, setTicketSize] = useState(12000);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeDeckChannel, setActiveDeckChannel] = useState("all");
  const [matrixFilter, setMatrixFilter] = useState<"all" | "dominance">("all");

  useEffect(() => {
    const el = pillarsRef.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          el.querySelectorAll(".rf-funnel-stage"),
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 82%", once: true },
          },
        );
      },
    );
    return () => mm.revert();
  }, []);

  const estClicks = Math.round(adSpend / 16);
  const estLeads = Math.round(adSpend / 210);
  const estDeals = Math.max(2, Math.round(estLeads * 0.12));
  const estRevenue = Math.max(adSpend * 4.8, estDeals * ticketSize);
  const roasMultiplier = (estRevenue / Math.max(1, adSpend)).toFixed(1);

  const displayDeckCards: DisplayCardItem[] = [
    {
      id: "meta",
      icon: <Layers className="size-4 text-blue-600" />,
      title: "Meta Conversion Ads",
      description: "Full-funnel dynamic creative testing built around 4.8× ROAS & pixel attribution.",
      date: "Stage 01 · Paid Scale",
      className:
        "[grid-area:stack] -translate-y-6 hover:-translate-y-12 before:pointer-events-none before:absolute before:inset-0 before:rounded-2xl before:bg-white/15 before:transition-opacity hover:before:opacity-0",
      onClick: () => setActiveDeckChannel("meta"),
    },
    {
      id: "reels",
      icon: <Film className="size-4 text-violet-700" />,
      title: "Viral 9:16 Reels Lab",
      description: "High-retention cinematography hitting 50K–1.8M views per campaign sprint.",
      date: "Stage 02 · Organic Authority",
      className:
        "[grid-area:stack] translate-x-3 translate-y-6 hover:-translate-y-4 before:pointer-events-none before:absolute before:inset-0 before:rounded-2xl before:bg-white/10 before:transition-opacity hover:before:opacity-0 sm:translate-x-8",
      onClick: () => setActiveDeckChannel("reels"),
    },
    {
      id: "seo",
      icon: <Code2 className="size-4 text-emerald-700" />,
      title: "React Web + #1 Maps SEO",
      description: "Sub-second custom websites wired straight to Google Sheet CRM & WhatsApp.",
      date: "Stage 03 · 100% Ownership",
      className: "[grid-area:stack] translate-x-6 translate-y-18 hover:translate-y-10 sm:translate-x-16",
      onClick: () => setActiveDeckChannel("seo"),
    },
  ];

  const orderedEngineeringTabs = [
    ENGINEERING_TABS[1],
    ENGINEERING_TABS[2],
    ENGINEERING_TABS[0],
  ];

  const tabItems = orderedEngineeringTabs.map((t) => ({
    title: t.title,
    value: t.id,
    content: (
      <div className="relative w-full overflow-hidden rounded-3xl border border-black/10 bg-white p-5 shadow-xl sm:p-8">
        <BorderBeam size={240} duration={9} colorFrom="#6d28d9" colorTo="#4f46e5" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-5">
            <span className="inline-block rounded-full bg-violet-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-violet-700">
              {t.title}
            </span>
            <h3 className="text-2xl font-bold text-[#1d1d1f]">{t.title}</h3>
            <p className="text-sm leading-relaxed text-[#424245] sm:text-base">{t.desc}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {t.stats.map((st) => (
                <span
                  key={st}
                  className="rounded-xl border border-black/8 bg-[#f5f5f7] px-3 py-2 text-xs font-bold text-[#1d1d1f]"
                >
                  {st}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigate("book")}
              className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1d1d1f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
            >
              Deploy This System
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#0b0b0f] shadow-lg">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#15151b] px-4 py-2 text-[11px] text-neutral-300">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                </div>
                <span className="font-medium">reachforever.com/systems/{t.id}</span>
                <span className="w-10" />
              </div>

              <div className="flex items-center justify-center bg-[#09090d] p-4">
                <div className={t.aspect === "landscape" ? "w-full max-w-[540px]" : "w-[225px]"}>
                  <StudioVideoPlayer
                    src={t.video}
                    poster={t.poster}
                    aspect={t.aspect}
                    badge={t.title}
                    autoPlay
                    className="rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  }));

  const hoverPillars = SERVICE_PILLARS.map((p, idx) => ({
    title: p.name,
    description: p.summary,
    badge: `${p.code} · ${p.stat}`,
    icon:
      idx === 0 ? (
        <Layers className="h-5 w-5" />
      ) : idx === 1 ? (
        <Film className="h-5 w-5" />
      ) : idx === 2 ? (
        <Sparkles className="h-5 w-5" />
      ) : idx === 3 ? (
        <TrendingUp className="h-5 w-5" />
      ) : idx === 4 ? (
        <Code2 className="h-5 w-5" />
      ) : (
        <MapPin className="h-5 w-5" />
      ),
  }));

  return (
    <div className="bg-[#fbfbfd] text-[#1d1d1f]">
      {/* Hero with 21st.dev DisplayCards Skewed 3D Stack */}
      <HeroHighlight containerClassName="pt-32 pb-16 px-5">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-4 text-center lg:col-span-7 lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-violet-700 shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Full-Funnel Revenue Stack
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-[#1d1d1f] sm:text-6xl">
              Every channel wired to{" "}
              <span className="inline-block rounded-xl bg-gradient-to-r from-violet-100 to-indigo-100 px-3 py-0.5 font-display-serif italic font-normal text-violet-800">
                one conversion engine.
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#424245] sm:text-lg lg:mx-0">
              We replace disconnected freelancers and random boosted posts with unified Meta performance ads, vertical reels, #1 Google local SEO, and zero-bloat web code.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2 lg:justify-start">
              <span className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-bold text-[#1d1d1f] shadow-2xs">
                Selected Layer: <span className="text-violet-700 uppercase">{activeDeckChannel}</span>
              </span>
              <button
                type="button"
                onClick={() => onNavigate("book")}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-violet-700 px-5 py-2 text-xs font-bold text-white shadow hover:bg-violet-800"
              >
                Lock Territory Slot
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center pb-14 pt-4 lg:col-span-5">
            <DisplayCards cards={displayDeckCards} />
          </div>
        </div>
      </HeroHighlight>

      {/* Growth Plans By Tier */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="mb-8 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
            Structured Service Plans
          </span>
          <h2 className="mt-1 text-3xl font-bold text-[#1d1d1f] sm:text-4xl">
            Choose Your Execution Tier
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {GROWTH_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 ${
                plan.highlight
                  ? "border-violet-400 bg-gradient-to-b from-violet-50/70 via-white to-white shadow-xl"
                  : "border-black/10 bg-white shadow-sm"
              }`}
            >
              {plan.highlight && (
                <BorderBeam size={240} duration={8} colorFrom="#7c3aed" colorTo="#4f46e5" />
              )}

              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                    plan.highlight
                      ? "bg-violet-700 text-white"
                      : "bg-[#f5f5f7] text-violet-700"
                  }`}
                >
                  {plan.badge}
                </span>
                <h3 className="mt-3 text-xl font-bold text-[#1d1d1f]">{plan.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#424245]">{plan.tagline}</p>

                <ul className="mt-5 space-y-2.5">
                  {plan.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs font-medium text-[#1d1d1f]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-black/8 pt-4">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {plan.outcomes.map((o) => (
                    <span
                      key={o}
                      className="rounded-lg bg-violet-50 px-2.5 py-1 text-[11px] font-bold text-violet-800"
                    >
                      {o}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => (onSelectPlan ? onSelectPlan(plan.name) : onNavigate("book"))}
                  className={`flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold transition ${
                    plan.highlight
                      ? "bg-gradient-to-r from-violet-700 to-indigo-600 text-white shadow"
                      : "bg-[#1d1d1f] text-white hover:bg-violet-700"
                  }`}
                >
                  Start {plan.name.split(" ")[0]} Plan
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services-Exclusive MagicUI AnimatedList Live Conversion Stream + Funnel Stage */}
      <section ref={pillarsRef} className="mx-auto max-w-6xl px-5 pb-16">
        <div className="grid grid-cols-1 gap-6 rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              <TrendingUp className="h-3.5 w-3.5" />
              Live Telemetry Simulation
            </span>
            <h2 className="text-2xl font-bold text-[#1d1d1f] sm:text-3xl">
              How Reach Forever Turns Attention Into Tracked Buyer Bookings.
            </h2>
            <p className="text-sm leading-relaxed text-[#424245]">
              Every view, Google Maps direction click, and Meta Pixel purchase feeds into one attribution sheet — zero vanity metrics or agency guesswork.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-1">
              {[
                { label: "01 · Capture", desc: "Reels + Meta Hook" },
                { label: "02 · Intent", desc: "#1 Local Map Pack" },
                { label: "03 · Convert", desc: "0.6s React Landing" },
                { label: "04 · Close", desc: "WhatsApp + CRM" },
              ].map((st) => (
                <div
                  key={st.label}
                  className="rf-funnel-stage rounded-2xl border border-black/8 bg-[#fbfbfd] p-3.5"
                >
                  <div className="text-xs font-extrabold text-violet-700">{st.label}</div>
                  <div className="mt-0.5 text-xs font-semibold text-[#1d1d1f]">{st.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-black/8 bg-[#f5f5f7] p-4 sm:p-5 lg:col-span-7">
            <div className="mb-3 flex items-center justify-between px-1 text-xs font-bold text-[#6e6e73]">
              <span>LIVE CAMPAIGN STREAM · PUNJAB &amp; NCR</span>
              <span className="inline-flex items-center gap-1 text-emerald-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                Active
              </span>
            </div>
            <AnimatedList delay={2200} visibleCount={4}>
              {LIVE_TELEMETRY_EVENTS.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-black/8 bg-white p-3.5 shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/8 bg-[#fbfbfd]">
                      {ev.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#1d1d1f]">{ev.channel}</span>
                        <span className="text-[11px] text-[#6e6e73]">· {ev.time}</span>
                      </div>
                      <p className="text-xs text-[#424245]">{ev.detail}</p>
                    </div>
                  </div>
                  <span
                    className={`hidden shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-bold sm:inline-block ${ev.color}`}
                  >
                    {ev.badge}
                  </span>
                </div>
              ))}
            </AnimatedList>
          </div>
        </div>
      </section>

      {/* Services Execution Matrix via Open-Source FeatureHoverGrid */}
      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
              6 Execution Pillars
            </span>
            <h2 className="mt-1 text-3xl font-bold text-[#1d1d1f]">What We Execute Under One Roof</h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("book")}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/12 bg-white px-4 py-2 text-xs font-semibold text-[#1d1d1f] hover:border-violet-400"
          >
            Schedule Full Audit
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <FeatureHoverGrid
          items={hoverPillars}
          colsClassName="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        />
      </section>

      {/* Aceternity Tabs Engineering Demos */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-8 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
            Interactive Engineering Inspector
          </span>
          <h2 className="mt-1 text-3xl font-bold text-[#1d1d1f] md:text-4xl">
            Inspect Real Client Systems Inside Live Mockups
          </h2>
        </div>
        <div className="flex w-full flex-col items-start justify-start">
          <Tabs
            tabs={tabItems}
            containerClassName="justify-center"
            activeTabClassName="bg-violet-700 text-white"
            contentClassName="mt-6"
          />
        </div>
      </section>

      {/* Studio Telemetry Cockpit Card */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-black/10 bg-gradient-to-r from-[#141224] via-[#1c1836] to-[#2e1065] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-violet-200">
              0.6s First Contentful Paint
            </span>
            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Live Pixel Attribution + Zero Agency Lock-In
            </h3>
            <p className="text-sm leading-relaxed text-neutral-300">
              Every ad account, Meta Pixel, CRM webhook, and custom React codebase stays 100% under your business name from Day 1 — engineered cleanly in-house.
            </p>
            <button
              type="button"
              onClick={() => onNavigate("documents")}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#1d1d1f] hover:bg-violet-100"
            >
              Inspect Ownership Dossiers (DOC-01–03)
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="lg:col-span-6">
            <img
              src={AGENCY_MEDIA.servicesHeroMain}
              alt="Reach Forever Analytics Cockpit"
              className="aspect-[3/2] w-full rounded-2xl border border-white/15 object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Interactive ROI Calculator + Compare */}
      <section className="border-t border-black/8 bg-[#f5f5f7] py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 lg:grid-cols-12">
          <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-violet-700">
              Revenue Forecasting Calculator
            </span>
            <h3 className="mt-2 text-2xl font-bold text-[#1d1d1f]">
              Estimate Your Monthly Growth Engine
            </h3>
            <div className="mt-6 space-y-5">
              <div>
                <div className="flex justify-between text-xs font-semibold text-[#424245]">
                  <span>Monthly Meta + Google Ad Spend</span>
                  <span className="font-bold text-violet-700">
                    ₹{adSpend.toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  type="range"
                  min={15000}
                  max={300000}
                  step={5000}
                  value={adSpend}
                  onChange={(e) => setAdSpend(Number(e.target.value))}
                  aria-label="Monthly ad spend"
                  className="mt-2 h-2 w-full cursor-pointer accent-violet-700"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-[#424245]">
                  <span>Average Client Ticket Value</span>
                  <span className="font-bold text-violet-700">
                    ₹{ticketSize.toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  type="range"
                  min={2000}
                  max={100000}
                  step={1000}
                  value={ticketSize}
                  onChange={(e) => setTicketSize(Number(e.target.value))}
                  aria-label="Average customer ticket value"
                  className="mt-2 h-2 w-full cursor-pointer accent-violet-700"
                />
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl bg-[#f5f5f7] p-3.5 text-center">
                  <div className="text-xl font-extrabold text-[#1d1d1f]">
                    <NumberTicker value={estClicks} />
                  </div>
                  <div className="text-[11px] text-[#6e6e73]">Target Clicks</div>
                </div>
                <div className="rounded-2xl bg-[#f5f5f7] p-3.5 text-center">
                  <div className="text-xl font-extrabold text-violet-700">
                    <NumberTicker value={estLeads} />
                  </div>
                  <div className="text-[11px] text-[#6e6e73]">Qualified Leads</div>
                </div>
                <div className="rounded-2xl bg-[#f5f5f7] p-3.5 text-center">
                  <div className="text-xl font-extrabold text-emerald-700">{roasMultiplier}×</div>
                  <div className="text-[11px] text-[#6e6e73]">Projected ROAS</div>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl bg-violet-50 px-5 py-4">
                <span className="text-xs font-semibold text-violet-900">
                  Estimated Gross Monthly Pipeline
                </span>
                <span className="text-2xl font-extrabold text-violet-800">
                  ₹{estRevenue.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-violet-700">
                  Deliverables Scope Matrix
                </span>
                <h3 className="mt-1 text-2xl font-bold text-[#1d1d1f]">
                  Included Execution Architecture
                </h3>
              </div>
              <div className="flex gap-1.5 rounded-full bg-[#f5f5f7] p-1 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setMatrixFilter("all")}
                  className={`cursor-pointer rounded-full px-3 py-1 transition ${
                    matrixFilter === "all" ? "bg-[#1d1d1f] text-white" : "text-[#424245]"
                  }`}
                >
                  Full Stack
                </button>
                <button
                  type="button"
                  onClick={() => setMatrixFilter("dominance")}
                  className={`cursor-pointer rounded-full px-3 py-1 transition ${
                    matrixFilter === "dominance" ? "bg-violet-700 text-white" : "text-[#424245]"
                  }`}
                >
                  Most Popular
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              {[
                { name: "Meta Conversion API & Retargeting Matrix", scope: "All Plans", highlight: true },
                { name: "Weekly In-House 9:16 Reel Cinematography", scope: "12–25+ / mo", highlight: true },
                { name: "Google Local Map Pack #1 Authority SEO", scope: "Dominance+", highlight: false },
                { name: "Sub-0.6s Custom React Conversion Architecture", scope: "Enterprise", highlight: false },
                { name: "Direct Google Sheet CRM + Dual Gmail Sync", scope: "100% Owned", highlight: true },
                { name: "Strict City & Vertical Competitor Lockout", scope: "Guaranteed", highlight: true },
              ]
                .filter((row) => (matrixFilter === "all" ? true : row.highlight))
                .map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-black/6 bg-[#fbfbfd] px-4 py-3"
                  >
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-[#1d1d1f] sm:text-sm">
                      <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{row.name}</span>
                    </div>
                    <span className="shrink-0 rounded-full bg-violet-50 px-2.5 py-1 text-[10px] font-bold text-violet-700">
                      {row.scope}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-4xl px-5 py-16">
        <div className="mb-8 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
            Clear Answers
          </span>
          <h2 className="mt-2 text-3xl font-bold text-[#1d1d1f]">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-3">
          {SERVICE_FAQS.map((faq, idx) => {
            const open = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-2xl border border-black/8 bg-white shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between px-6 py-4 text-left text-base font-bold text-[#1d1d1f]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-violet-700 transition-transform ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {open && (
                  <div className="border-t border-black/6 px-6 pb-5 pt-3 text-sm leading-relaxed text-[#424245]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
