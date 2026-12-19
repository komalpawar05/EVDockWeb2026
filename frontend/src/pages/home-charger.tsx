import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  CheckCircle2,
  ChevronDown,
  Gauge,
  Home,
  Lock,
  Plug,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wifi,
  Zap,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BackToTop from "../components/Common/BackToTop";
import SectionHeading from "../components/Common/SectionHeading";

/* =========================================================
   DATA: EV CHARGER RANGE
========================================================= */

const chargerOptions = [
  {
    power: "3.3 kW",
    title: "AC Home Charger",
    text: "Compact and reliable Type-2 AC charger for overnight everyday EV charging in home garages and apartment parking.",
    tag: "Home",
    type: "Type-2 AC",
    feature: "Everyday Charging",
    idealFor: "2-wheelers & compact EVs",
  },
  {
    power: "7.4 kW",
    title: "Smart AC Charger",
    text: "Fast single-phase home EV charging with smart app control, RFID access and safety protection for residential parking.",
    tag: "Most Popular",
    type: "Type-2 AC",
    feature: "Smart App Control",
    idealFor: "Electric cars & SUVs",
  },
  {
    power: "14 kW",
    title: "Dual CCS2 Charger",
    text: "Fast and dependable charging with dual CCS2 connectors built for simultaneous multi-vehicle charging.",
    tag: "Dual Connector",
    type: "Dual CCS2",
    feature: "Multi-Vehicle",
    idealFor: "Offices, hotels & fleets",
  },
  {
    power: "22 kW",
    title: "High-Power AC Charger",
    text: "Three-phase high-power AC charger engineered for compatible EVs, gated housing societies and commercial parking.",
    tag: "High Power",
    type: "Type-2 AC",
    feature: "3-Phase Fast AC",
    idealFor: "Societies & commercial hubs",
  },
  {
    power: "Hybrid",
    title: "Type-2 + 3.3 kW Hybrid Charger",
    text: "Versatile multi-standard hybrid charger supporting both Type-2 AC and 3.3 kW sockets for mixed EV requirements.",
    tag: "Hybrid",
    type: "Type-2 + 3.3 kW",
    feature: "Multi-Standard",
    idealFor: "2W, 3W & 4W parking",
  },
];

/* =========================================================
   DATA: FEATURES & INSTALLATION
========================================================= */

const features = [
  {
    icon: Smartphone,
    title: "Smart App Connectivity",
    text: "Start, stop, schedule and monitor your EV charging sessions remotely from the EV Dock mobile app.",
  },
  {
    icon: ShieldCheck,
    title: "Built-In Safety Protection",
    text: "Engineered with surge, over-current, earth-leakage and thermal protection for safe daily charging.",
  },
  {
    icon: Wifi,
    title: "Real-Time Status & Alerts",
    text: "Stay updated on live charging progress, energy consumed and session history through connected telemetry.",
  },
  {
    icon: Lock,
    title: "Secure RFID & Access Control",
    text: "Prevent unauthorised usage in shared apartment or office parking with controlled RFID and app access.",
  },
];

const installationSteps = [
  {
    number: "01",
    title: "Choose Your Charger",
    text: "Pick the right AC or hybrid charger based on your EV model, parking type and daily driving range.",
  },
  {
    number: "02",
    title: "Site & Load Assessment",
    text: "Our technicians inspect your parking bay, sanctioned electrical load and wiring route.",
  },
  {
    number: "03",
    title: "Professional Installation",
    text: "Clean, safety-compliant wall-mount or pedestal installation with testing and commissioning.",
  },
  {
    number: "04",
    title: "Plug In & Charge",
    text: "Connect your EV, pair with the EV Dock app and enjoy reliable everyday charging.",
  },
];

