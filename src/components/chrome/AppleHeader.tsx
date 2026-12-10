import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { AGENCY_CONTACT, AGENCY_MEDIA, type RouteKey } from "../../data/agency";
import { ScrollProgress } from "../ui/scroll-progress";

interface AppleHeaderProps {
  route: RouteKey;
  onNavigate: (route: RouteKey) => void;
}

const NAV_ITEMS: { key: RouteKey; label: string; href: string }[] = [
  { key: "home", label: "Home", href: "#/" },
  { key: "services", label: "Services", href: "#/services" },
  { key: "about", label: "About", href: "#/about" },
  { key: "reviews", label: "Reviews & Reels", href: "#/reviews" },
  { key: "documents", label: "Documents", href: "#/documents" },
];

export default function AppleHeader({ route, onNavigate }: AppleHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (e: React.MouseEvent, target: RouteKey) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <ScrollProgress className="h-[2.5px] bg-gradient-to-r from-violet-600 via-indigo-500 to-fuchsia-500" />
      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-6 no-print">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-black/10 bg-white/80 px-3 py-2 shadow-[0_12px_40px_rgba(15,23,42,0.08)] backdrop-blur-2xl sm:px-4">
          <a
            href="#/"
            onClick={(e) => handleLink(e, "home")}
            className="flex shrink-0 items-center gap-2.5 pl-1 text-left"
          >
            <img
              src={AGENCY_MEDIA.logoSmall}
              alt="Reach Forever"
              width={36}
              height={36}
              decoding="sync"
              fetchPriority="high"
              className="h-8 w-8 rounded-full border border-black/10 bg-white object-cover sm:h-9 sm:w-9"
            />
            <span className="flex flex-col leading-none">
              <span className="text-[15px] font-extrabold tracking-tight text-[#1d1d1f] sm:text-base">
                Reach<span className="text-violet-700">Forever</span>
              </span>
              <span className="hidden text-[9px] font-semibold uppercase tracking-[0.18em] text-[#6e6e73] sm:block">
                Digital Marketing
              </span>
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = route === item.key;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={(e) => handleLink(e, item.key)}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    active ? "text-white" : "text-[#424245] hover:text-[#1d1d1f]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="rf-active-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#1d1d1f] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={AGENCY_CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 sm:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
            <a
              href="#/book"
              onClick={(e) => handleLink(e, "book")}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-gradient-to-r from-violet-700 to-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-110 sm:px-4 sm:py-2 sm:text-sm"
            >
              <span className="sm:hidden">Book Audit</span>
              <span className="hidden sm:inline">Book Consultancy</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-[#f5f5f7] text-[#1d1d1f] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-2 max-w-6xl rounded-3xl border border-black/10 bg-white/95 p-4 shadow-2xl backdrop-blur-2xl lg:hidden"
            >
              <div className="flex flex-col gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const active = route === item.key;
                  return (
                    <a
                      key={item.key}
                      href={item.href}
                      onClick={(e) => handleLink(e, item.key)}
                      className={`rounded-2xl px-4 py-3 text-base font-semibold transition ${
                        active
                          ? "bg-[#1d1d1f] text-white"
                          : "text-[#1d1d1f] hover:bg-[#f5f5f7]"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
                <div className="mt-2 grid grid-cols-2 gap-2 border-t border-black/8 pt-3">
                  <a
                    href={AGENCY_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-2xl border border-emerald-200 bg-emerald-50 py-2.5 text-sm font-semibold text-emerald-800"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <a
                    href="#/book"
                    onClick={(e) => handleLink(e, "book")}
                    className="flex items-center justify-center gap-1 rounded-2xl bg-violet-700 py-2.5 text-sm font-semibold text-white"
                  >
                    Book Strategy
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
