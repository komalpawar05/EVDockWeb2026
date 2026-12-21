import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Handshake,
  Headphones,
  Hotel,
  MapPin,
  Network,
  PenTool,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import EnquiryForm from "../components/EnquiryForm";

import PartnerImge from "../assets/partner-img.jpg";
import PartnerSection from "../components/PartnersSection";
import SectionHeading from "../components/Common/SectionHeading";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BackToTop from "../components/Common/BackToTop";

/* =========================================================
   SEO STRUCTURED DATA (JSON-LD)
========================================================= */
const partnerSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "EV Dock EV Charging Station Partnership & Franchise",
      serviceType: "EV Charging Infrastructure Partnership",
      provider: {
        "@type": "Organization",
        name: "EV Dock",
        url: "https://evdock.app",
        email: "evdockin@gmail.com",
        telephone: "+91-8369570907",
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      description:
        "Partner with EV Dock to set up an EV charging station franchise, monetize commercial or hotel parking spaces, or invest in fast AC/DC EV charging infrastructure across India.",
      url: "https://evdock.app/partner",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://evdock.app",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Partner With Us",
          item: "https://evdock.app/partner",
        },
      ],
    },
  ],
};

/* =========================================================
   CURRENT PARTNERS SHOWCASE (PAN-INDIA)
========================================================= */
const partnerRegions = [
  "All India",
  "West India",
  "South India",
  "North India",
  "Fleets & OCPI",
] as const;

type PartnerRegion = (typeof partnerRegions)[number];

const currentPartnerHubs = [
  {
    region: "West India" as PartnerRegion,
    category: "West India Hubs",
    partnerName: "Commercial, Airport & Business Parks",
    location: "Mumbai • Thane • Pune • Goa • Gujarat",
    chargers: "180+ Active Chargers",
    spec: "60 kW CCS2 DC & Type-2 14.8 kW AC",
    status: "Operational 24/7",
    accent: "from-[#1E5FA8] to-cyan-500",
  },
  {
    region: "South India" as PartnerRegion,
    category: "South India Hubs",
    partnerName: "Hotels, IT Parks & City Destinations",
    location: "Bengaluru • Hyderabad • Kochi • Vizag • Trivandrum",
    chargers: "145+ Guest & Public Bays",
    spec: "60 kW / 30 kW DC & Type-2 14.8 kW AC",
    status: "Operational 24/7",
    accent: "from-[#4B4FAE] to-indigo-500",
  },
  {
    region: "North India" as PartnerRegion,
    category: "North India & Corridors",
    partnerName: "Metro, Leisure & Highway Plazas",
    location: "Delhi NCR • Gurugram • Udaipur • Rishikesh",
    chargers: "110+ Fast Charging Guns",
    spec: "DC Fast CCS2 & Dual-Connector AC",
    status: "Operational 24/7",
    accent: "from-cyan-500 to-blue-600",
  },
  {
    region: "Fleets & OCPI" as PartnerRegion,
    category: "Enterprise & EV Fleets",
    partnerName: "Last-Mile, Cab & OCPI Roaming Depots",
    location: "Pan-India • 30+ Cities Connected",
    chargers: "85+ Dedicated Fleet Bays",
    spec: "RFID, Auto-Charge & OCPI Enabled",
    status: "Operational 24/7",
    accent: "from-[#7A3FAF] to-[#C93C8F]",
  },
];

/* =========================================================
   BECOME A PARTNER — PARTNERSHIP TYPES
========================================================= */
const partnerTypes = [
  {
    icon: Building2,
    number: "01",
    title: "Property Owners",
    description:
      "Transform commercial, residential and destination properties into connected EV charging locations.",
  },
  {
    icon: Hotel,
    number: "02",
    title: "Hotels & Hospitality",
    description:
      "Give guests a premium EV experience while creating a smarter mobility amenity for your property.",
  },
  {
    icon: Store,
    number: "03",
    title: "Businesses & Retail",
    description:
      "Attract EV customers and turn charging infrastructure into a valuable business advantage.",
  },
  {
    icon: TrendingUp,
    number: "04",
    title: "Investors & Entrepreneurs",
    description:
      "Explore scalable EV charging opportunities and build a future-ready mobility business.",
  },
];

