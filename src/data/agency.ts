export type RouteKey = "home" | "services" | "about" | "reviews" | "documents" | "book";

export const AGENCY_MEDIA = {
  logoFull: "/assets/rf_final_logo.png",
  logoWide: "/assets/rf-logo.png",
  logoSmall: "/assets/rf_small.png",
  logoSquare: "/assets/logo.png",
  founderAnsh: "/assets/ansh.png",
  beforeProfileProof: "/assets/cms/ba_img_before.png",
  afterProfileProof: "/assets/cms/ba_img_after.png",
  servicesHeroMain: "/assets/cms/srv_hero_img_main.jpg",
} as const;

export const AGENCY_CONTACT = {
  brand: "Reach Forever",
  tagline: "Punjab's #1 Digital Marketing Agency",
  city: "Jalandhar, Punjab, India",
  regions: ["Jalandhar", "Phagwara", "Amritsar", "Ludhiana", "Chandigarh", "Patiala", "Mohali"],
  phone: "+91 81466 52870",
  whatsappHref:
    "https://wa.me/918146652870?text=Hi%20Reach%20Forever!%20I%20want%20to%20grow%20my%20business.",
  email: "hello@reachforever.com",
  formAction: "https://formsubmit.co/itskhatriansh@gmail.com",
  formAjaxEmails: [
    "https://formsubmit.co/ajax/itskhatriansh@gmail.com",
    "https://formsubmit.co/ajax/mk074377@gmail.com",
  ],
  googleSheetsUrl:
    "https://script.google.com/macros/s/AKfycbzWyZQ0qHqEgr7Aj10A1rxL6v0Zrp_1w4Hgfw4H5wi6ZuxIac6qeTPr-85Q1DrfHCqv/exec",
  instagram: "https://instagram.com/reachforever",
  facebook: "https://facebook.com/reachforever",
  evolnex: "https://evolnex.digital",
} as const;

export interface VideoReelItem {
  id: string;
  num: string;
  title: string;
  client: string;
  location: string;
  platform: string;
  metric: string;
  category: "Client Transformation" | "Creative Studio" | "Web & App Build" | "Case Study";
  src: string;
  poster: string;
  aspect: "portrait" | "landscape";
  summary: string;
}

/**
 * All 16 local vertical (9:16, 720x1280) reels with exact-frame local .jpg thumbnails
 */
