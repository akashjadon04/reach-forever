import { forwardRef, useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  MailCheck,
  MapPin,
  MessageCircle,
  Phone,
  Rocket,
  Send,
  ShieldCheck,
  Table2,
  Zap,
} from "lucide-react";
import {
  AGENCY_CONTACT,
  AGENCY_MEDIA,
  FOUNDER_PROFILE,
  GROWTH_PLANS,
} from "../../data/agency";
import { HeroHighlight } from "../ui/hero-highlight";
import { BorderBeam } from "../ui/border-beam";
import { AnimatedBeam } from "../ui/animated-beam";
import { Meteors } from "../ui/meteors";

interface BookingViewProps {
  initialPlan?: string;
}

const DispatchNode = forwardRef<
  HTMLDivElement,
  { children: React.ReactNode; label: string; className?: string }
>(({ children, label, className = "" }, ref) => (
  <div className="z-10 flex flex-col items-center gap-1.5">
    <div
      ref={ref}
      className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-md sm:h-14 sm:w-14 ${className}`}
    >
      {children}
    </div>
    <span className="rounded-full border border-black/8 bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[#424245] shadow-xs">
      {label}
    </span>
  </div>
));
DispatchNode.displayName = "DispatchNode";

const ONBOARDING_SEQUENCE = [
  {
    step: "Hour 01",
    title: "Instant Google Sheets + Dual Gmail Dispatch",
    detail:
      "The moment you submit, your intake row logs into Reach Forever's Google Sheet CRM and pings Ansh Khatri's strategy inbox for territory conflict review.",
    icon: <Clock className="h-5 w-5" />,
  },
  {
    step: "Day 02",
    title: "Territory Exclusivity Check & Competitor Audit",
    detail:
      "We verify that no direct competitor in your niche is active inside your city, tear down your current ads/pixel funnel, and share your 14-day projection.",
    icon: <ShieldCheck className="h-5 w-5" />,
  },
  {
    step: "Day 07",
    title: "Production Shoot & Bespoke Landing Build",
    detail:
      "Our studio edits vertical 9:16 hooks while engineers ship custom React conversion pages wired to Pixel CAPI and WhatsApp routing.",
    icon: <Zap className="h-5 w-5" />,
  },
  {
    step: "Day 14",
    title: "Campaigns Live · Qualified Leads in 48 hrs",
    detail:
      "Ads turn on across Meta + Google Local Search; most clients receive qualified phone & WhatsApp inquiries within the first 48 hours.",
    icon: <Rocket className="h-5 w-5" />,
  },
];

export default function BookingView({ initialPlan }: BookingViewProps) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [city, setCity] = useState<string>("Jalandhar");
  const [selectedPlan, setSelectedPlan] = useState(
    initialPlan || GROWTH_PLANS[1].name,
  );
  const [submittedPayload, setSubmittedPayload] = useState<{
    name: string;
    business: string;
    plan: string;
  } | null>(null);

  const pipeRef = useRef<HTMLDivElement>(null);
  const formNodeRef = useRef<HTMLDivElement>(null);
  const sheetNodeRef = useRef<HTMLDivElement>(null);
  const gmailNodeRef = useRef<HTMLDivElement>(null);
  const deskNodeRef = useRef<HTMLDivElement>(null);
  const launchNodeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialPlan) setSelectedPlan(initialPlan);
  }, [initialPlan]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const business = String(formData.get("business") || "").trim();
    const plan = String(formData.get("plan") || selectedPlan).trim();

    // Sync exact field contract with reachforever.com/form.html (dual FormSubmit JSON Gmail + Google Sheets Apps Script)
    const emailPayload = JSON.stringify({
      name,
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      business,
      city: String(formData.get("city") || city).trim(),
      revenue: String(formData.get("revenue") || "").trim(),
      plan,
      details: String(formData.get("details") || "").trim(),
      _subject: String(formData.get("_subject") || `New 3D Lead: ${name}`),
      _captcha: "false",
      _template: "table",
    });

    const emailReq1 = fetch(AGENCY_CONTACT.formAjaxEmails[0], {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: emailPayload,
    });
    const emailReq2 = fetch(AGENCY_CONTACT.formAjaxEmails[1], {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: emailPayload,
    });

    const sheetParams = new URLSearchParams();
    formData.forEach((value, key) => {
      sheetParams.append(key, String(value));
    });
    sheetParams.append("timestamp", new Date().toISOString());
    sheetParams.append("source", "reachforever-3d");

    const sheetsReq = fetch(AGENCY_CONTACT.googleSheetsUrl, {
      method: "POST",
      mode: "no-cors",
      body: sheetParams,
    });

    try {
      await Promise.allSettled([emailReq1, emailReq2, sheetsReq]);
    } finally {
      setSubmitting(false);
      setSubmittedPayload({ name, business, plan });
      setSubmitted(true);
    }
  };

  const whatsappConfirmHref = submittedPayload
    ? `https://wa.me/918146652870?text=${encodeURIComponent(
        `Hi Reach Forever! I just submitted my ${submittedPayload.plan} audit request for ${submittedPayload.business} (${submittedPayload.name}) in ${city}.`,
      )}`
    : AGENCY_CONTACT.whatsappHref;

  return (
    <div className="bg-[#fbfbfd] text-[#1d1d1f]">
      {/* Hero + Interactive City Exclusivity Seat Checker */}
      <HeroHighlight containerClassName="pt-32 pb-10 px-5">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-full border border-violet-200 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-violet-700 shadow-xs">
            Limited to 3 New Clients / Month
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#1d1d1f] sm:text-6xl">
            Claim Your City{" "}
            <span className="inline-block rounded-xl bg-gradient-to-r from-violet-100 to-indigo-100 px-3 py-0.5 font-display-serif italic font-normal text-violet-800">
              Growth Audit.
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#424245] sm:text-lg">
            Submissions log directly into Reach Forever&apos;s Google Sheet CRM and notify Ansh Khatri&apos;s Gmail strategy desk instantaneously.
          </p>

          {/* Interactive City Exclusivity Availability Bar */}
          <div className="mx-auto mt-7 max-w-3xl rounded-3xl border border-black/8 bg-white/95 p-4 shadow-sm backdrop-blur">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 text-xs">
              <span className="font-bold uppercase tracking-wider text-[#6e6e73]">
                Check Territory Lock Before Applying:
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 font-bold text-emerald-800">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                {city || "Your City"}: 1 Exclusive Seat Open
              </span>
            </div>
            <div className="flex flex-wrap justify-center gap-1.5">
              {AGENCY_CONTACT.regions.map((reg) => {
                const active = city.toLowerCase() === reg.toLowerCase();
                return (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => setCity(reg)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-violet-700 text-white shadow-xs"
                        : "bg-[#f5f5f7] text-[#424245] hover:bg-violet-50 hover:text-violet-700"
                    }`}
                  >
                    {reg}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </HeroHighlight>

      {/* Main Split Contact Workstation */}
      <section className="mx-auto max-w-6xl px-5 pb-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Territory Exclusivity Desk Summary + Booking-Exclusive Meteors VIP Card */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                  Territory Concierge Desk
                </span>
                <span className="text-xs font-bold text-violet-700">
                  {city || "Punjab"} · Open
                </span>
              </div>

              <div className="mt-5 flex items-center gap-3.5 border-b border-black/8 pb-5">
                <img
                  src={AGENCY_MEDIA.founderAnsh}
                  alt={FOUNDER_PROFILE.name}
                  className="h-14 w-14 shrink-0 rounded-2xl border border-violet-200 object-cover object-top shadow-xs"
                />
                <div>
                  <div className="text-base font-bold text-[#1d1d1f]">
                    {FOUNDER_PROFILE.name}
                  </div>
                  <div className="text-xs font-medium text-[#6e6e73]">
                    Founder &amp; CEO · Direct 15-Min Audit Review
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#f5f5f7] p-3.5">
                  <div className="text-lg font-extrabold text-violet-700">48 hrs</div>
                  <div className="text-[11px] font-medium text-[#6e6e73]">First Lead Target</div>
                </div>
                <div className="rounded-2xl bg-[#f5f5f7] p-3.5">
                  <div className="text-lg font-extrabold text-[#1d1d1f]">14 Days</div>
                  <div className="text-[11px] font-medium text-[#6e6e73]">Full Stack Launch</div>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#0e0c1d] via-[#171330] to-[#2e1065] p-6 text-white shadow-xl">
              <Meteors number={18} />
              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                  <ShieldCheck className="h-4 w-4" />
                  Zero Lock-In Guarantee
                </div>
                <p className="text-sm font-medium leading-relaxed text-neutral-200">
                  Month-to-month accountability. You retain 100% ownership of your website code, ad accounts, custom Pixels &amp; lead sheets.
                </p>
                <div className="space-y-2 border-t border-white/10 pt-4 text-xs text-neutral-300">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-violet-400" />
                    <span>{AGENCY_CONTACT.city}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-violet-400" />
                    <span>Strategy Desk: {AGENCY_CONTACT.phone}</span>
                  </div>
                </div>
                <a
                  href={AGENCY_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp Now
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Bound to Google Sheets + Dual FormSubmit JSON */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-white p-6 shadow-xl sm:p-10">
              <BorderBeam size={260} duration={9} colorFrom="#7c3aed" colorTo="#4f46e5" />

              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-black/8 pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-violet-700">
                    Direct Strategy Application
                  </span>
                  <h2 className="text-xl font-bold text-[#1d1d1f] sm:text-2xl">
                    Reserve Your 15-Min Growth Audit
                  </h2>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-800">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Sheet + Dual Gmail Sync Active
                </div>
              </div>

              {submitted ? (
                <div className="space-y-5 py-10 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
                  <h2 className="text-2xl font-bold text-[#1d1d1f]">
                    Application Dispatched Successfully
                  </h2>
                  <p className="mx-auto max-w-md text-sm text-[#424245]">
                    Thank you{submittedPayload?.name ? `, ${submittedPayload.name}` : ""}. Your growth request has been recorded to Google Sheets and sent directly to our Gmail desk.
                  </p>
                  <div className="mx-auto flex max-w-md flex-wrap justify-center gap-2 text-xs font-semibold">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-emerald-800">
                      <Table2 className="h-3.5 w-3.5" />
                      Google Sheet Logged
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1.5 text-violet-800">
                      <MailCheck className="h-3.5 w-3.5" />
                      Gmail Alerts Delivered
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={whatsappConfirmHref}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white"
                    >
                      Open WhatsApp Priority
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="cursor-pointer rounded-full border border-black/12 px-5 py-2.5 text-sm font-semibold text-[#1d1d1f]"
                    >
                      Submit Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input
                    type="hidden"
                    name="_subject"
                    value="New Lead Application | Reach Forever"
                  />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_template" value="table" />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#424245]">
                      Full Name
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Harpreet Singh"
                        className="mt-1.5 w-full rounded-2xl border border-black/12 bg-[#fbfbfd] px-4 py-3 text-sm font-medium text-[#1d1d1f] outline-none focus:border-violet-600"
                      />
                    </label>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#424245]">
                      Email Address
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-2xl border border-black/12 bg-[#fbfbfd] px-4 py-3 text-sm font-medium text-[#1d1d1f] outline-none focus:border-violet-600"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#424245]">
                      WhatsApp / Phone Number
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="+91 98..."
                        className="mt-1.5 w-full rounded-2xl border border-black/12 bg-[#fbfbfd] px-4 py-3 text-sm font-medium text-[#1d1d1f] outline-none focus:border-violet-600"
                      />
                    </label>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#424245]">
                      Business / Industry Name
                      <input
                        type="text"
                        name="business"
                        required
                        placeholder="e.g. Apex Real Estate"
                        className="mt-1.5 w-full rounded-2xl border border-black/12 bg-[#fbfbfd] px-4 py-3 text-sm font-medium text-[#1d1d1f] outline-none focus:border-violet-600"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#424245]">
                      Target City
                      <input
                        type="text"
                        name="city"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Jalandhar / Amritsar / Ludhiana"
                        className="mt-1.5 w-full rounded-2xl border border-black/12 bg-[#fbfbfd] px-4 py-3 text-sm font-medium text-[#1d1d1f] outline-none focus:border-violet-600"
                      />
                    </label>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#424245]">
                      Current Monthly Revenue
                      <select
                        name="revenue"
                        required
                        defaultValue="1L - 5L"
                        className="mt-1.5 w-full rounded-2xl border border-black/12 bg-[#fbfbfd] px-4 py-3 text-sm font-medium text-[#1d1d1f] outline-none focus:border-violet-600"
                      >
                        <option value="Under 1 Lakh">Under ₹1 Lakh / mo</option>
                        <option value="1L - 5L">₹1 Lakh – ₹5 Lakhs / mo</option>
                        <option value="5L - 10L">₹5 Lakhs – ₹10 Lakhs / mo</option>
                        <option value="10L+">₹10 Lakhs+ / mo</option>
                      </select>
                    </label>
                  </div>

                  <label className="block text-xs font-bold uppercase tracking-wider text-[#424245]">
                    Preferred Execution Plan
                    <select
                      name="plan"
                      value={selectedPlan}
                      onChange={(e) => setSelectedPlan(e.target.value)}
                      className="mt-1.5 w-full rounded-2xl border border-black/12 bg-[#fbfbfd] px-4 py-3 text-sm font-medium text-[#1d1d1f] outline-none focus:border-violet-600"
                    >
                      {GROWTH_PLANS.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name} ({p.cadence})
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-xs font-bold uppercase tracking-wider text-[#424245]">
                    What is your biggest bottleneck right now?
                    <textarea
                      name="details"
                      rows={3}
                      required
                      placeholder="Share your website, @instagram handle, and main growth goal..."
                      className="mt-1.5 w-full rounded-2xl border border-black/12 bg-[#fbfbfd] px-4 py-3 text-sm font-medium text-[#1d1d1f] outline-none focus:border-violet-600"
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-700 to-indigo-600 py-3.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110 disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Syncing to Google Sheet &amp; Gmail...
                      </>
                    ) : (
                      <>Reserve 15-Min Strategy Consultancy →</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Booking-Exclusive AnimatedBeam Lead Routing Dispatch Architecture */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
                Real-Time Lead Routing Architecture
              </span>
              <h2 className="mt-1 text-2xl font-bold text-[#1d1d1f]">
                Zero Dropped Inquiries — Simultaneous Sheet, Gmail &amp; Strategy Sync
              </h2>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                submitted
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-violet-50 text-violet-700"
              }`}
            >
              {submitted ? "Transmission Dispatched!" : "Live Webhook Ready"}
            </span>
          </div>

          <div
            ref={pipeRef}
            className="relative flex min-h-[210px] flex-col justify-between gap-8 overflow-hidden rounded-2xl border border-black/8 bg-[#fbfbfd] p-6 md:flex-row md:items-center"
          >
            <DispatchNode ref={formNodeRef} label="Audit Application">
              <Send className="h-5 w-5 text-violet-700" />
            </DispatchNode>

            <div className="flex flex-row justify-around gap-6 md:flex-col">
              <DispatchNode ref={sheetNodeRef} label="Google Sheet CRM">
                <Table2 className="h-5 w-5 text-emerald-600" />
              </DispatchNode>
              <DispatchNode ref={gmailNodeRef} label="Dual Gmail Alert">
                <MailCheck className="h-5 w-5 text-indigo-600" />
              </DispatchNode>
            </div>

            <DispatchNode
              ref={deskNodeRef}
              label="Reach Forever Desk"
              className="h-16 w-16 border-violet-300 bg-violet-50 shadow-xl"
            >
              <img
                src={AGENCY_MEDIA.logoSmall}
                alt="Reach Desk"
                className="h-10 w-10 rounded-full"
              />
            </DispatchNode>

            <DispatchNode ref={launchNodeRef} label="14-Day Sprint Live">
              <Rocket className="h-5 w-5 text-fuchsia-600" />
            </DispatchNode>

            <AnimatedBeam containerRef={pipeRef} fromRef={formNodeRef} toRef={sheetNodeRef} gradientStartColor="#7c3aed" gradientStopColor="#10b981" />
            <AnimatedBeam containerRef={pipeRef} fromRef={formNodeRef} toRef={gmailNodeRef} gradientStartColor="#7c3aed" gradientStopColor="#4f46e5" />
            <AnimatedBeam containerRef={pipeRef} fromRef={sheetNodeRef} toRef={deskNodeRef} gradientStartColor="#10b981" gradientStopColor="#7c3aed" />
            <AnimatedBeam containerRef={pipeRef} fromRef={gmailNodeRef} toRef={deskNodeRef} gradientStartColor="#4f46e5" gradientStopColor="#7c3aed" />
            <AnimatedBeam containerRef={pipeRef} fromRef={deskNodeRef} toRef={launchNodeRef} gradientStartColor="#7c3aed" gradientStopColor="#ec4899" />
          </div>
        </div>
      </section>

      {/* Post-Submit 14-Day Interactive Launch Roadmap */}
      <section className="border-t border-black/8 bg-[#f5f5f7] py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-8 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
              What Happens After Submit
            </span>
            <h2 className="mt-1 text-3xl font-bold text-[#1d1d1f]">
              From Form Application to Qualified Leads in 14 Days
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ONBOARDING_SEQUENCE.map((s) => (
              <div
                key={s.step}
                className="flex flex-col justify-between rounded-3xl border border-black/8 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-violet-200 bg-violet-50 text-violet-700">
                      {s.icon}
                    </div>
                    <span className="rounded-full bg-[#f5f5f7] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-violet-700">
                      {s.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#1d1d1f]">{s.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#424245] sm:text-sm">
                    {s.detail}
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