/* =========================================================
   BENEFITS
========================================================= */
const benefits = [
  {
    icon: Zap,
    title: "Smart Infrastructure",
    text: "Reliable charging infrastructure designed for modern business locations.",
  },
  {
    icon: Network,
    title: "Connected Technology",
    text: "Digital tools that connect charging hardware, operations and customers.",
  },
  {
    icon: Users,
    title: "Dedicated Support",
    text: "Support across planning, installation, operations and ongoing growth.",
  },
  {
    icon: TrendingUp,
    title: "Built to Scale",
    text: "Create an EV charging business that can grow with market demand.",
  },
];

/* =========================================================
   HOW IT WORKS STEPS
========================================================= */
const howItWorksSteps = [
  {
    number: "01",
    title: "Discover",
    shortText: "Share your location, property, or business goals.",
    detailTitle: "Site & Power Feasibility Check",
    detailText:
      "Share your parking capacity, city, and available electrical load. Our team evaluates EV traffic potential and recommends the ideal charger mix.",
    timeline: "Day 1 – 2",
    deliverable: "Site Feasibility & ROI Report",
    icon: Search,
    accent: "from-[#1E5FA8] to-cyan-500",
    badgeBg: "bg-[#1E5FA8]/10 text-[#1E5FA8]",
  },
  {
    number: "02",
    title: "Plan",
    shortText: "We assess requirements and design your station blueprint.",
    detailTitle: "Hardware, Layout & DISCOM Blueprint",
    detailText:
      "We finalize AC/DC charger sizing, civil bay markings, earthing specs, and commercial partnership terms tailored to your property.",
    timeline: "Day 3 – 7",
    deliverable: "3D Bay Layout & Load Plan",
    icon: PenTool,
    accent: "from-[#4B4FAE] to-indigo-500",
    badgeBg: "bg-[#4B4FAE]/10 text-[#4B4FAE]",
  },
  {
    number: "03",
    title: "Launch",
    shortText: "Bring your charging infrastructure online with EV Dock.",
    detailTitle: "Turnkey Installation & App Go-Live",
    detailText:
      "Certified engineers install, test, and commission your chargers—publishing your station live on the EV Dock App, Google Maps, and RFID network.",
    timeline: "Week 2 – 3",
    deliverable: "Live OCPP & UPI Commissioning",
    icon: Zap,
    accent: "from-cyan-500 to-blue-600",
    badgeBg: "bg-cyan-50 text-cyan-700",
  },
  {
    number: "04",
    title: "Operate",
    shortText: "Monitor performance and receive automated daily payouts.",
    detailTitle: "24/7 NOC Monitoring & T+1 Settlements",
    detailText:
      "Track live kWh sessions, charger health, and automated bank settlements from your Partner CMS while our NOC team handles remote diagnostics.",
    timeline: "Ongoing 24/7",
    deliverable: "Live Partner CMS & Daily Payouts",
    icon: TrendingUp,
    accent: "from-[#7A3FAF] to-[#C93C8F]",
    badgeBg: "bg-[#7A3FAF]/10 text-[#7A3FAF]",
  },
];

/* =========================================================
   SERVICES
========================================================= */
const services = [
  "Site assessment",
  "Charging hardware",
  "Installation & commissioning",
  "Smart charging platform",
  "Operations support",
  "Maintenance assistance",
  "Digital visibility",
  "Marketing support",
];

/* =========================================================
   ANIMATION
========================================================= */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* =========================================================
   COMPONENT