export const ALL_ORIGINAL_REELS: VideoReelItem[] = [
  {
    id: "reel-magotra",
    num: "01",
    title: "Magotra Arjun — 50K+ → 84K Verified Scale",
    client: "Magotra Bartan Store",
    location: "Nowshera, J&K",
    platform: "Instagram & Facebook",
    metric: "84K Verified · 50K+ Surge",
    category: "Client Transformation",
    src: "/assets/video_11.mp4",
    poster: "/assets/thumbs/video_11.jpg",
    aspect: "portrait",
    summary:
      "Dual Instagram + Facebook scale turning Magotra Bartan Store into a verified regional household name with 784K+ 30-day views.",
  },
  {
    id: "reel-ansh-10k",
    num: "02",
    title: "10K Followers in 2 Months — Blueprint Breakdown",
    client: "Ansh Khatri · Reach Forever",
    location: "Jalandhar, Punjab",
    platform: "Meta Reels Framework",
    metric: "10K in 60 Days",
    category: "Creative Studio",
    src: "/assets/video_3.mp4",
    poster: "/assets/thumbs/video_3.jpg",
    aspect: "portrait",
    summary:
      "Founder breakdown of the organic hook structure and local distribution sequence used to unlock the first 10,000 genuine buyers.",
  },
  {
    id: "reel-showroom-90",
    num: "03",
    title: "90% Sales Surge — On-Site Showroom Transformation",
    client: "Punjab Interiors Showroom",
    location: "Jalandhar",
    platform: "Instagram & Storefront Ads",
    metric: "90% Sales Rise",
    category: "Client Transformation",
    src: "/assets/cms/dynreel_1776656082715_vid.mp4",
    poster: "/assets/thumbs/dynreel_1776656082715_vid.jpg",
    aspect: "portrait",
    summary:
      "Showroom floor testimonial filmed alongside Ansh Khatri detailing daily walk-in growth after switching to Reach Forever funnels.",
  },
  {
    id: "reel-sisters-boutique",
    num: "04",
    title: "Sisters Boutique — Online Orders & National Reach",
    client: "Sisters Boutique",
    location: "Punjab",
    platform: "Instagram Store Funnel",
    metric: "+312% Reach Growth",
    category: "Client Transformation",
    src: "/assets/video_7.mp4",
    poster: "/assets/thumbs/video_7.jpg",
    aspect: "portrait",
    summary:
      "Transforming a local boutique showroom into an online-first brand receiving WhatsApp orders across India through high-retention vertical video.",
  },
  {
    id: "reel-aadhaar-parivaar",
    num: "05",
    title: "Aadhaar Super Market — Turning Walk-Ins Into Community",
    client: "Aadhaar Super Market",
    location: "Chheharta, Amritsar",
    platform: "Instagram & Facebook",
    metric: "61.7K IG · 30K FB",
    category: "Case Study",
    src: "/assets/cms/rev_vault_vid_1.mp4",
    poster: "/assets/thumbs/rev_vault_vid_1.jpg",
    aspect: "portrait",
    summary:
      "Shop-floor story explaining how daily local value reels expanded Aadhaar Super Market past 91K combined regional followers.",
  },
  {
    id: "reel-imrat-15d",
    num: "06",
    title: "10K Followers in 15 Days — Client Confirmation",
    client: "Imrat Creations",
    location: "Punjab",
    platform: "Rapid Scale Sprint",
    metric: "10K in 15 Days",
    category: "Case Study",
    src: "/assets/video_8.mp4",
    poster: "/assets/thumbs/video_8.jpg",
    aspect: "portrait",
    summary:
      "Live client confirmation showing rapid 15-day follower velocity backed by direct WhatsApp buyer inquiries.",
  },
  {
    id: "reel-apparel-thanks",
    num: "07",
    title: "Wholesale Apparel Owner — Dilon Dhanwaad",
    client: "Anam Cloth House",
    location: "Ahmedgarh",
    platform: "Reels & WhatsApp Ads",
    metric: "23.1K IG · 11K FB",
    category: "Client Transformation",
    src: "/assets/video_1.mp4",
    poster: "/assets/thumbs/video_1.jpg",
    aspect: "portrait",
    summary:
      "Heartfelt owner endorsement after compounding orders and regional visibility replaced slow word-of-mouth sales.",
  },
  {
    id: "reel-boutique-orders",
    num: "08",
    title: "Boutique Owner — Followers & Business Both Scaled",
    client: "Ethnic Couture Partner",
    location: "Punjab",
    platform: "Instagram Reels",
    metric: "380% Profile Growth",
    category: "Client Transformation",
    src: "/assets/video_2.mp4",
    poster: "/assets/thumbs/video_2.jpg",
    aspect: "portrait",
    summary:
      "Demonstrating how targeted regional reels bring serious local buyers directly to phone and store DMs.",
  },
  {
    id: "reel-furniture-trust",
    num: "09",
    title: "Algon Furniture House — Building Showroom Authority",
    client: "Algon Kothi Furniture House",
    location: "Algon Kothi, Tarn Taran",
    platform: "Local Dominance",
    metric: "High-Ticket Showroom Calls",
    category: "Case Study",
    src: "/assets/video_4.mp4",
    poster: "/assets/thumbs/video_4.jpg",
    aspect: "portrait",
    summary:
      "How consistent on-camera storytelling converted regional scrollers into high-ticket furniture buyers.",
  },
  {
    id: "reel-furniture-onlocation",
    num: "10",
    title: "On-Site Shoot — Revenue & Brand Recognition Together",
    client: "Algon Kothi Furniture House",
    location: "Tarn Taran",
    platform: "Full-Funnel Video",
    metric: "4.8× Ad ROAS",
    category: "Creative Studio",
    src: "/assets/video_5.mp4",
    poster: "/assets/thumbs/video_5.jpg",
    aspect: "portrait",
    summary:
      "Walkthrough of scripting and shooting directly inside the showroom so prospects trust the business before stepping inside.",
  },
  {
    id: "reel-profit-rise",
    num: "11",
    title: "Tile & Sanitary Showroom — Drastic Profit Increase",
    client: "Punjab Sanitary Partner",
    location: "Amritsar",
    platform: "Paid Social + Reels",
    metric: "₹1 In → ₹5+ Out",
    category: "Client Transformation",
    src: "/assets/cms/dynreel_1776656896373_vid.mp4",
    poster: "/assets/thumbs/dynreel_1776656896373_vid.jpg",
    aspect: "portrait",
    summary:
      "Owner sharing how structured Meta video ads multiplied storefront profit margins without heavy discounting.",
  },
  {
    id: "reel-bartan-footfall",
    num: "12",
    title: "Kitchenware Emporium — Storefront Crowd Surge",
    client: "Punjab Bartan Store",
    location: "Tarn Taran",
    platform: "Instagram Viral Cut",
    metric: "2M+ Regional Views",
    category: "Creative Studio",
    src: "/assets/video_9.mp4",
    poster: "/assets/thumbs/video_9.jpg",
    aspect: "portrait",
    summary:
      "High-energy Punjabi storefront hook engineered for instant local sharing and weekend showroom footfall.",
  },
  {
    id: "reel-gopal-213k",
    num: "13",
    title: "Gopal Algonkothi — Scaling to 213K+ Followers",
    client: "Gopal Bartan Store",
    location: "Algon Kothi, Tarn Taran",
    platform: "Flagship Client Case",
    metric: "213K Verified IG",
    category: "Case Study",
    src: "/assets/video_10.mp4",
    poster: "/assets/thumbs/video_10.jpg",
    aspect: "portrait",
    summary:
      "Deep store floor feature with Gopal Algonkothi after crossing 213,000 verified Instagram followers under @ansh_khatri001.",
  },
  {
    id: "reel-cosmetics-10k",
    num: "14",
    title: "Ms Cosmetics Bhikhiwind — 10K → 20.3K Milestone",
    client: "MS Luxury Studio",
    location: "Bhikhiwind, Amritsar Rd",
    platform: "Beauty & Retail Funnel",
    metric: "20.3K IG Followers",
    category: "Client Transformation",
    src: "/assets/video_12.mp4",
    poster: "/assets/thumbs/video_12.jpg",
    aspect: "portrait",
    summary:
      "Milestone celebration as targeted Punjabi beauty &bridal Reels crossed 20K organic followers and booked studio appointments.",
  },
  {
    id: "reel-50k-milestone",
    num: "15",
    title: "50K Milestone Celebration — Extended Feature",
    client: "Reach Forever Growth Cohort",
    location: "Jalandhar & Amritsar",
    platform: "Omnichannel Scale",
    metric: "₹85L+ Collective Scale",
    category: "Case Study",
    src: "/assets/video_13.mp4",
    poster: "/assets/thumbs/video_13.jpg",
    aspect: "portrait",
    summary:
      "Behind-the-scenes breakdown of scripting, filming, Meta pixel retargeting, and scaling past 50,000+ loyal followers.",
  },
  {
    id: "reel-interactive-app",
    num: "16",
    title: "Interactive 3D Concept & Figma Web Engineering",
    client: "Reach Forever Dev Studio",
    location: "Jalandhar, Punjab",
    platform: "Web & UI Engineering",
    metric: "0.6s Load · Bespoke UI",
    category: "Web & App Build",
    src: "/assets/cms/dev_vid_app.mp4",
    poster: "/assets/thumbs/dev_vid_app.jpg",
    aspect: "portrait",
    summary:
      "Custom interactive UI motion prototyping, tactile 3D web experiences, and zero-template conversion builds.",
  },
];