const faqs = [
  {
    q: "Which AC charger is best for home EV charging in India?",
    a: "For most electric cars and SUVs, a 7.4 kW Smart AC Type-2 charger offers the best balance of overnight charging speed and single-phase home compatibility. For two-wheelers or light daily commuting, a 3.3 kW charger is usually sufficient.",
  },
  {
    q: "Can EV Dock install chargers in apartment or housing society parking?",
    a: "Yes. We conduct a site and electrical load assessment and coordinate clean installation in individual home garages, dedicated society parking bays, offices and commercial spaces across Mumbai, Thane and major Indian cities.",
  },
  {
    q: "What is the difference between 7.4 kW and 22 kW AC chargers?",
    a: "A 7.4 kW charger runs on a single-phase connection and suits most Indian homes, while a 22 kW charger requires a three-phase connection and delivers faster AC charging for compatible EVs, residential societies and commercial sites.",
  },
  {
    q: "Do EV Dock chargers work with all electric vehicles?",
    a: "Our Type-2 AC chargers support standard electric four-wheelers in India, the 14 kW Dual CCS2 model serves CCS2-compatible EVs, and the Type-2 + 3.3 kW Hybrid charger handles both cars and two/three-wheelers.",
  },
];

/* =========================================================
   PRODUCT VISUAL
========================================================= */