========================================================= */
const Partner = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [activeRegion, setActiveRegion] = useState<PartnerRegion>("All India");

  const currentStep = howItWorksSteps[activeStep];
  const filteredHubs =
    activeRegion === "All India"
      ? currentPartnerHubs
      : currentPartnerHubs.filter((hub) => hub.region === activeRegion);

  return (
    <>
      {/* ================= SEO META TAGS ================= */}
      <Helmet>
        <title>
          EV Charging Station Franchise & Partnership in India | EV Dock
        </title>
        <meta
          name="description"
          content="Partner with EV Dock to launch an EV charging station franchise, monetize your parking space, or install fast CCS2 DC and AC EV chargers across India. End-to-end CMS, installation, and T+1 payouts."
        />
        <meta
          name="keywords"
          content="EV charging station franchise India, EV charging business, host EV charger, parking space EV charging, EV charging partner India, commercial EV chargers, CCS2 DC fast charger franchise, EV Dock partner"
        />
        <link rel="canonical" href="https://evdock.app/partner" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="EV Charging Station Franchise & Partnership in India | EV Dock"
        />
        <meta
          property="og:description"
          content="Turn your property, hotel, retail plaza, or investment into a revenue-generating EV charging hub with EV Dock's smart charging network."
        />
        <meta property="og:url" content="https://evdock.app/partner" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="EV Dock" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Partner With EV Dock | EV Charging Franchise & Hosting India"
        />
        <meta
          name="twitter:description"
          content="Build a scalable EV charging business in India with turnkey installation, OCPP CMS, and automated payouts."
        />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(partnerSchema)}
        </script>
      </Helmet>

      <main className="overflow-hidden bg-white text-slate-900">
        <Navbar />

        {/* =====================================================
1. MINIMAL HERO BANNER
        ====================================================== */}
        <section className="relative isolate overflow-hidden bg-[#06111f]">
          <div className="absolute inset-0 -z-20">
            <img
              src={PartnerImge}
              alt="EV Dock commercial EV charging station franchise and partnership network in India"
              className="h-full w-full object-cover object-center opacity-40"
            />
          </div>

          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#06111f]/75 via-[#06111f]/80 to-[#06111f]" />

          <div className="relative z-10 mx-auto max-w-4xl px-5 pb-16 pt-28 text-center sm:px-8 md:pb-20 md:pt-36">
            <motion.div initial="hidden" animate="visible" variants={fadeUp}>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/80">
                  Partner With EV Dock
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-bold leading-[1.06] tracking-[-0.04em] text-white sm:text-5xl md:text-[56px]">
                Build the future of{" "}
                <span className="bg-gradient-to-r from-[#6FA8FF] via-[#A78BFA] to-[#F29AC2] bg-clip-text text-transparent">
                  EV charging.
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-slate-300 md:text-base">
                Turn your property into a smart EV charging destination with EV
                Dock&apos;s complete network, technology, and support.
              </p>

              <div className="mt-8">
                <a
                  href="#partner-form"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#06111f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-300"
                >
                  Become a Partner
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* =====================================================
2. CURRENT PARTNERS (PAN-INDIA + REGION FILTER)
        ====================================================== */}
        <div id="current-partners">
          <PartnerSection />

          <section
            aria-label="Current EV Dock Pan-India Charging Partners"
            className="relative border-t border-slate-100 bg-white py-16 md:py-24"
          >
            <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
              {/* Header Row */}
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <SectionHeading
                  eyebrow="PAN-INDIA NETWORK"
                  title="Live EV charging hubs"
                  highlight="across India."
                  description="Trusted by hotels, IT parks, highway plazas, and EV fleet depots across 30+ Indian cities with 24/7 CCS2 DC fast and Type-2 AC charging."
                />

                <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-emerald-200 bg-emerald-50/90 px-4 py-2 text-xs font-bold text-emerald-700 shadow-sm lg:self-end">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                  <span>520+ Live Pan-India Chargers</span>
                </div>
              </div>

              {/* Interactive Region Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter EV charging hubs by region"
                className="mt-8 flex flex-wrap gap-2"
              >
                {partnerRegions.map((region) => {
                  const isActive = activeRegion === region;
                  return (
                    <button
                      key={region}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveRegion(region)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-[#08111F] text-white shadow-md"
                          : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-200 hover:bg-blue-50/60 hover:text-[#1E5FA8]"
                      }`}
                    >
                      {region}
                    </button>
                  );
                })}
              </div>

              {/* Cards Grid */}
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <AnimatePresence mode="popLayout">
                  {filteredHubs.map((hub, index) => (
                    <motion.article
                      key={hub.partnerName}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, delay: index * 0.05 }}
                      itemScope
                      itemType="https://schema.org/Place"
                      className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-slate-200/90 bg-[#F8FAFC] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-[0_18px_40px_rgba(15,23,42,0.07)]"
                    >
                      {/* Top Gradient Accent Bar */}
                      <div
                        aria-hidden="true"
                        className={`absolute left-0 right-0 top-0 h-1 bg-gradient-to-r ${hub.accent} opacity-80 transition-opacity group-hover:opacity-100`}
                      />

                      <div>
                        <div className="flex items-center justify-between gap-2 pt-1">
                          <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1E5FA8]">
                            {hub.category}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                            <CheckCircle2
                              size={13}
                              className="shrink-0 text-emerald-500"
                            />
                            {hub.status}
                          </span>
                        </div>

                        <h3
                          itemProp="name"
                          className="mt-4 text-base font-bold leading-snug text-slate-950"
                        >
                          {hub.partnerName}
                        </h3>

                        <p
                          itemProp="address"
                          className="mt-2 flex items-start gap-1.5 text-xs font-medium leading-relaxed text-slate-500"
                        >
                          <MapPin
                            size={13}
                            className="mt-0.5 shrink-0 text-[#4B4FAE]"
                          />
                          <span>{hub.location}</span>
                        </p>
                      </div>

                      <div className="mt-6 space-y-1.5 border-t border-slate-200/80 pt-4">
                        <p className="text-sm font-bold text-slate-900">
                          {hub.chargers}
                        </p>
                        <p className="inline-flex items-center gap-1.5 rounded-md bg-white px-2 py-1 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200/80">
                          <Zap size={11} className="text-[#1E5FA8]" />
                          {hub.spec}
                        </p>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>

              {/* Bottom Mini CTA Strip */}
              <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-6 py-4 sm:flex-row sm:items-center">
                <p className="text-xs font-medium text-slate-600 sm:text-sm">
                  Don&apos;t see your city listed? We install turnkey EV
                  charging stations across all Tier-1, Tier-2, and highway
                  locations in India.
                </p>
                <a
                  href="#partner-form"
                  className="group inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#1E5FA8] transition hover:text-[#174d8a] sm:text-sm"
                >
                  List your location
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>
          </section>
        </div>

        {/* =====================================================
3. BECOME A PARTNER (PARTNERSHIP TYPES)
        ====================================================== */}
        <section
          id="become-partner"
          className="relative overflow-hidden bg-[#f8fafc] py-16 md:py-20"
        >
          <div className="pointer-events-none absolute right-0 top-0 h-[350px] w-[350px] rounded-full bg-blue-100/40 blur-[110px]" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-violet-100/30 blur-[100px]" />

          <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <motion.div
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:sticky lg:top-24 lg:self-start"
              >
                <SectionHeading
                  eyebrow="BECOME A PARTNER"
                  title="One network."
                  highlight="Many possibilities."
                  description="Join our growing ecosystem of current partners—choose the partnership model that fits your business."
                />

                <a
                  href="#partner-form"
                  className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#1E5FA8] px-5 py-2.5 text-[11px] font-semibold text-white shadow-[0_8px_25px_rgba(30,95,168,0.2)] transition hover:-translate-y-0.5 hover:bg-[#174d8a]"
                >
                  Apply to Become a Partner
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </motion.div>

              <div className="space-y-2">
                {partnerTypes.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: 25 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.5, delay: index * 0.08 }}
                      className="group"
                    >
                      <a
                        href="#partner-form"
                        className="relative flex items-center gap-4 overflow-hidden rounded-2xl border border-slate-200 bg-white px-4 py-4 transition-all duration-300 hover:-translate-x-1 hover:border-blue-200 hover:shadow-[0_12px_35px_rgba(15,23,42,0.07)] md:px-5"
                      >
                        <span className="w-6 shrink-0 text-[10px] font-semibold text-slate-300">
                          {item.number}
                        </span>
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-[#4B4FAE] transition-all duration-300 group-hover:bg-blue-50 group-hover:text-[#1E5FA8]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold text-slate-900">
                            {item.title}
                          </h3>
                          <p className="mt-1 line-clamp-1 text-xs text-slate-500">
                            {item.description}
                          </p>
                        </div>
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all duration-300 group-hover:border-[#1E5FA8] group-hover:bg-[#1E5FA8] group-hover:text-white">
                          <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </div>
                        <div className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#1E5FA8] to-[#7A3FAF] transition-transform duration-500 group-hover:scale-x-100" />
                      </a>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
4. PARTNERSHIP MODELS
        ====================================================== */}
        <section id="partnership-models" className="bg-white py-24 md:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <SectionHeading
                centered
                eyebrow="PARTNERSHIP MODELS"
                title="Choose the opportunity"
                highlight="that fits your business."
                description="Flexible EV charging franchise, hosting, and investment models designed for India's fast-growing mobility market."
                containerClassName="mx-auto"
              />
            </div>

            <div className="mt-14 grid gap-5 lg:grid-cols-12">
              {/* Franchise */}
              <div className="relative overflow-hidden rounded-[34px] bg-[#08111F] p-9 text-white md:p-10 lg:col-span-6">
                <div className="absolute right-[-80px] top-[-80px] h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
                <div className="relative">
                  <span className="inline-flex rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-xs font-bold tracking-[0.15em] text-blue-300">
                    MOST POPULAR
                  </span>
                  <div className="mt-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600">
                    <Zap className="h-7 w-7 text-white" />
                  </div>
                  <p className="mt-8 text-xs font-bold tracking-[0.2em] text-blue-300">
                    EV CHARGING FRANCHISE
                  </p>
                  <h3 className="mt-3 max-w-lg text-3xl font-bold">
                    Build your own EV charging business.
                  </h3>
                  <p className="mt-4 max-w-xl leading-7 text-slate-400">
                    Launch and operate an EV charging destination with EV
                    Dock&apos;s technology, infrastructure and operational
                    support.
                  </p>
                  <a
                    href="#partner-form"
                    className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-blue-50"
                  >
                    Explore franchise
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>

              {/* Property */}
              <div className="rounded-[34px] border border-slate-200 bg-slate-50/70 p-9 md:p-10 lg:col-span-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#1E5FA8]">
                  <Building2 className="h-7 w-7" />
                </div>
                <p className="mt-8 text-xs font-bold tracking-[0.2em] text-[#1E5FA8]">
                  PROPERTY
                </p>
                <h3 className="mt-3 text-xl font-bold text-slate-950">
                  Turn your property into an EV destination.
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Hotels, offices, retail, residential communities and
                  destination locations.
                </p>
                <a
                  href="#partner-form"
                  className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#1E5FA8]"
                >
                  Partner your property
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              {/* Investment */}
              <div className="rounded-[34px] border border-violet-100 bg-gradient-to-br from-violet-50 to-blue-50 p-9 md:p-10 lg:col-span-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#7A3FAF] shadow-sm">
                  <TrendingUp className="h-7 w-7" />
                </div>
                <p className="mt-8 text-xs font-bold tracking-[0.2em] text-[#7A3FAF]">
                  INVESTMENT
                </p>
                <h3 className="mt-3 text-xl font-bold text-slate-950">
                  Explore scalable EV opportunities.
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Flexible opportunities aligned with your location, goals and
                  investment strategy.
                </p>
                <a
                  href="#partner-form"
                  className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#7A3FAF]"
                >
                  Discuss opportunity
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
5. WHY EV DOCK
        ====================================================== */}
        <section className="relative overflow-hidden bg-[#07111F] py-24 md:py-28">
          <div className="absolute right-[-150px] top-[-180px] h-[550px] w-[550px] rounded-full bg-blue-600/20 blur-[140px]" />
          <div className="absolute bottom-[-150px] left-[-150px] h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[140px]" />

          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid items-center gap-16 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <SectionHeading
                  eyebrow="WHY EV DOCK"
                  title="More than"
                  titleClassName="whitespace-nowrap text-white"
                  highlight=" charging."
                  stacked={false}
                  description="Connected infrastructure, smart technology and dedicated support for better charging destinations."
                />
                <a
                  href="#partner-form"
                  className="group mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-slate-950 transition hover:bg-blue-50"
                >
                  Talk to our partnership team
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {benefits.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08 }}
                      className="group rounded-[28px] border border-white/10 bg-white/[0.045] p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#1E5FA8]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-6 text-lg font-bold text-white transition group-hover:text-slate-950">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-400 transition group-hover:text-slate-600">
                        {item.text}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