/**
 * Landscape (1280x670) interactive web showcase video rendered at its true native ratio (never vertical cropped)
 */
export const FEATURED_WEB_DEMO = {
  id: "web-3d-showcase",
  title: "Bespoke 3D & Full-Funnel Web Engineering",
  subtitle: "Hand-coded React ecosystems engineered for 0.6s speed & 40% higher conversion retention.",
  badge: "Web Architecture · 1280×670 Native",
  metric: "+40% Retention · 0.6s Load",
  src: "/assets/cms/dev_vid_web.mp4",
  poster: "/assets/thumbs/dev_vid_web.jpg",
} as const;

export interface ClientProofCard {
  id: string;
  num: string;
  client: string;
  location: string;
  channel: "Instagram" | "Facebook";
  handle: string;
  headlineMetric: string;
  secondaryMetric: string;
  image: string;
  credit: string;
}

/**
 * All 9 unique uncropped local Instagram & Facebook client profile proof captures
 */
export const CLIENT_PROOFS: ClientProofCard[] = [
  {
    id: "gopal-ig",
    num: "01",
    client: "Gopal Algonkothi",
    location: "Algon Kothi, Tarn Taran",
    channel: "Instagram",
    handle: "@gopal_bartan_store_alg...",
    headlineMetric: "213K Verified Followers",
    secondaryMetric: "2,286 Posts · Regional Authority",
    image: "/assets/cms/cyl_ig_1.png",
    credit: "Managed under @ansh_khatri001",
  },
  {
    id: "brother-ig",
    num: "02",
    client: "Brother Mobile World Valtoha",
    location: "KhemKarn Valtoha, Tarn Taran",
    channel: "Instagram",
    handle: "Jagjit Singh",
    headlineMetric: "165K Followers",
    secondaryMetric: "922 High-Velocity Reels",
    image: "/assets/cms/cyl_ig_2.png",
    credit: "Bio credit: Created by @ansh_khatri001",
  },
  {
    id: "magotra-fb",
    num: "03",
    client: "Magotra Arjun — Since 1985",
    location: "Nowshera, J&K",
    channel: "Facebook",
    handle: "Verified Creator Page",
    headlineMetric: "84K Verified Followers",
    secondaryMetric: "1.7K Posts · Store Scale",
    image: "/assets/cms/cyl_fb_3.png",
    credit: "Verified Blue Tick Growth",
  },
  {
    id: "aadhaar-ig",
    num: "04",
    client: "Aadhaar Super Market",
    location: "Amritsar, Punjab",
    channel: "Instagram",
    handle: "@aadhaar_super...",
    headlineMetric: "61.7K Instagram Followers",
    secondaryMetric: "559 Posts · Local Retail Dominance",
    image: "/assets/cms/cyl_ig_3.png",
    credit: "Bio credit: Created by @ansh_khatri001",
  },
  {
    id: "aadhaar-fb",
    num: "05",
    client: "Aadhaar Supermarket FB",
    location: "Chheharta, Amritsar",
    channel: "Facebook",
    handle: "Professional Reel Creator",
    headlineMetric: "30K Page Followers",
    secondaryMetric: "1.7K Likes · 215 Published Reels",
    image: "/assets/cms/cyl_fb_1.png",
    credit: "Full-Funnel Meta Local Reach",
  },
  {
    id: "anam-ig",
    num: "06",
    client: "Mohd Aarif · ANAM Cloth House",
    location: "Chappar Road, Ahmedgarh",
    channel: "Instagram",
    handle: "@anam.cloth",
    headlineMetric: "23.1K IG Followers",
    secondaryMetric: "475 Posts · Textile Wholesale Scale",
    image: "/assets/cms/cyl_ig_6.png",
    credit: "Managed by - @ansh_khatri001",
  },
  {
    id: "magotra-ig",
    num: "07",
    client: "Magotra Bartan Store IG",
    location: "Nowshera, J&K",
    channel: "Instagram",
    handle: "@magotrabartanstore",
    headlineMetric: "20.7K IG · 784.8K 30d Views",
    secondaryMetric: "461 Posts · Worldwide Shipping",
    image: "/assets/cms/cyl_ig_5.png",
    credit: "Created by @ansh_khatri001",
  },
  {
    id: "cosmetics-ig",
    num: "08",
    client: "Ms Cosmetics Bhikhiwind",
    location: "Amritsar Road, Bhikhiwind",
    channel: "Instagram",
    handle: "@s_preet983",
    headlineMetric: "20.3K IG Followers",
    secondaryMetric: "769 Posts · Beauty Studio Funnel",
    image: "/assets/cms/cyl_ig_4.png",
    credit: "Managed by @ansh_khatri001",
  },
  {
    id: "aarif-fb",
    num: "09",
    client: "Mohd Aarif · Facebook",
    location: "Ahmedgarh, Punjab",
    channel: "Facebook",
    handle: "ANAM Cloth House FB",
    headlineMetric: "11K Active Followers",
    secondaryMetric: "261 Posts · Consistent Footfall",
    image: "/assets/cms/cyl_fb_2.png",
    credit: "Local Apparel Discovery Funnel",
  },
];

