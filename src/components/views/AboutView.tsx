import { ArrowUpRight, Award, Layers, ShieldCheck } from "lucide-react";
import {
  ABOUT_DATA,
  AGENCY_CONTACT,
  AGENCY_MEDIA,
  CASE_STUDIES,
  FOUNDER_PROFILE,
  STUDIO_COLLECTIVE,
  type RouteKey,
} from "../../data/agency";
import { CardBody, CardContainer, CardItem } from "../ui/3d-card";
import { HeroHighlight } from "../ui/hero-highlight";
import { KineticManifesto } from "../ui/kinetic-manifesto";
import WorldMap from "../ui/world-map";
import { StickyScroll } from "../ui/sticky-scroll-reveal";

interface AboutViewProps {
  onNavigate: (route: RouteKey) => void;
}

export default function AboutView({ onNavigate }: AboutViewProps) {
  const stickyStoryContent = [
    {
      title: "01 · Zero-Lock-In Client Ownership",
      description:
        "Most agencies hold domains, ad accounts, or creative assets hostage. At Reach Forever, every ad account, Meta Pixel, Google Business Profile, and React repo sits 100% under your name.",
      content: (
        <div className="flex h-full w-full flex-col justify-between p-6 text-white">
          <span className="inline-block w-fit rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
            Asset Sovereignty
          </span>
          <div>
            <div className="text-4xl font-black">100%</div>
            <div className="mt-1 text-sm font-medium text-white/90">
              Code, Pixel &amp; Ad Account Ownership
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "02 · Strict City Exclusivity Rule",
      description:
        "We refuse to pit client budgets against each other. Once your business partners with us inside your city & vertical, we close that local slot to every direct competitor.",
      content: (
        <div className="flex h-full w-full flex-col justify-between p-6 text-white">
          <span className="inline-block w-fit rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
            Territory Shield
          </span>
          <div>
            <div className="text-4xl font-black">1 : 1</div>
            <div className="mt-1 text-sm font-medium text-white/90">
              One Category Partner Per City
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "03 · Viral Cinema Meets Engineered Code",
      description:
        "Shooting high-retention reels without a fast landing funnel burns reach. Our studio shoots 9:16 stories in-house and deploys custom 0.6s React funnels that convert cold viewers on WhatsApp.",
      content: (
        <div className="flex h-full w-full flex-col justify-between p-6 text-white">
          <span className="inline-block w-fit rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
            Full-Stack Studio
          </span>
          <div>
            <div className="text-4xl font-black">0.6s</div>
            <div className="mt-1 text-sm font-medium text-white/90">
              In-House React &amp; Reel Production
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "04 · 14-Day Sprint Accountability",
      description:
        "Month-to-month partnership without bloated multi-month retainers. Week 1 builds & films; Week 2 launches live campaigns directly into your sheet and Gmail desk.",
      content: (
        <div className="flex h-full w-full flex-col justify-between p-6 text-white">
          <span className="inline-block w-fit rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
            Rapid Execution
          </span>
          <div>
            <div className="text-4xl font-black">14 Days</div>
            <div className="mt-1 text-sm font-medium text-white/90">
              Kickoff to Live Lead Pipeline
            </div>
          </div>
        </div>
      ),
    },
  ];

  const worldRoutes = [
    {
      start: { lat: 31.326, lng: 75.576, label: "Jalandhar HQ" },
      end: { lat: 30.733, lng: 76.779, label: "Chandigarh" },
    },
    {
      start: { lat: 31.326, lng: 75.576, label: "Jalandhar HQ" },
      end: { lat: 28.613, lng: 77.209, label: "Delhi NCR" },
    },
    {
      start: { lat: 31.326, lng: 75.576, label: "Jalandhar HQ" },
      end: { lat: 19.076, lng: 72.877, label: "Mumbai" },
    },
    {
      start: { lat: 31.326, lng: 75.576, label: "Jalandhar HQ" },
      end: { lat: 25.204, lng: 55.27, label: "Dubai" },
    },
    {
      start: { lat: 31.326, lng: 75.576, label: "Jalandhar HQ" },
      end: { lat: 51.507, lng: -0.127, label: "London" },
    },
    {
      start: { lat: 31.326, lng: 75.576, label: "Jalandhar HQ" },
      end: { lat: 43.653, lng: -79.383, label: "Toronto" },
    },
  ];

  return (
    <div className="bg-[#fbfbfd] text-[#1d1d1f]">
      {/* Story Hero */}
      <HeroHighlight containerClassName="pt-32 pb-14 px-5">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-full border border-violet-200 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-violet-700 shadow-xs">
            Built in Jalandhar · Scaling Category Leaders
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#1d1d1f] sm:text-6xl">
            We don&apos;t just run ads;{" "}
            <span className="inline-block rounded-xl bg-gradient-to-r from-violet-100 to-indigo-100 px-3 py-0.5 font-display-serif italic font-normal text-violet-800">
              we engineer growth.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#424245] sm:text-lg">
            {ABOUT_DATA.intro}
          </p>
        </div>
      </HeroHighlight>

      {/* Scroll-Scrubbed Kinetic Philosophy Manifesto (GSAP ScrollTrigger) */}
      <section className="mx-auto max-w-5xl px-5 pb-12">
        <div className="rounded-3xl border border-black/8 bg-white p-7 shadow-sm sm:p-10">
          <span className="mb-4 block text-xs font-bold uppercase tracking-[0.16em] text-violet-700">
            Agency Operating Philosophy
          </span>
          <KineticManifesto
            text="Local businesses deserve engineering-grade marketing — not random boosted posts, rented templates, or vanity follower counts. Every reel, ad click, and website interaction we ship is built to compound predictable store and pipeline revenue."
            accentWords={["engineering-grade", "compound", "predictable", "revenue."]}
          />
        </div>
      </section>

      {/* Leadership & Collective 3D Cards */}
      <section className="mx-auto max-w-6xl px-5 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Founder 3D Card */}
          <CardContainer containerClassName="py-2 w-full" className="w-full">
            <CardBody className="h-auto w-full rounded-3xl border border-black/10 bg-white p-7 shadow-xl">
              <div className="flex items-center gap-4">
                <CardItem translateZ={40} className="shrink-0">
                  <img
                    src={AGENCY_MEDIA.founderAnsh}
                    alt={FOUNDER_PROFILE.name}
                    className="h-24 w-24 shrink-0 rounded-2xl border border-violet-200 object-cover object-top shadow-sm"
                  />
                </CardItem>
                <div>
                  <CardItem translateZ={30}>
                    <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-violet-700">
                      <Award className="h-3.5 w-3.5" />
                      {FOUNDER_PROFILE.role}
                    </span>
                  </CardItem>
                  <CardItem translateZ={50}>
                    <h2 className="mt-2 text-2xl font-bold text-[#1d1d1f]">
                      {FOUNDER_PROFILE.name}
                    </h2>
                  </CardItem>
                </div>
              </div>

              <CardItem translateZ={25} className="mt-5 w-full">
                <blockquote className="rounded-2xl border-l-4 border-violet-700 bg-[#f5f5f7] px-4 py-3 text-sm italic font-medium text-[#1d1d1f]">
                  &ldquo;{FOUNDER_PROFILE.quote}&rdquo;
                </blockquote>
              </CardItem>

              <CardItem translateZ={20} className="mt-4">
                <p className="text-sm leading-relaxed text-[#424245]">{FOUNDER_PROFILE.bio}</p>
              </CardItem>

              <CardItem translateZ={35} className="mt-6 grid w-full grid-cols-3 gap-3">
                {FOUNDER_PROFILE.stats.map((s) => (
                  <div key={s.label} className="rounded-2xl bg-[#f5f5f7] p-3 text-center">
                    <div className="text-lg font-extrabold text-violet-700">{s.value}</div>
                    <div className="text-[11px] font-medium text-[#6e6e73]">{s.label}</div>
                  </div>
                ))}
              </CardItem>
            </CardBody>
          </CardContainer>

          {/* Studio Execution Collective 3D Card */}
          <CardContainer containerClassName="py-2 w-full" className="w-full">
            <CardBody className="flex h-full w-full flex-col justify-between rounded-3xl border border-black/10 bg-white p-7 shadow-xl">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <CardItem translateZ={30}>
                      <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                        <Layers className="h-3.5 w-3.5" />
                        {STUDIO_COLLECTIVE.badge}
                      </span>
                    </CardItem>
                    <CardItem translateZ={50}>
                      <h2 className="mt-2 text-2xl font-bold text-[#1d1d1f]">
                        {STUDIO_COLLECTIVE.title}
                      </h2>
                    </CardItem>
                  </div>
                  <CardItem translateZ={40}>
                    <img
                      src={AGENCY_MEDIA.logoSmall}
                      alt="Reach Forever Studio"
                      className="h-14 w-14 rounded-2xl border border-black/10 bg-white p-1"
                    />
                  </CardItem>
                </div>

                <CardItem translateZ={25} className="mt-5">
                  <p className="text-sm leading-relaxed text-[#424245]">
                    {STUDIO_COLLECTIVE.desc}
                  </p>
                </CardItem>

                <CardItem translateZ={30} className="mt-5 space-y-2.5">
                  {STUDIO_COLLECTIVE.capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="rounded-2xl bg-[#f5f5f7] px-4 py-3 text-xs font-semibold text-[#1d1d1f]"
                    >
                      ✓ {cap}
                    </div>
                  ))}
                </CardItem>
              </div>

              <CardItem translateZ={40} className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate("book")}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-violet-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-800"
                >
                  Book Growth Consultancy
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href={AGENCY_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/12 px-5 py-2.5 text-sm font-semibold text-[#1d1d1f]"
                >
                  WhatsApp Desk
                </a>
              </CardItem>
            </CardBody>
          </CardContainer>
        </div>
      </section>

      {/* About-Exclusive WorldMap Network Arcs (Jalandhar HQ -> National & NRI Hubs) */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
                Connected Campaign Network
              </span>
              <h2 className="text-2xl font-bold text-[#1d1d1f] sm:text-4xl">
                Punjab Stronghold, Connected to National &amp; NRI Buyer Markets.
              </h2>
              <p className="text-sm leading-relaxed text-[#424245]">
                Headquartered in Jalandhar serving {AGENCY_CONTACT.regions.join(", ")} alongside campaigns spanning Delhi NCR, Mumbai, Dubai, London &amp; Toronto.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-800">
              <ShieldCheck className="h-4 w-4" />
              Strict City Exclusivity Active
            </span>
          </div>
          <WorldMap dots={worldRoutes} lineColor="#6d28d9" />
        </div>
      </section>

      {/* Sticky Scroll Storytelling Stage */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="mb-6 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
            Interactive Scroll Standard
          </span>
          <h2 className="mt-1 text-3xl font-bold text-[#1d1d1f]">
            Inside the Reach Forever Operating Charter
          </h2>
        </div>
        <StickyScroll content={stickyStoryContent} />
      </section>

      {/* Vision, Mission, Editorial Principles & Case Showcase */}
      <section className="border-t border-black/8 bg-[#f5f5f7] py-16">
        <div className="mx-auto max-w-6xl space-y-12 px-5">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-black/8 bg-white p-7 shadow-xs">
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
                Our Vision
              </span>
              <p className="mt-3 text-base leading-relaxed text-[#424245]">{ABOUT_DATA.vision}</p>
            </div>
            <div className="rounded-3xl border border-black/8 bg-white p-7 shadow-xs">
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
                Our Mission
              </span>
              <p className="mt-3 text-base leading-relaxed text-[#424245]">{ABOUT_DATA.mission}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ABOUT_DATA.pillars.map((p) => (
              <div
                key={p.num}
                className="relative overflow-hidden rounded-3xl border border-black/8 bg-white p-7 shadow-xs"
              >
                <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-violet-700">
                  Principle {p.num}
                </span>
                <h3 className="mt-2 text-xl font-bold text-[#1d1d1f]">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#424245]">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CASE_STUDIES.map((cs) => (
              <div
                key={cs.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-black/8 bg-white p-5 shadow-xs transition hover:shadow-lg"
              >
                <div>
                  <img
                    src={cs.image}
                    alt={cs.title}
                    className="aspect-[16/9] w-full rounded-2xl object-cover"
                  />
                  <span className="mt-4 inline-block rounded-full bg-violet-50 px-3 py-1 text-[10px] font-bold uppercase text-violet-700">
                    {cs.code} · {cs.metric} · {cs.city}
                  </span>
                  <h4 className="mt-2 text-lg font-bold text-[#1d1d1f]">{cs.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#424245] sm:text-sm">
                    {cs.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
