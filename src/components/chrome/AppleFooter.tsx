import React, { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AGENCY_CONTACT, AGENCY_MEDIA, type RouteKey } from "../../data/agency";
import { FloatingDock } from "../ui/floating-dock";
import { Meteors } from "../ui/meteors";
import {
  IconBriefcase,
  IconFileDescription,
  IconHome,
  IconMessageCircle,
  IconRocket,
  IconStar,
  IconUsers,
} from "@tabler/icons-react";

interface AppleFooterProps {
  onNavigate: (route: RouteKey) => void;
}

export default function AppleFooter({ onNavigate }: AppleFooterProps) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const go = (e: React.MouseEvent, route: RouteKey) => {
    e.preventDefault();
    onNavigate(route);
  };

  // Preserved Quick Launch Dock — unchanged
  const dockItems = [
    { title: "Home", icon: <IconHome className="h-full w-full text-[#1d1d1f]" />, href: "#/" },
    { title: "Services", icon: <IconBriefcase className="h-full w-full text-[#1d1d1f]" />, href: "#/services" },
    { title: "About", icon: <IconUsers className="h-full w-full text-[#1d1d1f]" />, href: "#/about" },
    { title: "Reels & Reviews", icon: <IconStar className="h-full w-full text-[#1d1d1f]" />, href: "#/reviews" },
    { title: "Documents", icon: <IconFileDescription className="h-full w-full text-[#1d1d1f]" />, href: "#/documents" },
    { title: "Book Consultancy", icon: <IconRocket className="h-full w-full text-violet-700" />, href: "#/book" },
    { title: "WhatsApp", icon: <IconMessageCircle className="h-full w-full text-emerald-600" />, href: AGENCY_CONTACT.whatsappHref },
  ];

  const growthEngines: Array<{ label: string; metric: string; route: RouteKey }> = [
    { label: "Meta Performance Ads", metric: "4.8× Avg ROAS", route: "services" },
    { label: "#1 Google Local SEO", metric: "3.4× Maps Calls", route: "services" },
    { label: "Viral 9:16 Reels Lab", metric: "16+ Shoots", route: "reviews" },
    { label: "In-House React Code", metric: "0.6s Load", route: "documents" },
    { label: "Territory Lock Vault", metric: "7 Cities Active", route: "book" },
  ];

  return (
    <footer className="relative border-t border-black/8 bg-gradient-to-b from-[#f5f5f7] via-[#f8f8fb] to-[#efeff5] pb-12 pt-16 text-[#1d1d1f] no-print">
      <div className="mx-auto max-w-6xl px-5">
        {/* Flagship Dark Studio Pre-Footer Launchpad */}
        <div
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setSpot({
              x: ((e.clientX - rect.left) / rect.width) * 100,
              y: ((e.clientY - rect.top) / rect.height) * 100,
              active: true,
            });
          }}
          onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
          className="relative mb-14 overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#0e0c1d] via-[#171330] to-[#2e1065] p-7 text-white shadow-2xl sm:p-11"
        >
          <Meteors number={14} />

          {/* Interactive Pointer Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spot.active ? 1 : 0.45,
              background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgba(139, 92, 246, 0.28), transparent 65%)`,
            }}
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  Strict Cap: 3 Brands / Month
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-violet-200">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  100% Client Asset Ownership
                </span>
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to dominate your city before a competitor locks the slot?
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-neutral-300">
                Direct 15-minute growth consultancy synced live with our Jalandhar desk, Google Sheet CRM, and custom React + Meta execution team.
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {AGENCY_CONTACT.regions.map((city) => (
                  <a
                    key={city}
                    href="#/book"
                    onClick={(e) => go(e, "book")}
                    className="rounded-full border border-white/12 bg-white/8 px-3 py-1 text-[11px] font-semibold text-neutral-200 transition hover:border-violet-400 hover:bg-violet-500/25 hover:text-white"
                  >
                    {city}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <div className="w-full max-w-sm rounded-3xl border border-white/15 bg-white/8 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between text-xs text-violet-200">
                  <span className="font-bold uppercase tracking-wider">Direct Strategy Desk</span>
                  <span className="font-semibold text-emerald-300">Zero Lock-In</span>
                </div>
                <div className="mt-2 text-xl font-bold text-white">{AGENCY_CONTACT.phone}</div>
                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href="#/book"
                    onClick={(e) => go(e, "book")}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-[#1d1d1f] shadow-md transition hover:bg-violet-100"
                  >
                    Book Strategy Audit
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={AGENCY_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-4 py-2.5 text-xs font-bold text-emerald-200 transition hover:bg-emerald-500/35"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Frosted Studio Matrix Columns */}
        <div className="grid grid-cols-1 gap-8 rounded-3xl border border-black/8 bg-white/85 p-7 shadow-sm backdrop-blur-md md:grid-cols-12 md:p-9">
          <div className="md:col-span-4">
            <img
              src={AGENCY_MEDIA.logoFull}
              alt="Reach Forever Official"
              className="mb-4 h-14 w-auto object-contain"
            />
            <p className="max-w-sm text-sm leading-relaxed text-[#424245]">
              Punjab&apos;s #1 full-funnel digital marketing agency — combining viral vertical cinematography, Meta &amp; Google performance ads, #1 local SEO, and bespoke React architecture.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#f5f5f7] px-3 py-1 text-[11px] font-semibold text-[#1d1d1f]">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                4.9★ Rated (320+ Clients)
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-3 py-1 text-[11px] font-semibold text-violet-800">
                <Sparkles className="h-3.5 w-3.5" />
                14-Day Sprint Launch
              </span>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#6e6e73]">
              Architecture
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#424245]">
              <li>
                <a href="#/" onClick={(e) => go(e, "home")} className="transition hover:text-violet-700">
                  Home Showcase
                </a>
              </li>
              <li>
                <a href="#/services" onClick={(e) => go(e, "services")} className="transition hover:text-violet-700">
                  Services &amp; Plans
                </a>
              </li>
              <li>
                <a href="#/about" onClick={(e) => go(e, "about")} className="transition hover:text-violet-700">
                  About Agency
                </a>
              </li>
              <li>
                <a href="#/reviews" onClick={(e) => go(e, "reviews")} className="transition hover:text-violet-700">
                  16 Video Reels
                </a>
              </li>
              <li>
                <a href="#/documents" onClick={(e) => go(e, "documents")} className="transition hover:text-violet-700">
                  Documents Vault
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#6e6e73]">
              Growth Engines
            </h3>
            <div className="mt-4 space-y-2">
              {growthEngines.map((eng) => (
                <a
                  key={eng.label}
                  href={`#/${eng.route === "home" ? "" : eng.route}`}
                  onClick={(e) => go(e, eng.route)}
                  className="flex items-center justify-between gap-2 rounded-xl border border-black/6 bg-[#fbfbfd] px-3 py-2 text-xs transition hover:border-violet-300 hover:bg-violet-50/40"
                >
                  <span className="font-semibold text-[#1d1d1f]">{eng.label}</span>
                  <span className="shrink-0 whitespace-nowrap font-bold text-violet-700">{eng.metric}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#6e6e73]">
              Jalandhar HQ &amp; Desk
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#424245]">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-violet-700" />
                <span>
                  {AGENCY_CONTACT.city} · Active across {AGENCY_CONTACT.regions.join(", ")}
                </span>
              </p>
              <a
                href={`tel:${AGENCY_CONTACT.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 font-semibold text-[#1d1d1f] hover:text-violet-700"
              >
                <Phone className="h-4 w-4 shrink-0 text-violet-700" />
                <span>{AGENCY_CONTACT.phone}</span>
              </a>
              <p className="rounded-2xl border border-violet-200/70 bg-violet-50/60 px-3.5 py-2.5 text-xs leading-relaxed text-[#424245]">
                <strong className="text-violet-900">City Exclusivity:</strong> We never onboard two competing local brands inside the same city &amp; vertical.
              </p>
            </div>
          </div>
        </div>

        {/* Preserved Quick Launch Dock — NOT changed */}
        <div className="mt-12 flex flex-col items-center justify-center">
          <span className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#6e6e73]">
            Quick Launch Dock
          </span>
          <FloatingDock
            items={dockItems}
            desktopClassName="border border-black/10 bg-white shadow-sm"
          />
        </div>

        {/* Monumental Architectural Wordmark */}
        <div
          aria-hidden="true"
          className="mt-12 select-none overflow-hidden text-center"
        >
          <span className="block bg-gradient-to-b from-[#1d1d1f]/18 via-[#6d28d9]/14 to-transparent bg-clip-text text-[clamp(2.25rem,8.4vw,6.4rem)] font-black uppercase leading-none tracking-[-0.045em] text-transparent">
            REACH FOREVER
          </span>
        </div>

        {/* Legal & Designed by Evolnex Attribution Bar */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-black/8 pt-6 text-xs text-[#6e6e73] sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {AGENCY_CONTACT.brand}. All Rights Reserved.
          </span>

          <a
            href={AGENCY_CONTACT.evolnex}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-1.5 text-xs font-medium text-[#424245] shadow-xs transition hover:border-violet-400 hover:shadow-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-violet-600 transition group-hover:rotate-12" />
            <span>
              Designed by{" "}
              <strong className="bg-gradient-to-r from-violet-700 to-indigo-600 bg-clip-text font-bold text-transparent">
                Evolnex
              </strong>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#6e6e73] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-700" />
          </a>
        </div>
      </div>
    </footer>
  );
}