export interface CaseStudyItem {
  id: string;
  code: string;
  metric: string;
  metricSub: string;
  title: string;
  city: string;
  problem: string;
  solution: string;
  image: string;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "cs-dental",
    code: "CASE-01",
    metric: "+450%",
    metricSub: "Surge in Implant Consultations",
    title: "Scaling a Dental Clinic in Delhi NCR",
    city: "Delhi NCR",
    problem:
      "Burning ad spend on JustDial and generic Facebook boosts — flooded with low-intent inquiries hunting cheap extractions.",
    solution:
      "Replaced generic forms with a dedicated Premium Implant Funnel using high-trust Meta video reels and instant WhatsApp qualification.",
    image: "/assets/cms/rev_cs_img_1.webp",
  },
  {
    id: "cs-realestate",
    code: "CASE-02",
    metric: "₹3.2 Cr",
    metricSub: "Sales Pipeline in 35 Days",
    title: "Dominating Luxury Real Estate in Punjab",
    city: "Punjab",
    problem:
      "Relying on offline billboards and commission brokers; previous Facebook lead forms brought unverified cold phone numbers.",
    solution:
      "Engineered an invite-only VSL landing ecosystem pairing high-intent Google Search keywords with luxury tour retargeting.",
    image: "/assets/cms/rev_cs_img_2.webp",
  },
  {
    id: "cs-gym",
    code: "CASE-03",
    metric: "185+",
    metricSub: "Annual Memberships Sold in 60 Days",
    title: "Reviving a Fitness Brand in Bangalore",
    city: "Bangalore",
    problem:
      "Losing floor walk-ins to discount competitors despite superior equipment and coaching infrastructure.",
    solution:
      "Shifted positioning to a 21-Day Transformation offer powered by geo-fenced Reels ads and instant calendar booking.",
    image: "/assets/cms/rev_cs_img_3.webp",
  },
];

export interface GrowthPlan {
  id: string;
  badge: string;
  name: string;
  tagline: string;
  cadence: string;
  idealFor: string;
  highlight?: boolean;
  deliverables: string[];
  outcomes: string[];
}

