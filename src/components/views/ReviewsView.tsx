import { useState } from "react";
import { ArrowUpRight, Award, CheckCircle2, Layers, ShieldCheck, Star } from "lucide-react";
import {
  AGENCY_MEDIA,
  ALL_ORIGINAL_REELS,
  CASE_STUDIES,
  CLIENT_PROOFS,
  DEDUPED_REVIEWS,
  FEATURED_WEB_DEMO,
  type RouteKey,
} from "../../data/agency";

const REEL_CATEGORIES = [
  "All Reels (16)",
  "Client Transformation",
  "Creative Studio",
  "Web & App Build",
  "Case Study",
] as const;
import type { LightboxItem } from "../interactive/ReelLightbox";
import StudioVideoPlayer from "../interactive/StudioVideoPlayer";
import { HeroHighlight } from "../ui/hero-highlight";
import { Marquee } from "../ui/marquee";
import { FocusCards } from "../ui/focus-cards";
import { CardStack } from "../ui/card-stack";
import { Safari } from "../ui/safari";

interface ReviewsViewProps {
  onNavigate: (route: RouteKey) => void;
  onOpenLightbox: (item: LightboxItem) => void;
}

export default function ReviewsView({ onNavigate, onOpenLightbox }: ReviewsViewProps) {
  const [reelFilter, setReelFilter] = useState<string>("All Reels (16)");
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);

  const filteredReels =
    reelFilter === "All Reels (16)"
      ? ALL_ORIGINAL_REELS
      : ALL_ORIGINAL_REELS.filter((r) => r.category === reelFilter);

  const deckItems = DEDUPED_REVIEWS.slice(0, 6).map((rev, idx) => ({
    id: rev.name,
    name: rev.name,
    designation: rev.role,
    metric: rev.metric,
    content: rev.quote,
    avatar: idx === 0 ? AGENCY_MEDIA.founderAnsh : CLIENT_PROOFS[idx % CLIENT_PROOFS.length].image,
  }));

  const firstRowReviews = DEDUPED_REVIEWS.slice(0, 6);
  const secondRowReviews = DEDUPED_REVIEWS.slice(6);
  const selectedCase = CASE_STUDIES[activeCaseIdx] || CASE_STUDIES[0];

  return (
    <div className="bg-[#fbfbfd] text-[#1d1d1f]">
      <HeroHighlight containerClassName="pt-32 pb-12 px-5">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-full border border-violet-200 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-violet-700 shadow-xs">
            4.9★ Across 320+ Punjab &amp; National Clients
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#1d1d1f] sm:text-6xl">
            16 Original Reels &amp;{" "}
            <span className="inline-block rounded-xl bg-gradient-to-r from-violet-100 to-indigo-100 px-3 py-0.5 font-display-serif italic font-normal text-violet-800">
              Verified Social Proof.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#424245] sm:text-lg">
            Every video uses its real extracted thumbnail, uncropped native aspect ratio (9:16 portrait or 1280×670 widescreen), and instant local playback with Mute/Unmute audio.
          </p>
        </div>
      </HeroHighlight>

      {/* Reviews Scoreboard + Exclusive Aceternity 3D CardStack Deck */}
      <section className="mx-auto max-w-6xl px-5 pb-14">
        <div className="grid grid-cols-1 gap-10 rounded-3xl border border-black/8 bg-white p-5 shadow-sm sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-800">
              <Award className="h-3.5 w-3.5" />
              Verified Client Scoreboard
            </span>
            <div className="flex items-baseline gap-3">
              <span className="text-5xl font-black tracking-tight text-[#1d1d1f]">4.9</span>
              <div>
                <div className="flex gap-0.5 text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-500" />
                  ))}
                </div>
                <p className="mt-0.5 text-xs font-semibold text-[#6e6e73]">
                  320+ Verified Partner Businesses
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Avg ROAS", value: "4.8×" },
                { label: "Reel Views", value: "2.4M+" },
                { label: "Local #1 SEO", value: "98%" },
                { label: "Lock-In", value: "0 Days" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-black/6 bg-[#fbfbfd] p-3.5"
                >
                  <div className="text-xl font-extrabold text-violet-700">{stat.value}</div>
                  <div className="text-[11px] font-medium text-[#6e6e73]">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              All screenshots below are raw, uncropped Instagram &amp; Facebook captures.
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
                Interactive Proof Deck
              </span>
              <h2 className="mt-1 text-2xl font-bold text-[#1d1d1f] sm:text-3xl">
                Verified Business Owner Testimonials
              </h2>
              <p className="mt-1.5 text-sm text-[#424245]">
                Click or tap any card in the stack to cycle across our 6 flagship Punjab case reviews.
              </p>
            </div>
            <div className="pt-4">
              <CardStack items={deckItems} />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Native 1280x670 Landscape Web Showcase Inside Apple Safari Frame */}
      <section className="mx-auto max-w-6xl px-5 pb-14">
        <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                {FEATURED_WEB_DEMO.badge}
              </span>
              <h2 className="text-2xl font-bold text-[#1d1d1f] sm:text-3xl">
                {FEATURED_WEB_DEMO.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#424245]">
                {FEATURED_WEB_DEMO.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("book")}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1d1d1f] px-4 py-2 text-xs font-semibold text-white hover:bg-violet-700"
            >
              Build My Site Like This
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <Safari url="https://reachforever.com/engineering/web-showcase" className="w-full drop-shadow-xl">
            <div className="flex h-full w-full items-center justify-center bg-[#07070b] p-2 sm:p-4">
              <StudioVideoPlayer
                src={FEATURED_WEB_DEMO.src}
                poster={FEATURED_WEB_DEMO.poster}
                aspect="landscape"
                badge="1280×670 Full Frame"
                title={FEATURED_WEB_DEMO.title}
                className="w-full rounded-lg shadow-lg"
                onExpand={() =>
                  onOpenLightbox({
                    title: FEATURED_WEB_DEMO.title,
                    subtitle: FEATURED_WEB_DEMO.badge,
                    metric: "0.6s Load · React + 3D WebGL",
                    videoSrc: FEATURED_WEB_DEMO.src,
                    imageSrc: FEATURED_WEB_DEMO.poster,
                    description: FEATURED_WEB_DEMO.subtitle,
                  })
                }
              />
            </div>
          </Safari>
        </div>
      </section>

      {/* Interactive Flagship Case Explorer + Before/After Growth Compare */}
      <section className="border-t border-black/8 bg-white py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
                Deep Growth Case Studies
              </span>
              <h2 className="mt-1 text-3xl font-bold text-[#1d1d1f] sm:text-4xl">
                3 Flagship Punched-In Results Across Markets
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CASE_STUDIES.map((cs, idx) => (
                <button
                  key={cs.id}
                  type="button"
                  onClick={() => setActiveCaseIdx(idx)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    activeCaseIdx === idx
                      ? "bg-violet-700 text-white shadow-sm"
                      : "border border-black/10 bg-[#fbfbfd] text-[#424245] hover:border-violet-400"
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  {cs.code} · {cs.city}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-12 grid grid-cols-1 items-center gap-6 rounded-3xl border border-black/8 bg-[#fbfbfd] p-6 shadow-sm sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <img
                src={selectedCase.image}
                alt={selectedCase.title}
                className="aspect-[16/9] w-full rounded-2xl border border-black/8 object-cover shadow-md"
              />
            </div>
            <div className="space-y-3 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-violet-700 px-3 py-1 text-[11px] font-bold uppercase text-white">
                  {selectedCase.code} · {selectedCase.metric}
                </span>
                <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-800">
                  {selectedCase.metricSub}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-[#1d1d1f]">{selectedCase.title}</h3>
              <p className="text-sm leading-relaxed text-[#424245]">{selectedCase.solution}</p>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/8 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  City: {selectedCase.city} · Audited Result
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate("book")}
                  className="cursor-pointer rounded-full bg-[#1d1d1f] px-4 py-2 text-xs font-semibold text-white hover:bg-violet-700"
                >
                  Replicate This Strategy →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 16 Original Reels Theatre — Exact 9:16 Uncropped + Real Frame Thumbnails + Mute/Unmute */}
      <section className="border-y border-black/8 bg-[#f5f5f7] py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
                Full Uncropped Video Vault
              </span>
              <h2 className="mt-1 text-3xl font-bold text-[#1d1d1f]">
                All {ALL_ORIGINAL_REELS.length} Original Agency &amp; Client Reels
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {REEL_CATEGORIES.map((cat) => {
                const active = reelFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setReelFilter(cat)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-[#1d1d1f] text-white shadow-sm"
                        : "border border-black/10 bg-white text-[#424245] hover:text-[#1d1d1f]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredReels.map((reel, idx) => (
              <div
                key={reel.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-black/8 bg-white shadow-sm transition hover:shadow-xl"
              >
                <StudioVideoPlayer
                  src={reel.src}
                  poster={reel.poster}
                  badge={`#${reel.num} · ${reel.metric}`}
                  title={reel.title}
                  autoPlay={idx < 2}
                  onExpand={() =>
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
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-violet-700">
                      {reel.client} · {reel.location}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#424245]">{reel.summary}</p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-black/6 pt-3 text-xs font-semibold text-[#6e6e73]">
                    <span>{reel.category}</span>
                    <button
                      type="button"
                      onClick={() => onNavigate("book")}
                      className="cursor-pointer text-violet-700 hover:underline"
                    >
                      Scale Like This →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual-Row MagicUI Marquee (Exclusive to ReviewsView) */}
      <section className="bg-white py-16">
        <div className="mx-auto mb-8 max-w-6xl px-5 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
            Client Endorsements
          </span>
          <h2 className="mt-2 text-3xl font-bold text-[#1d1d1f]">
            What Business Owners Say About Reach Forever
          </h2>
        </div>

        <Marquee pauseOnHover className="[--duration:34s]">
          {firstRowReviews.map((rev) => (
            <div
              key={rev.name}
              className="w-80 rounded-2xl border border-black/8 bg-[#fbfbfd] p-5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5 text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-amber-500" />
                  ))}
                </div>
                <span className="rounded-full bg-violet-50 px-2.5 py-0.5 text-[10px] font-bold text-violet-700">
                  {rev.metric}
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#424245]">&ldquo;{rev.quote}&rdquo;</p>
              <div className="mt-4 text-xs font-bold text-[#1d1d1f]">{rev.name}</div>
              <div className="text-[11px] text-[#6e6e73]">{rev.role}</div>
            </div>
          ))}
        </Marquee>

        <Marquee reverse pauseOnHover className="mt-4 [--duration:36s]">
          {secondRowReviews.map((rev) => (
            <div
              key={rev.name}
              className="w-80 rounded-2xl border border-black/8 bg-[#fbfbfd] p-5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5 text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-amber-500" />
                  ))}
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                  {rev.metric}
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#424245]">&ldquo;{rev.quote}&rdquo;</p>
              <div className="mt-4 text-xs font-bold text-[#1d1d1f]">{rev.name}</div>
              <div className="text-[11px] text-[#6e6e73]">{rev.role}</div>
            </div>
          ))}
        </Marquee>
      </section>

      {/* All 9 Uncropped Full Profile Captures — FocusCards */}
      <section className="border-t border-black/8 bg-[#f5f5f7] px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
              All {CLIENT_PROOFS.length} Uncropped Full Profile Captures
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#1d1d1f]">
              Live Scaled Instagram &amp; Facebook Profiles
            </h2>
            <p className="mt-2 text-sm text-[#424245]">
              Shown in full portrait phone aspect ratios so every bio credit and follower count stays completely uncropped.
            </p>
          </div>
          <FocusCards
            cards={CLIENT_PROOFS.map((p) => ({
              title: `${p.client} — ${p.headlineMetric}`,
              subtitle: `${p.location} · ${p.secondaryMetric}`,
              src: p.image,
            }))}
            onSelect={(card) =>
              onOpenLightbox({
                title: card.title,
                subtitle: card.subtitle,
                imageSrc: card.src,
              })
            }
          />
        </div>
      </section>
    </div>
  );
}