6. HOW IT WORKS
        ====================================================== */}
        <section
          id="how-it-works"
          className="relative overflow-hidden bg-white py-20 md:py-28"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute right-[-120px] top-[-120px] h-[340px] w-[340px] rounded-full bg-blue-100/50 blur-[110px]" />
            <div className="absolute bottom-[-120px] left-[-120px] h-[340px] w-[340px] rounded-full bg-violet-100/50 blur-[110px]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
            <div className="mx-auto max-w-2xl text-center">
              <SectionHeading
                centered
                eyebrow="HOW IT WORKS"
                title="Your location."
                highlight="Our expertise."
                stacked={false}
                description="From the first site check to a live revenue-generating EV charging hub, we handle every step."
                containerClassName="mx-auto"
              />
            </div>

            <div className="relative mt-14">
              <div
                aria-hidden="true"
                className="absolute left-[12%] right-[12%] top-[34px] hidden h-[2px] bg-slate-200/80 lg:block"
              >
                <motion.div
                  className="h-full bg-gradient-to-r from-[#1E5FA8] via-[#4B4FAE] to-[#7A3FAF]"
                  initial={false}
                  animate={{
                    width: `${
                      (activeStep / (howItWorksSteps.length - 1)) * 100
                    }%`,
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {howItWorksSteps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = activeStep === index;
                  const isCompleted = index <= activeStep;

                  return (
                    <motion.button
                      key={step.number}
                      type="button"
                      onClick={() => setActiveStep(index)}
                      onMouseEnter={() => setActiveStep(index)}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`group relative flex flex-col justify-between rounded-[26px] border p-6 text-left transition-all duration-300 ${
                        isActive
                          ? "-translate-y-1.5 border-[#1E5FA8]/40 bg-white shadow-[0_22px_55px_rgba(30,95,168,0.12)]"
                          : "border-slate-200/90 bg-[#F8FAFC]/80 hover:border-slate-300 hover:bg-white hover:shadow-[0_14px_35px_rgba(15,23,42,0.06)]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div
                            className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 ${
                              isActive
                                ? `bg-gradient-to-br ${step.accent} text-white shadow-md`
                                : isCompleted
                                ? "bg-[#1E5FA8]/10 text-[#1E5FA8]"
                                : "border border-slate-200 bg-white text-slate-500 group-hover:border-[#1E5FA8]/30 group-hover:text-[#1E5FA8]"
                            }`}
                          >
                            <Icon className="h-5 w-5" strokeWidth={1.9} />
                          </div>
                          <span
                            className={`rounded-full px-3 py-1 text-[11px] font-bold tracking-wider transition-colors ${
                              isActive
                                ? step.badgeBg
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            Step {step.number}
                          </span>
                        </div>
                        <h3 className="mt-6 text-lg font-bold tracking-tight text-slate-950">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-500">
                          {step.shortText}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-slate-200/70 pt-3.5">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                          <Clock size={12} className="text-[#1E5FA8]" />
                          {step.timeline}
                        </span>
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 ${
                            isActive
                              ? "bg-[#1E5FA8] text-white"
                              : "bg-slate-100 text-slate-400 group-hover:bg-[#1E5FA8]/10 group-hover:text-[#1E5FA8]"
                          }`}
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-[28px] border border-slate-800 bg-gradient-to-r from-[#07111F] via-[#0B192E] to-[#081324] p-6 text-white shadow-[0_24px_60px_rgba(7,17,31,0.16)] sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.number}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center"
                >
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
                        Stage {currentStep.number} • {currentStep.timeline}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                        <CheckCircle2 size={14} />
                        {currentStep.deliverable}
                      </span>
                    </div>
                    <h4 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-2xl">
                      {currentStep.detailTitle}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {currentStep.detailText}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <a
                      href="#partner-form"
                      className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-xs font-bold text-slate-950 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50 sm:text-sm"
                    >
                      <span>Start Step 01</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* =====================================================
7. PRODUCTS & SERVICES
        ====================================================== */}
        <section className="bg-slate-50 py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid items-center gap-16 lg:grid-cols-2">
              <div>
                <SectionHeading
                  eyebrow="PRODUCTS & SERVICES"
                  title="Everything you need to"
                  highlight="build your EV destination."
                  description="From hardware and installation to software and ongoing support, EV Dock brings your charging network together."
                />
                <a
                  href="#partner-form"
                  className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#1E5FA8] px-5 py-2.5 text-[11px] font-semibold text-white shadow-[0_8px_25px_rgba(30,95,168,0.2)] transition hover:-translate-y-0.5 hover:bg-[#174d8a]"
                >
                  Talk to our team
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {services.map((service, index) => (
                  <motion.div
                    key={service}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-1 hover:border-blue-100 hover:shadow-lg"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50">
                      <Check className="h-4 w-4 text-emerald-500" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      {service}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
8. PARTNER FORM
        ====================================================== */}
        <section
          id="partner-form"
          className="relative overflow-hidden bg-white py-24 md:py-28"
        >
          <div className="absolute right-[-200px] top-[-150px] h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[130px]" />
          <div className="absolute bottom-[-200px] left-[-150px] h-[450px] w-[450px] rounded-full bg-violet-500/10 blur-[130px]" />

          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid items-start gap-14 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  eyebrow="LET'S WORK TOGETHER"
                  title="Ready to become"
                  highlight="an EV Dock partner?"
                  description="Tell us about your opportunity. Our partnership team will connect with you to understand your location, goals and requirements."
                />

                <div className="mt-9 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50">
                      <ShieldCheck className="h-5 w-5 text-emerald-500" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">
                        Partnership-focused support
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        Get guidance based on your opportunity and business
                        goals.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50">
                      <Headphones className="h-5 w-5 text-[#1E5FA8]" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">
                        Speak with our team
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        Discuss your location, requirements and partnership
                        goals.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50">
                      <Sparkles className="h-5 w-5 text-[#7A3FAF]" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">
                        Build for the future
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        Create a smarter EV destination with scalable
                        technology.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <EnquiryForm />
            </div>
          </div>
        </section>

        {/* =====================================================
9. FINAL CTA
        ====================================================== */}
        <section className="px-6 pb-24">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[40px] bg-[#07111F] px-7 py-20 text-center md:px-16">
            <div className="absolute right-[-100px] top-[-150px] h-96 w-96 rounded-full bg-blue-600/20 blur-[100px]" />
            <div className="absolute bottom-[-150px] left-[-100px] h-96 w-96 rounded-full bg-violet-600/20 blur-[100px]" />
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg,#fff 1px,transparent 1px)",
                backgroundSize: "50px 50px",
              }}
            />

            <div className="relative mx-auto max-w-3xl text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06]">
                <Handshake className="h-5 w-5 text-blue-300" />
              </div>

              <h2 className="mt-6 text-3xl font-bold leading-[1.05] tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
                Let&apos;s build the EV future{" "}
                <span className="bg-gradient-to-r from-blue-300 to-violet-300 bg-clip-text text-transparent">
                  together.
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
                Have a property, business, or investment opportunity? Let&apos;s
                explore what we can build together.
              </p>

              <div className="mt-7">
                <a
                  href="#partner-form"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50"
                >
                  Start a conversation
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>

              <div className="mx-auto mt-7 flex items-center justify-center gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
                <span className="h-px w-8 bg-white/10" />
                EV infrastructure • Partnerships • Growth
                <span className="h-px w-8 bg-white/10" />
              </div>
            </div>
          </div>
        </section>

        <Footer />
        <BackToTop />
      </main>
    </>
  );
};

export default Partner;