export const GROWTH_PLANS: GrowthPlan[] = [
  {
    id: "plan-starter",
    badge: "PLAN 01 · FOUNDATION",
    name: "Local Reach & Content Accelerator",
    tagline: "Turn quiet Instagram & Facebook profiles into trusted local storefronts.",
    cadence: "14-Day Go-Live · Month-to-Month",
    idealFor: "Retail showrooms, boutiques, salons, clinics & single-location stores",
    deliverables: [
      "Full Meta Profile Optimization & Authority Positioning",
      "12–16 Vertical 9:16 Reels / Month (Scripting + Studio Edit)",
      "Hyper-Local Geo-Targeted Awareness & Engagement Campaigns",
      "WhatsApp Broadcast & Automated Greeting Flow Setup",
      "Bi-Weekly Performance Report & Reel Hook Iteration",
    ],
    outcomes: ["380% Avg Profile Velocity", "Rapid City-Level Name Recall"],
  },
  {
    id: "plan-dominance",
    badge: "PLAN 02 · MOST POPULAR",
    name: "Full-Funnel Dominance Engine",
    tagline: "Synchronized Meta Ads + Viral Reels + Google #1 Local SEO + Conversion Landing.",
    cadence: "48h Initial Lead Flow · Strict City Exclusivity",
    idealFor: "High-ticket clinics, real estate brokers, furniture showrooms & D2C leaders",
    highlight: true,
    deliverables: [
      "Complete Meta Paid Acquisition + 7-Day Retargeting Matrix",
      "20+ High-Retention Vertical Reels + Founder Authority Cuts",
      "Google Maps & Local Pack SEO Architecture (#1 City Intent)",
      "Custom High-Speed Conversion Landing Page (No Slow Templates)",
      "Meta Pixel + Conversions API + CRM / Google Sheet Sync",
      "Strict City Exclusivity Lock (Zero Direct Local Competitors)",
    ],
    outcomes: ["4.8× – 10× Avg ROI", "60% Lower Cost Per Lead"],
  },
  {
    id: "plan-enterprise",
    badge: "PLAN 03 · FLAGSHIP TECH & SCALE",
    name: "Enterprise Web & Multi-City Scale",
    tagline: "Bespoke React/3D web platforms paired with multi-region paid media domination.",
    cadence: "Dedicated Engineering + Growth Pod",
    idealFor: "Multi-branch brands, real estate developers, NRIs & national e-commerce",
    deliverables: [
      "Bespoke 3D / Interactive React Website or Customer Web App",
      "100% Client-Owned Codebase, Pixels, Ad Accounts & Data",
      "Omnichannel Paid Scaling Across Punjab, Delhi NCR & NRI Diaspora",
      "Full Case Study Documentary Shoot & Creator Seed Distribution",
      "Automated Lead Qualification, Calendar & WhatsApp Desk Routing",
    ],
    outcomes: ["0.6s Instant Load Speed", "+40% Retention Lift"],
  },
];

export const HEADLINE_STATS = [
  { value: "320+", label: "Happy Clients" },
  { value: "10×", label: "Average ROI" },
  { value: "60%", label: "Less Cost Per Lead" },
  { value: "14 Days", label: "To First Results" },
];

export const ENGINE_METRICS = [
  { value: "₹85L+", label: "Client Revenue Generated" },
  { value: "+312%", label: "Average Brand Growth" },
  { value: "4.8×", label: "Average Ad Return (ROAS)" },
  { value: "50+", label: "Local Brands Scaled" },
];

export const ACQUISITION_CHANNELS = [
  {
    num: "01",
    category: "Social Media",
    title: "Instagram Content Management",
    metric: "380% Average Profile Growth",
    desc: "We transform your Instagram profile into a lead-generating machine that attracts high-ticket local clients on autopilot — every single day.",
    bullets: [
      "Daily premium Reels & carousel posts",
      "Story sequences that convert viewers",
      "City-level hashtag & geo domination",
    ],
  },
  {
    num: "02",
    category: "Paid Reach",
    title: "Facebook Content Management",
    metric: "4.8× Average Ad ROAS",
    desc: "We engineer and manage your entire Facebook presence — from scroll-stopping content to precision-targeted ads that flood your calendar with booked appointments.",
    bullets: [
      "Hyper-local audience targeting",
      "High-converting ad creatives",
      "Retargeting sequences that close deals",
    ],
  },
  {
    num: "03",
    category: "Organic Growth",
    title: "Search Engine Optimization (SEO)",
    metric: "#1 Google Rankings",
    desc: "We plant your business at the #1 position on Google so that every person in your city searching for your service finds you first — and only you.",
    bullets: [
      "Google Maps & Local Pack domination",
      "On-page & technical SEO architecture",
      "City-specific keyword targeting",
    ],
  },
];

