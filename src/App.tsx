import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RouteKey } from "./data/agency";
import AppleHeader from "./components/chrome/AppleHeader";
import AppleFooter from "./components/chrome/AppleFooter";
import HomeView from "./components/views/HomeView";
import ServicesView from "./components/views/ServicesView";
import ReviewsView from "./components/views/ReviewsView";
import DocumentsView from "./components/views/DocumentsView";
import BookingView from "./components/views/BookingView";
import ReelLightbox, { type LightboxItem } from "./components/interactive/ReelLightbox";

gsap.registerPlugin(ScrollTrigger);

const AboutView = lazy(() => import("./components/views/AboutView"));

function parseHashRoute(hash: string): RouteKey {
  const clean = hash.replace(/^#\/?/, "").toLowerCase();
  if (clean.startsWith("services")) return "services";
  if (clean.startsWith("about")) return "about";
  if (clean.startsWith("reviews")) return "reviews";
  if (clean.startsWith("documents")) return "documents";
  if (clean.startsWith("book")) return "book";
  return "home";
}

function RouteFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#fbfbfd] pt-24">
      <div className="flex items-center gap-2.5 rounded-full border border-black/8 bg-white px-5 py-2.5 text-xs font-semibold text-[#424245] shadow-xs">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-violet-700" />
        Loading About Reach Forever...
      </div>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState<RouteKey>(() => parseHashRoute(window.location.hash));
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string>(
    "Full-Funnel Dominance Engine",
  );

  useEffect(() => {
    const onHash = () => setRoute(parseHashRoute(window.location.hash));
    window.addEventListener("hashchange", onHash);
    // Warm up the standalone WorldMap chunk gently after initial paint so About clicks feel instant
    const warmTimer = window.setTimeout(() => {
      void import("./components/views/AboutView");
    }, 1500);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.clearTimeout(warmTimer);
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(t);
  }, [route]);

  const navigate = useCallback((next: RouteKey) => {
    const targetHash = next === "home" ? "#/" : `#/${next}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute(next);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  const choosePlan = useCallback(
    (planName: string) => {
      setSelectedPlan(planName);
      navigate("book");
    },
    [navigate],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-[#fbfbfd] text-[#1d1d1f]">
        <AppleHeader route={route} onNavigate={navigate} />

        <main>
          {route === "home" && (
            <HomeView
              onNavigate={navigate}
              onOpenLightbox={setLightbox}
              onSelectPlan={choosePlan}
            />
          )}
          {route === "services" && (
            <ServicesView onNavigate={navigate} onSelectPlan={choosePlan} />
          )}
          {route === "about" && (
            <Suspense fallback={<RouteFallback />}>
              <AboutView onNavigate={navigate} />
            </Suspense>
          )}
          {route === "reviews" && (
            <ReviewsView onNavigate={navigate} onOpenLightbox={setLightbox} />
          )}
          {route === "documents" && <DocumentsView onNavigate={navigate} />}
          {route === "book" && <BookingView initialPlan={selectedPlan} />}
        </main>

        <AppleFooter onNavigate={navigate} />

        <ReelLightbox
          item={lightbox}
          onClose={() => setLightbox(null)}
          onBook={() => navigate("book")}
        />
      </div>
    </MotionConfig>
  );
}
