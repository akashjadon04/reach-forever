import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Lock,
  Printer,
  ShieldCheck,
  Sparkles,
  X,
  ZoomIn,
} from "lucide-react";
import {
  AGENCY_DOCUMENTS,
  AGENCY_MEDIA,
  CASE_STUDIES,
  CLIENT_PROOFS,
  type AgencyDocument,
  type RouteKey,
} from "../../data/agency";
import { HeroHighlight } from "../ui/hero-highlight";
import { CardBody, CardContainer, CardItem } from "../ui/3d-card";
import { Lens } from "../ui/lens";
import { BorderBeam } from "../ui/border-beam";
import { EvervaultCard } from "../ui/evervault-card";
import { Ripple } from "../ui/ripple";
import { Safari } from "../ui/safari";

gsap.registerPlugin(ScrollTrigger);

interface DocumentsViewProps {
  onNavigate: (route: RouteKey) => void;
}

type LensOption = {
  id: string;
  label: string;
  sub: string;
  src: string;
  credit: string;
};

export default function DocumentsView({ onNavigate }: DocumentsViewProps) {
  const [activeDoc, setActiveDoc] = useState<AgencyDocument | null>(null);
  const [inlineDocIdx, setInlineDocIdx] = useState(0);
  const [inspectIdx, setInspectIdx] = useState(0);

  const cardsWrapRef = useRef<HTMLDivElement>(null);

  const lensOptions: LensOption[] = [
    ...CLIENT_PROOFS.map((p) => ({
      id: p.id,
      label: p.client,
      sub: p.headlineMetric,
      src: p.image,
      credit: `${p.channel} · ${p.credit}`,
    })),
    {
      id: "ba-after",
      label: "Before vs After · 228K",
      sub: "950 → 228K & 1,120 → 180K",
      src: AGENCY_MEDIA.afterProfileProof,
      credit: "Direct Side-by-Side Profile Scale Proof",
    },
  ];

  useEffect(() => {
    if (!activeDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveDoc(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDoc]);

  useEffect(() => {
    const el = cardsWrapRef.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
      () => {
        const cards = el.querySelectorAll(".rf-doc-card");
        gsap.fromTo(
          cards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              once: true,
            },
          },
        );
      },
    );
    return () => mm.revert();
  }, []);

  const currentLens = lensOptions[inspectIdx] || lensOptions[0];
  const inlineDoc = AGENCY_DOCUMENTS[inlineDocIdx] || AGENCY_DOCUMENTS[0];

  return (
    <div className="bg-[#fbfbfd] text-[#1d1d1f]">
      {/* Hero */}
      <HeroHighlight containerClassName="pt-32 pb-12 px-5">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-full border border-violet-200 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-violet-700 shadow-xs">
            Official Reach Forever Publications &amp; Proof Ledger
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#1d1d1f] sm:text-6xl">
            Verified Briefs &amp;{" "}
            <span className="inline-block rounded-xl bg-gradient-to-r from-violet-100 to-indigo-100 px-3 py-0.5 font-display-serif italic font-normal text-violet-800">
              Optical Audit Vault.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#424245] sm:text-lg">
            Review our complete Meta Ads, #1 Google Local SEO, and Web Architecture operational dossiers, inspect live social scale captures under an interactive 1.65× optical lens, or preview full PDFs inline.
          </p>

          <div className="mx-auto mt-7 grid max-w-3xl grid-cols-3 gap-3 rounded-2xl border border-black/8 bg-white/95 p-3 shadow-xs backdrop-blur">
            <div className="rounded-xl bg-[#fbfbfd] p-3">
              <div className="text-xl font-extrabold text-violet-700">3 Briefs</div>
              <div className="text-[11px] font-medium text-[#6e6e73]">DOC-01 to DOC-03 Ready</div>
            </div>
            <div className="rounded-xl bg-[#fbfbfd] p-3">
              <div className="text-xl font-extrabold text-[#1d1d1f]">100%</div>
              <div className="text-[11px] font-medium text-[#6e6e73]">Client Asset Ownership</div>
            </div>
            <div className="rounded-xl bg-[#fbfbfd] p-3">
              <div className="text-xl font-extrabold text-emerald-700">1.65×</div>
              <div className="text-[11px] font-medium text-[#6e6e73]">Live Optical Zoom Lens</div>
            </div>
          </div>
        </div>
      </HeroHighlight>

      {/* 3D Interactive Document Cards */}
      <section ref={cardsWrapRef} className="mx-auto max-w-6xl px-5 pb-14">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {AGENCY_DOCUMENTS.map((doc, i) => (
            <div key={doc.id} className="rf-doc-card">
              <CardContainer containerClassName="py-2 w-full" className="w-full">
                <CardBody className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border border-black/10 bg-white p-6 shadow-xl">
                  <BorderBeam size={200} duration={10 + i * 2} colorFrom="#7c3aed" colorTo="#4f46e5" />
                  <div>
                    <CardItem translateZ={30} className="flex w-full items-center justify-between">
                      <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-extrabold text-violet-700">
                        {doc.code}
                      </span>
                      <span className="text-xs font-medium text-[#6e6e73]">{doc.pages}</span>
                    </CardItem>
                    <CardItem translateZ={50}>
                      <h2 className="mt-4 text-xl font-bold text-[#1d1d1f]">{doc.title}</h2>
                    </CardItem>
                    <CardItem translateZ={25}>
                      <p className="mt-1 text-xs font-semibold text-violet-700">{doc.subtitle}</p>
                      <p className="mt-3 text-sm leading-relaxed text-[#424245]">{doc.summary}</p>
                    </CardItem>
                    <CardItem translateZ={30} className="mt-4 flex flex-wrap gap-1.5">
                      {doc.keyMetrics.map((km) => (
                        <span
                          key={km}
                          className="rounded-lg bg-[#f5f5f7] px-2.5 py-1 text-[11px] font-bold text-[#1d1d1f]"
                        >
                          {km}
                        </span>
                      ))}
                    </CardItem>
                  </div>

                  <CardItem translateZ={40} className="mt-6 flex w-full gap-2 border-t border-black/8 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveDoc(doc)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#1d1d1f] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-700"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Read &amp; Print Brief
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInspectIdx(i % lensOptions.length);
                        document
                          .getElementById("rf-optical-lens")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="cursor-pointer rounded-full border border-black/12 px-3 py-2 text-xs font-semibold text-[#424245] hover:bg-[#f5f5f7]"
                    >
                      Audit #{i + 1}
                    </button>
                  </CardItem>
                </CardBody>
              </CardContainer>
            </div>
          ))}
        </div>
      </section>

      {/* Documents-Exclusive MagicUI Ripple Security Vault + Exclusive EvervaultCard */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <Ripple mainCircleSize={170} mainCircleOpacity={0.22} numCircles={6} />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-violet-700">
                <Lock className="h-3.5 w-3.5" />
                Client Sovereignty Protocol
              </span>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                Verified · Zero Lock-In
              </span>
            </div>

            <div className="relative z-10 my-8 max-w-lg">
              <h2 className="text-2xl font-bold text-[#1d1d1f] sm:text-3xl">
                Every Domain, Pixel, Ad Account &amp; React Repo Remains Yours.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#424245]">
                Unlike retainers that trap businesses behind rented templates, Reach Forever provisions custom assets directly inside your own Google, Meta, and domain ownership accounts.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                "100% Source Code",
                "Verified Ad Manager",
                "Direct Google Sheet",
                "Zero Exit Penalty",
              ].map((badge) => (
                <div
                  key={badge}
                  className="flex items-center gap-1.5 rounded-2xl border border-black/8 bg-white/90 px-3 py-2.5 text-xs font-bold text-[#1d1d1f] shadow-2xs backdrop-blur"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <EvervaultCard
              text="100%"
              subtitle="Hover to inspect encrypted client ownership seal across pixels, ad accounts, custom React code & CRM data."
            />
          </div>
        </div>
      </section>

      {/* Interactive Safari Inline Brief Reader + Clauses */}
      <section className="border-t border-black/8 bg-white py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
                Live Dossier Preview Desk
              </span>
              <h2 className="mt-1 text-3xl font-bold text-[#1d1d1f]">
                Read Agency Specifications Inline
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {AGENCY_DOCUMENTS.map((doc, idx) => (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => setInlineDocIdx(idx)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    inlineDocIdx === idx
                      ? "bg-[#1d1d1f] text-white shadow-sm"
                      : "border border-black/10 bg-[#fbfbfd] text-[#424245] hover:border-violet-400"
                  }`}
                >
                  {doc.code} · {doc.title.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          <Safari
            url={`https://vault.reachforever.com/brief/${inlineDoc.code}`}
            className="w-full drop-shadow-xl"
          >
            <div className="flex h-full flex-col justify-between overflow-y-auto bg-[#fbfbfd] p-6 sm:p-10">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/8 pb-4">
                  <div>
                    <span className="rounded-full bg-violet-100 px-3 py-1 text-[11px] font-bold uppercase text-violet-800">
                      {inlineDoc.code} · {inlineDoc.updated} · {inlineDoc.pages}
                    </span>
                    <h3 className="mt-2 text-xl font-bold text-[#1d1d1f] sm:text-2xl">
                      {inlineDoc.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveDoc(inlineDoc)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-violet-700 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-800"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Open Printable Mode
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#424245]">
                  {inlineDoc.summary}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {inlineDoc.sections.map((sec) => (
                    <div
                      key={sec.heading}
                      className="rounded-2xl border border-black/8 bg-white p-4 shadow-2xs"
                    >
                      <h4 className="text-xs font-bold uppercase tracking-wider text-violet-700">
                        {sec.heading}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#424245] sm:text-sm">
                        {sec.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Safari>
        </div>
      </section>

      {/* Aceternity Optical Lens Inspector across ALL 9 Client Profiles + Before/After */}
      <section id="rf-optical-lens" className="border-t border-black/8 bg-[#f5f5f7] py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-violet-700 shadow-xs">
              <ZoomIn className="h-3.5 w-3.5" />
              Interactive 1.65× Optical Lens
            </span>
            <h2 className="text-3xl font-bold text-[#1d1d1f]">
              Inspect Verified Social Proof Under the Lens.
            </h2>
            <p className="text-sm leading-relaxed text-[#424245]">
              Switch across all 9 verified client Instagram &amp; Facebook captures plus our 950 → 228K transformation comparison and move your cursor over the proof frame to magnify at 1.65×.
            </p>
            <div className="flex flex-wrap gap-2">
              {lensOptions.map((opt, idx) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setInspectIdx(idx)}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    inspectIdx === idx
                      ? "bg-violet-700 text-white shadow-sm"
                      : "border border-black/10 bg-white text-[#424245] hover:border-violet-400"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-black/10 bg-white p-3 shadow-xl">
              <Lens zoomFactor={1.65} lensSize={190}>
                <img
                  src={currentLens.src}
                  alt={currentLens.label}
                  className="max-h-[480px] w-full rounded-2xl bg-[#f5f5f7] object-contain"
                />
              </Lens>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-3 pb-1 text-xs font-semibold text-[#424245]">
                <span>{currentLens.label}</span>
                <span className="text-violet-700">
                  {currentLens.sub} · {currentLens.credit}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Execution Standards Matrix */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
              Audited Execution Standards
            </span>
            <h2 className="mt-1 text-3xl font-bold text-[#1d1d1f]">
              Verified Case Evidence Ledger
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("book")}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1d1d1f] px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-700"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Request Custom Business Audit
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CASE_STUDIES.map((cs) => (
            <div
              key={cs.id}
              className="flex flex-col justify-between rounded-3xl border border-black/8 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-violet-50 px-3 py-1 text-[10px] font-bold uppercase text-violet-700">
                    {cs.code} · {cs.metric}
                  </span>
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#1d1d1f]">{cs.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#424245] sm:text-sm">
                  {cs.solution}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-black/6 pt-3 text-[11px] font-semibold text-emerald-700">
                <span>{cs.city}</span>
                <span>{cs.metricSub}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brief Print Modal */}
      {activeDoc && (
        <div
          className="rf-doc-modal-back fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          onClick={() => setActiveDoc(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="rf-doc-modal max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-black/10 bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="rf-doc-modal-bar flex items-start justify-between gap-4 border-b border-black/8 pb-4">
              <div>
                <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700">
                  {activeDoc.code} · {activeDoc.updated}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-[#1d1d1f]">{activeDoc.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                aria-label="Close document"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] hover:bg-black hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <p className="text-sm leading-relaxed text-[#424245]">{activeDoc.summary}</p>
              {activeDoc.sections.map((sec) => (
                <div key={sec.heading} className="rounded-2xl bg-[#f5f5f7] p-4">
                  <h4 className="text-sm font-bold text-[#1d1d1f]">{sec.heading}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#424245]">{sec.body}</p>
                </div>
              ))}
            </div>

            <div className="rf-doc-modal-foot mt-6 flex flex-wrap justify-between gap-3 border-t border-black/8 pt-4">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/12 px-4 py-2 text-xs font-semibold text-[#1d1d1f] hover:bg-[#f5f5f7]"
              >
                <Printer className="h-3.5 w-3.5" />
                Save / Print PDF
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveDoc(null);
                  onNavigate("book");
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-violet-700 px-5 py-2 text-xs font-semibold text-white hover:bg-violet-800"
              >
                Book Strategy Audit
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