export const ENGINEERING_TABS = [
  {
    id: "web",
    title: "Web & 3D Ecosystems",
    desc: "We build lightning-fast websites and interactive conversion experiences that turn cold clicks into booked appointments. Zero bloated themes — only clean React architecture.",
    video: FEATURED_WEB_DEMO.src,
    poster: FEATURED_WEB_DEMO.poster,
    aspect: "landscape" as const,
    stats: ["0.6s First Paint", "+40% Retention", "100% Client-Owned Code"],
  },
  {
    id: "app",
    title: "Automation & Interactive Apps",
    desc: "Custom lead qualification flows, WhatsApp instant notifications, Google Sheet CRM sync, and high-converting calculators tailored to your sales team.",
    video: "/assets/cms/dev_vid_app.mp4",
    poster: "/assets/thumbs/dev_vid_app.jpg",
    aspect: "portrait" as const,
    stats: ["2× Overnight Bookings", "Zero Dropped Leads", "Instant Sheet + Gmail Sync"],
  },
  {
    id: "seo",
    title: "Local SEO & Storefront Scale",
    desc: "We engineer your search and social discovery together — technical schema, Local Pack velocity, and city-wide reel authority — to capture buyers every day.",
    video: "/assets/video_9.mp4",
    poster: "/assets/thumbs/video_9.jpg",
    aspect: "portrait" as const,
    stats: ["#1 Local Map Pack", "2M+ Regional Views", "98% Top-Pack CTR"],
  },
];

export const SERVICE_PILLARS = [
  {
    code: "01",
    name: "Organic Growth Strategy",
    stat: "Compounding Local Authority",
    tagline: "Zero dead boosted posts — durable content distribution.",
    summary: "Daily editorial calendars synchronized with seasonal buying waves and regional Punjab storytelling.",
  },
  {
    code: "02",
    name: "Social Media Marketing",
    stat: "380% Profile Growth",
    tagline: "Turn followers across Instagram & Facebook into buyers.",
    summary: "Full-stack creative scripting, community conversion flows, and verified regional profile authority.",
  },
  {
    code: "03",
    name: "Personal Branding Strategy",
    stat: "213K+ Follower Playbooks",
    tagline: "Turn business owners into trusted household names.",
    summary: "Founder positioning, on-camera direction, and authority reels that build instant showroom trust.",
  },
  {
    code: "04",
    name: "Paid Media (Meta & Google)",
    stat: "4.8× – 10× ROAS",
    tagline: "Every ₹1 engineered to return ₹5+ trackable pipeline.",
    summary: "Multi-stage custom pixel funnels, local geo-fencing across 7 Punjab cities, and aggressive CPA cutting (-60%).",
  },
  {
    code: "05",
    name: "Web & App Development",
    stat: "+40% Retention · 0.6s Load",
    tagline: "Bespoke React & cloud architectures built in-house.",
    summary: "Hand-crafted luxury web platforms and interactive booking experiences with zero template bloat.",
  },
  {
    code: "06",
    name: "Creative Content & Reels",
    stat: "2M+ Organic Views",
    tagline: "High-retention 9:16 vertical cinematography.",
    summary: "Studio shoots, 3-second thumb-stop hooks, rapid motion pacing, and ad-ready variations.",
  },
];

export const FOUNDER_PROFILE = {
  name: "Ansh Khatri",
  role: "Founder & CEO · The Viral Architect",
  headline: "Architecting Punjab's Digital Empire.",
  quote:
    "If your marketing isn't generating a massive, measurable ROI, it's not marketing — it's charity.",
  bio: "Ansh Khatri doesn't just run agencies; he builds local empires. With a deep mastery of consumer psychology and aggressive performance marketing, Ansh has scaled Reach Forever into the premier growth partner for ambitious businesses across Punjab and beyond. Every strategy, every rupee of ad spend, and every creative asset is engineered with one goal: measurable revenue.",
  stats: [
    { value: "₹85L+", label: "Revenue Generated" },
    { value: "100%", label: "Growth Guarantee" },
    { value: "3 yrs", label: "Market Dominance" },
  ],
};

export const STUDIO_COLLECTIVE = {
  badge: "In-House Execution Pod",
  title: "The Reach Forever Growth & Engineering Collective",
  desc: "Behind every campaign stands an integrated team of vertical reel directors, Meta & Google media buyers, SEO architects, and full-stack web engineers working synchronously under one roof in Jalandhar.",
  capabilities: [
    "Sub-second React & interactive landing builds — zero sluggish page-builder templates",
    "Same-day Meta Pixel + Conversions API + Google Sheets / Gmail CRM routing",
    "Full on-site scriptwriting, Punjabi/Hinglish hook direction & rapid editing turnaround",
    "100% client ownership of domains, source code, pixels, and creative libraries",
  ],
};