const ChargerVisual = () => {
  return (
    <div
      aria-label="EV Dock 7.4 kW Smart AC Home Charger visual preview"
      className="relative mx-auto flex h-[500px] w-full max-w-[580px] items-center justify-center sm:h-[540px]"
    >
      <div className="absolute h-[360px] w-[360px] rounded-full bg-blue-500/20 blur-[120px]" />
      <div className="absolute right-6 top-16 h-44 w-44 rounded-full bg-violet-500/20 blur-[100px]" />
      <div className="absolute bottom-4 left-10 h-36 w-36 rounded-full bg-cyan-400/10 blur-[80px]" />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="absolute h-[410px] w-[410px] rounded-full border border-white/10"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        className="absolute h-[340px] w-[340px] rounded-full border border-dashed border-blue-300/20"
      />

      {/* Charger Body */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-20"
      >
        <div className="absolute -bottom-6 left-1/2 h-8 w-40 -translate-x-1/2 rounded-full bg-black/50 blur-xl" />

        <div className="relative h-[340px] w-[212px] rounded-[40px] border border-white/20 bg-gradient-to-br from-slate-700 via-slate-900 to-black p-3 shadow-[0_35px_100px_rgba(0,0,0,0.65)]">
          <div className="flex h-full flex-col rounded-[30px] border border-white/5 bg-gradient-to-b from-slate-900 to-black p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[8px] font-bold uppercase tracking-[0.3em] text-slate-500">
                  EV DOCK
                </p>
                <p className="mt-1 text-[9px] font-semibold text-slate-400">
                  SMART AC CHARGER
                </p>
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-500/10">
                <Zap className="h-4 w-4 text-cyan-300" />
              </div>
            </div>

            <div className="mt-9 rounded-[22px] border border-cyan-400/10 bg-gradient-to-br from-cyan-400/10 to-blue-500/5 p-5">
              <div className="flex items-center justify-between">
                <span className="text-[8px] uppercase tracking-[0.2em] text-slate-500">
                  OUTPUT
                </span>
                <span className="flex items-center gap-1.5 text-[8px] font-bold text-emerald-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(74,222,128,0.9)]" />
                  ACTIVE
                </span>
              </div>
              <div className="mt-3 flex items-end gap-1.5">
                <span className="text-5xl font-black tracking-tight text-cyan-300">
                  7.4
                </span>
                <span className="mb-1.5 text-sm font-bold text-cyan-300">
                  kW
                </span>
              </div>
            </div>

            <div className="mt-auto">
              <div className="flex items-center justify-between">
                <span className="text-[8px] text-slate-500">
                  Charging Progress
                </span>
                <span className="text-[8px] font-bold text-cyan-300">78%</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "78%" }}
                  transition={{ duration: 1.4, delay: 0.4 }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400"
                />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BatteryCharging className="h-4 w-4 text-emerald-400" />
                  <span className="text-[8px] text-slate-400">Type-2 AC</span>
                </div>
                <span className="text-[8px] text-slate-500">RFID + App</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cable */}
        <motion.div
          animate={{ rotate: [0, 1, 0, -1, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-16 left-1/2 h-28 w-36 -translate-x-1/2"
        >
          <div className="absolute left-1/2 top-0 h-20 w-20 -translate-x-1/2 rounded-b-[50px] border-b-[5px] border-r-[5px] border-slate-500" />
          <div className="absolute bottom-0 right-2 h-11 w-7 rotate-[-20deg] rounded-lg bg-slate-700 shadow-lg" />
        </motion.div>
      </motion.div>

      {/* Floating Power Card */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-0 top-12 z-30 rounded-2xl border border-white/10 bg-white p-4 shadow-2xl sm:right-4"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
            <Plug className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">
              Power Range
            </p>
            <p className="mt-0.5 text-lg font-black text-blue-700">
              3.3–22 kW
            </p>
          </div>
        </div>
      </motion.div>

      {/* Floating Status Card */}
      <motion.div
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-0 z-30 rounded-2xl border border-white/10 bg-slate-900/90 p-4 shadow-2xl backdrop-blur-xl sm:left-3"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <p className="text-[9px] uppercase tracking-[0.15em] text-slate-500">
              Installation
            </p>
            <p className="mt-0.5 text-xs font-bold text-white">
              Pan-India Support
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

/* =========================================================
   CHARGER CARD
========================================================= */

const ChargerCard = ({
  charger,
  index,
}: {
  charger: (typeof chargerOptions)[number];
  index: number;
}) => (
  <motion.article
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.45, delay: index * 0.06 }}
    whileHover={{ y: -6 }}
    className="group relative flex flex-col overflow-hidden rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-[0_20px_50px_rgba(30,95,168,0.12)]"
  >
    <div className="absolute left-0 right-0 top-0 h-[2.5px] bg-gradient-to-r from-[#1E5FA8] via-[#4B4FAE] to-[#C93C8F]" />
    <div className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-blue-100/60 opacity-0 blur-[50px] transition-opacity duration-300 group-hover:opacity-100" />

    <div className="relative flex items-center justify-between">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 transition-all duration-300 group-hover:bg-[#1E5FA8]">
        <Zap
          size={19}
          className="text-[#1E5FA8] transition-colors group-hover:text-white"
        />
      </div>
      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-slate-500">
        {charger.tag}
      </span>
    </div>

    <div className="relative mt-6 flex items-end justify-between gap-2">
      <div>
        <p className="text-3xl font-black tracking-[-0.04em] text-slate-950">
          {charger.power}
        </p>
        <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-600">
          {charger.feature}
        </p>
      </div>
      <div className="rounded-lg bg-slate-50 px-2.5 py-1.5 ring-1 ring-slate-100">
        <span className="text-[10px] font-bold text-slate-600">
          {charger.type}
        </span>
      </div>
    </div>

    <h3 className="relative mt-5 text-lg font-black text-slate-900">
      {charger.title}
    </h3>
    <p className="relative mt-2 flex-1 text-xs leading-6 text-slate-500">
      {charger.text}
    </p>
    <p className="relative mt-3 text-[11px] font-medium text-slate-400">
      Ideal for: <span className="text-slate-600">{charger.idealFor}</span>
    </p>

    <div className="relative mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
      <div className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        <span className="text-[10px] font-semibold text-slate-500">
          Ready to Install
        </span>
      </div>

      <Link
        to="/contact-us"
        aria-label={`Enquire about ${charger.title}`}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-all duration-300 group-hover:bg-[#1E5FA8] group-hover:text-white"
      >
        <ArrowRight
          size={14}
          className="transition-transform group-hover:translate-x-0.5"
        />
      </Link>
    </div>
  </motion.article>
);

/* =========================================================
   PAGE COMPONENT
========================================================= */

const ACHomeCharger: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Inject SEO Title, Meta Tags & JSON-LD Structured Data
  useEffect(() => {
    const pageTitle =
      "AC Home EV Chargers (3.3 kW – 22 kW) & Hybrid | EV Dock India";
    const pageDesc =
      "Buy and install smart AC EV home chargers in India (3.3 kW, 7.4 kW, 22 kW Type-2, 14 kW Dual CCS2 & Hybrid) with app control, RFID access and safety protection by EV Dock.";
    const pageUrl = "https://www.tritanev.com/home-charger";

    document.title = pageTitle;

    const setMeta = (selector: string, attr: string, content: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        const match = selector.match(/\[(\w+)="([^"]+)"\]/);
        if (match) el.setAttribute(match[1], match[2]);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, content);
    };

    setMeta('meta[name="description"]', "content", pageDesc);
    setMeta(
      'meta[name="keywords"]',
      "content",
      "AC home EV charger India, 7.4 kW EV charger, 3.3 kW EV charger, 22 kW Type-2 AC charger, Dual CCS2 charger, hybrid EV charger, EV charger installation Mumbai Thane, EV Dock"
    );
    setMeta('meta[property="og:title"]', "content", pageTitle);
    setMeta('meta[property="og:description"]', "content", pageDesc);
    setMeta('meta[property="og:type"]', "content", "website");
    setMeta('meta[property="og:url"]', "content", pageUrl);

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = pageUrl;

    // JSON-LD: Product ItemList + FAQPage Schema
    const schemaId = "evdock-ac-charger-schema";
    document.getElementById(schemaId)?.remove();

    const script = document.createElement("script");
    script.id = schemaId;
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ItemList",
          name: "EV Dock AC & Hybrid EV Chargers",
          url: pageUrl,
          itemListElement: chargerOptions.map((c, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "Product",
              name: `EV Dock ${c.power} ${c.title}`,
              description: c.text,
              brand: { "@type": "Brand", name: "EV Dock" },
              category: "Electric Vehicle Charger",
            },
          })),
        },
        {
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ],
    });
    document.head.appendChild(script);

    return () => {
      document.getElementById(schemaId)?.remove();
    };
  }, []);

  const scrollToChargers = () => {
    document
      .getElementById("chargers")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen overflow-hidden bg-white text-slate-900">
      <Navbar />

      <main>
        {/* =====================================================
            HERO
        ====================================================== */}
        <section className="relative overflow-hidden bg-[#07111F] pt-24">
          <div className="pointer-events-none absolute left-[-250px] top-[-150px] h-[600px] w-[600px] rounded-full bg-blue-600/20 blur-[150px]" />
          <div className="pointer-events-none absolute right-[-200px] top-0 h-[600px] w-[600px] rounded-full bg-violet-600/20 blur-[150px]" />
          <div className="pointer-events-none absolute bottom-[-250px] left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-pink-500/10 blur-[150px]" />

          <div
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg,#fff 1px,transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-20 pt-14 md:px-10 md:pb-24 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="relative z-10"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-1.5">
                <Home className="h-3.5 w-3.5 text-blue-300" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-200">
                  AC &amp; Home EV Chargers
                </span>
              </div>

              <h1 className="mt-6 max-w-2xl text-4xl font-black leading-[1.04] tracking-[-0.045em] text-white sm:text-6xl lg:text-[64px]">
                Smart EV Charging
                <span className="block bg-gradient-to-r from-blue-300 via-cyan-300 to-violet-300 bg-clip-text text-transparent">
                  Built for Home &amp; Work.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-slate-400 md:text-lg">
                Explore EV Dock&apos;s range of 3.3 kW, 7.4 kW, 22 kW Type-2 AC,
                14 kW Dual CCS2 and Hybrid chargers — engineered for safe,
                connected charging at homes, apartments and workplaces.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={scrollToChargers}
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-950 shadow-2xl shadow-blue-950/30 transition hover:-translate-y-0.5 hover:bg-blue-50"
                >
                  Explore Chargers
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xl transition hover:bg-white/10"
                >
                  Talk to an Expert
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="mt-10 grid max-w-xl grid-cols-3 border-t border-white/10 pt-6">
                <div>
                  <p className="text-2xl font-black text-white">3.3–22</p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    kW Power Range
                  </p>
                </div>
                <div className="border-l border-white/10 pl-5">
                  <p className="text-2xl font-black text-white">Type-2</p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    &amp; Dual CCS2
                  </p>
                </div>
                <div className="border-l border-white/10 pl-5">
                  <p className="text-2xl font-black text-white">Hybrid</p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    2W, 3W &amp; 4W Ready
                  </p>
                </div>
              </div>
            </motion.div>

            <ChargerVisual />
          </div>
        </section>

        {/* =====================================================
            EV CHARGER RANGE
        ====================================================== */}
        <section
          id="chargers"
          className="relative overflow-hidden bg-slate-50 px-5 py-24 md:px-10 md:py-28"
        >
          <div className="pointer-events-none absolute left-[-200px] top-20 h-96 w-96 rounded-full bg-blue-100/60 blur-[100px]" />
          <div className="pointer-events-none absolute bottom-[-150px] right-[-100px] h-96 w-96 rounded-full bg-violet-100/60 blur-[100px]" />

          <div className="relative mx-auto max-w-7xl">
            <div className="flex flex-col items-center justify-center text-center">
              <SectionHeading
                eyebrow="EV CHARGER RANGE"
                title="Choose the"
                highlight="right charger."
                description="From compact 3.3 kW home chargers to 22 kW three-phase AC, Dual CCS2 and Hybrid units built for Indian parking spaces."
              />
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {chargerOptions.map((charger, index) => (
                <ChargerCard
                  key={charger.power}
                  charger={charger}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            SMART FEATURES
        ====================================================== */}
        <section className="px-5 py-24 md:px-10 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5">
                <Zap size={12} className="text-blue-600" />
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-blue-600">
                  SMART FEATURES
                </span>
              </div>

              <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] text-slate-950 md:text-5xl">
                More than a charger.
                <span className="block bg-gradient-to-r from-[#1E5FA8] to-[#7A3FAF] bg-clip-text text-transparent">
                  A smarter experience.
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-500">
                Connected, safe and effortless charging technology built for
                everyday reliability.
              </p>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-2">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="group relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm transition hover:border-blue-200 hover:shadow-xl"
                  >
                    <div className="relative flex gap-5">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-violet-50">
                        <Icon size={24} className="text-[#1E5FA8]" />
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-slate-900">
                          {feature.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-slate-500">
                          {feature.text}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            INSTALLATION
        ====================================================== */}
        <section className="relative overflow-hidden bg-[#07111F] px-5 py-24 md:px-10 md:py-28">
          <div className="pointer-events-none absolute left-[-150px] top-0 h-96 w-96 rounded-full bg-blue-600/15 blur-[120px]" />
          <div className="pointer-events-none absolute bottom-[-150px] right-[-100px] h-96 w-96 rounded-full bg-violet-600/15 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl">
            <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <SectionHeading
                  eyebrow="SIMPLE INSTALLATION"
                  title="From charger selection"
                  titleClassName="text-white"
                  highlight="to your first charge."
                  description="From selecting the right charger to clean, safety-compliant installation, EV Dock makes home EV charging effortless."
                />

                <Link
                  to="/contact-us"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-blue-50"
                >
                  Request Installation
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>

              <div className="relative">
                <div className="absolute left-6 top-8 hidden h-[calc(100%-64px)] w-px bg-gradient-to-b from-blue-400/60 via-violet-400/40 to-transparent sm:block" />
                <div className="grid gap-4">
                  {installationSteps.map((step, index) => (
                    <motion.div
                      key={step.number}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08 }}
                      className="relative rounded-[24px] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl transition hover:border-blue-400/30 hover:bg-white/[0.07] sm:pl-20"
                    >
                      <div className="absolute left-5 top-6 hidden h-8 w-8 items-center justify-center rounded-full border border-blue-400/30 bg-[#07111F] text-[9px] font-black text-blue-300 sm:flex">
                        {step.number}
                      </div>
                      <span className="text-[10px] font-black text-blue-300 sm:hidden">
                        {step.number}
                      </span>
                      <h3 className="mt-2 text-base font-black text-white sm:mt-0">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-slate-400">
                        {step.text}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            ECOSYSTEM BENTO
        ====================================================== */}
        <section className="relative overflow-hidden bg-white px-5 py-24 md:px-10 md:py-28">
          <div className="relative mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <SectionHeading
                eyebrow="Intelligent EV Infrastructure"
                title="One ecosystem"
                highlight="Every charging need."
                description="From everyday home charging to high-power commercial infrastructure, EV Dock unites reliable hardware with smart software."
              />
            </div>

            <div className="mt-14 grid gap-5 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-3">
                <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                    <Gauge className="h-5 w-5 text-[#1E5FA8]" />
                  </div>
                  <h3 className="mt-5 text-lg font-black text-slate-950">
                    AC Charging
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Reliable everyday charging for homes, offices and
                    destinations.
                  </p>
                </div>

                <div className="rounded-[26px] bg-slate-950 p-6 text-white shadow-xl">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                    <Sparkles className="h-5 w-5 text-blue-300" />
                  </div>
                  <h3 className="mt-5 text-lg font-black">Smart Technology</h3>
                  <p className="mt-2 text-sm leading-6 text-white/60">
                    Connected charging intelligence built into every unit.
                  </p>
                </div>
              </div>

              <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0F172A] via-[#1E5FA8] to-[#7A3FAF] p-8 text-white shadow-2xl lg:col-span-6">
                <div className="absolute h-[280px] w-[280px] rounded-full border border-white/10" />
                <div className="relative z-10 text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[24px] border border-white/20 bg-white/10 backdrop-blur-xl">
                    <Zap className="h-10 w-10 text-white" />
                  </div>
                  <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.25em] text-blue-200">
                    EV Dock Ecosystem
                  </p>
                  <h3 className="mt-2 text-3xl font-black tracking-[-0.04em]">
                    Charge smarter.
                  </h3>
                  <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-white/70">
                    Hardware, mobile app and cloud CMS working seamlessly
                    together.
                  </p>
                </div>
              </div>

              <div className="space-y-5 lg:col-span-3">
                <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50">
                    <Zap className="h-5 w-5 text-[#7A3FAF]" />
                  </div>
                  <h3 className="mt-5 text-lg font-black text-slate-950">
                    DC Fast Charging
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    High-power charging designed for highways, fleets and
                    businesses.
                  </p>
                </div>

                <div className="rounded-[26px] border border-slate-200 bg-slate-50 p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm">
                    <BatteryCharging className="h-5 w-5 text-slate-700" />
                  </div>
                  <h3 className="mt-5 text-lg font-black text-slate-950">
                    Connected Network
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Monitor, manage and scale charging from one platform.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            SEO FAQ SECTION
        ====================================================== */}
        <section className="bg-slate-50 px-5 py-20 md:px-10 md:py-24">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-600">
                FAQs
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] text-slate-950 md:text-4xl">
                Common questions about{" "}
                <span className="bg-gradient-to-r from-[#1E5FA8] to-[#7A3FAF] bg-clip-text text-transparent">
                  home EV chargers
                </span>
              </h2>
            </div>

            <div className="mt-10 space-y-3">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-bold text-slate-900 transition hover:bg-slate-50"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-slate-400 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-blue-600" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-slate-100 px-6 pb-5 pt-3 text-sm leading-6 text-slate-500">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            FINAL CTA
        ====================================================== */}
        <section className="px-5 py-16 md:px-10 md:py-20">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-[#0F172A]">
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-600/20 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-20 left-20 h-48 w-48 rounded-full bg-violet-600/20 blur-[90px]" />

            <div className="relative flex flex-col gap-7 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-12">
              <div className="max-w-2xl">
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/15 ring-1 ring-blue-400/20">
                    <Zap className="h-4 w-4 text-blue-300" />
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-300">
                    EV Dock
                  </span>
                </div>

                <h2 className="text-3xl font-black leading-tight tracking-[-0.04em] text-white md:text-4xl">
                  Charge smarter.
                  <span className="ml-2 bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent">
                    Go further.
                  </span>
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">
                  Smart AC, Dual CCS2 and Hybrid EV charging solutions built
                  for modern electric mobility.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={scrollToChargers}
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-blue-50"
                >
                  Explore Chargers
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
                <Link
                  to="/contact-us"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
                >
                  Talk to Expert
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
};

export default ACHomeCharger;