export const ABOUT_DATA = {
  headline: "We don't just run ads; we engineer growth.",
  intro:
    "Reach Forever is Punjab's premier digital marketing agency, dedicated to scaling local businesses into industry leaders through data-driven strategies, scroll-stopping content, and relentless execution.",
  vision:
    "To empower ambitious business owners with the tools, visibility, and authoritative brand presence they need to absolutely dominate their local markets. We envision a landscape where superior businesses get the superior attention they deserve.",
  mission:
    "To architect flawless, full-funnel digital systems that flood our clients' businesses with high-quality customers on autopilot. We bypass vanity metrics to focus strictly on what matters: your bottom line, aggressive ROI, and sustainable market domination.",
  pillars: [
    {
      num: "01",
      title: "Proof, Not Promises",
      desc: "We believe in transparent metrics and tangible ROI. If we can't measure it and prove its value, we don't do it.",
    },
    {
      num: "02",
      title: "Strict Category Exclusivity",
      desc: "If we scale your dental clinic, showroom, or real estate firm in your city, we refuse to work with direct local competitors.",
    },
    {
      num: "03",
      title: "Rapid 14-Day Execution",
      desc: "Your complete creative reels, conversion web infrastructure, and targeted ad funnels go live in 14 days—with month-to-month flexibility and 100% client asset ownership.",
    },
  ],
};

export const SERVICE_FAQS = [
  {
    q: "How long does it take to see results from ads?",
    a: "With our rapid launch system, your ads will be live within 14 days. Most of our local business clients start seeing highly qualified leads within the first 48 hours of the ads turning on.",
  },
  {
    q: "Do I have to sign a long-term contract?",
    a: "No. We believe in earning your business every single month. We operate on month-to-month agreements because we are confident our results will make you want to stay forever.",
  },
  {
    q: "Will I own my website and assets?",
    a: "100%. Any website we build, code we write, or ad account we set up for you is completely owned by you. We are your partners, not your gatekeepers.",
  },
  {
    q: "What does City Exclusivity mean?",
    a: "If we run ads for your specific service in your city, we will refuse to work with any direct competitor in that same city. We don't compete against our own clients.",
  },
];

export interface AgencyDocument {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  pages: string;
  updated: string;
  summary: string;
  sections: { heading: string; body: string }[];
  keyMetrics: string[];
}

export const AGENCY_DOCUMENTS: AgencyDocument[] = [
  {
    id: "doc-blueprint",
    code: "DOC-01",
    title: "The Arsenal of Digital Dominance",
    subtitle: "Meta Ads, Google SEO & Bespoke Web Architecture Brief",
    pages: "14-Day Sprint Manual",
    updated: "2026 Edition · Reach Forever",
    summary:
      "Complete technical manual detailing how Reach Forever replaces Boosted Posts with an integrated Instagram + Facebook + Google SEO + Bespoke React Web engine.",
    keyMetrics: ["₹1 In → ₹5+ Out Target", "4.8× Avg Ad ROAS", "100% Client Ownership"],
    sections: [
      {
        heading: "1. Client Acquisition System",
        body: "Three core engines run simultaneously: (01) Instagram Content Management (380% avg profile growth), (02) Facebook Precision Paid Media (4.8× avg ROAS & retargeting sequences), and (03) Google Local Pack SEO Architecture (#1 city search rankings).",
      },
      {
        heading: "2. Web & App Engineering",
        body: "Zero slow off-the-shelf templates. Custom React/web ecosystems engineered by Reach Forever to convert cold ad clicks into confirmed WhatsApp or calendar appointments.",
      },
      {
        heading: "3. Before vs. After Attribution",
        body: "Replace unpredictable 'Hope Marketing' with real-time ROI tracking across Jalandhar, Amritsar, Ludhiana, Phagwara, Chandigarh, Patiala, and Mohali.",
      },
    ],
  },
  {
    id: "doc-proof",
    code: "DOC-02",
    title: "Punjab Client Revenue & Proof Audit",
    subtitle: "₹85L+ Client Revenue & 50+ Local Brands Scaled Dossier",
    pages: "Verified Case Ledger",
    updated: "Certified Internal Report",
    summary:
      "Verified screenshots, client video testimonials, and growth trajectories spanning retail showrooms, clinics, real estate developers, gyms, and clothing brands.",
    keyMetrics: ["₹85L+ Client Revenue", "213K Top IG Follower Base", "320+ Happy Clients"],
    sections: [
      {
        heading: "Flagship Follower & Storefront Scale",
        body: "Gopal Algonkothi scaled from 950 to 213K+ verified Instagram followers; Brother Mobile World Valtoha grew from 1,120 to 165K+ IG followers; Magotra Arjun achieved verified 84K FB / 20.7K IG status; Aadhaar Super Market reached 61.7K IG + 30K FB.",
      },
      {
        heading: "High-Ticket Lead & Booking Velocity",
        body: "Delhi NCR Dental Implant Funnel surged +450%; Punjab Luxury Real Estate unlocked a ₹3.2 Cr 35-day pipeline; Bangalore Fitness Revival sold 185+ annual memberships in 60 days.",
      },
    ],
  },
  {
    id: "doc-standard",
    code: "DOC-03",
    title: "The Reach Standard & Exclusivity Charter",
    subtitle: "Month-to-Month Accountability & City-Lock Policy",
    pages: "Service Agreement Summary",
    updated: "Client Onboarding Policy",
    summary:
      "Why Reach Forever caps new onboarding at 3 local brands per month, requires no long-term lock-ins, and grants strict city-level competitor exclusivity.",
    keyMetrics: ["3 New Brands / Month Cap", "Zero Lock-In Contracts", "Strict City Exclusivity"],
    sections: [
      {
        heading: "City Exclusivity Protection",
        body: "When we launch your growth machine in your city and vertical, we lock that niche so your leads and regional attention belong exclusively to your brand.",
      },
      {
        heading: "Founder Philosophy — Ansh Khatri",
        body: "'If your marketing isn't generating a massive, measurable ROI, it's not marketing — it's charity.' Campaigns launch within 14 days with full asset ownership.",
      },
    ],
  },
];

export interface ClientReview {
  name: string;
  role: string;
  quote: string;
  metric: string;
  category: "Healthcare" | "Real Estate" | "Retail & Local" | "Tech & Web";
}

export const DEDUPED_REVIEWS: ClientReview[] = [
  {
    name: "Harpreet S.",
    role: "Dental Clinic, Ludhiana",
    metric: "120 Patients / Mo 1",
    category: "Healthcare",
    quote: "120 new patients in the first month. Their Meta Ads strategy is absolutely unmatched.",
  },
  {
    name: "Rajat Singh",
    role: "Local Gym Owner",
    metric: "Leads Since Day 14",
    category: "Tech & Web",
    quote:
      "Reach Forever completely changed my business. The website they built is flawless, and the leads haven't stopped coming since day 14.",
  },
  {
    name: "Gurjinder K.",
    role: "Real Estate, Amritsar",
    metric: "3× Leads in 6 Weeks",
    category: "Real Estate",
    quote: "3× leads in 6 weeks. Best ROI I've ever seen in 10 years of running marketing.",
  },
  {
    name: "Aman Verma",
    role: "Real Estate Broker",
    metric: "5× Funnel ROI",
    category: "Real Estate",
    quote:
      "We were wasting money on Facebook boost buttons. They took over, built a real funnel, and our ROI is sitting at 5x right now. Incredible team.",
  },
  {
    name: "Mandeep B.",
    role: "Salon Chain, Chandigarh",
    metric: "2× Bookings Overnight",
    category: "Tech & Web",
    quote: "Website bookings literally doubled overnight. Absolutely stunning execution.",
  },
  {
    name: "Rajveer S.",
    role: "Restaurant, Jalandhar",
    metric: "2M+ Reel Views",
    category: "Retail & Local",
    quote: "Online orders tripled. The reels they made went viral — 2 million+ views!",
  },
  {
    name: "Parminder H.",
    role: "Coaching Institute, Patiala",
    metric: "Page 5 → #1 in 45d",
    category: "Real Estate",
    quote: "Our Google ranking jumped from page 5 to #1 in just 45 days. Unreal results.",
  },
  {
    name: "Dr. S. Kaur",
    role: "Aesthetics Clinic, Phagwara",
    metric: "Luxury Authority",
    category: "Healthcare",
    quote:
      "The luxury design they gave my clinic is unmatched. Patients literally mention the website when they walk in the door. Best investment I made.",
  },
  {
    name: "Neha Sharma",
    role: "E-Commerce Founder",
    metric: "+40% User Retention",
    category: "Tech & Web",
    quote:
      "Reach Forever is unreal. Our old app was buggy and slow. They recoded it from scratch and our user retention went up 40%.",
  },
  {
    name: "Simran A.",
    role: "Boutique, Mohali",
    metric: "10× IG Growth",
    category: "Retail & Local",
    quote: "Instagram following grew 10× and sales followed. Pure gold strategy that works.",
  },
  {
    name: "Priya T.",
    role: "Interior Designer",
    metric: "Predictable Pipeline",
    category: "Retail & Local",
    quote:
      "If you want cheap work, go somewhere else. If you want a predictable system that actually makes you money, hire Reach Forever.",
  },
  {
    name: "Vikram D.",
    role: "Legal Consultant",
    metric: "Filled Calendar",
    category: "Real Estate",
    quote:
      "Highly professional. No jargon, no empty promises. They just built the systems, turned on the ads, and my calendar filled up.",
  },
];
