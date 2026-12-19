import { useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  BatteryCharging,
  Check,
  CheckCircle2,
  Clock3,
  CreditCard,
  Globe2,
  LocateFixed,
  MapPin,
  Navigation,
  PlugZap,
  Route,
  ShieldCheck,
  Smartphone,
  Wallet,
  Zap,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SectionHeading from "../components/Common/SectionHeading";
import MobileAppHero from "../assets/app.webp";

// Smooth reusable animation variants
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

const MobileApp = () => {
  // Dynamic SEO & JSON-LD Schema injection
  useEffect(() => {
    document.title =
      "EV Dock Mobile App | Find EV Charging Stations, Live Status & Wallet Payments";

    const setMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta(
      "description",
      "Download the EV Dock Mobile App to find nearby DC fast CCS2 & AC EV chargers across India. Check live availability, track kWh & charging speed in real time, and pay effortlessly with digital wallet & UPI."
    );
    setMeta(
      "keywords",
      "EV charging app India, EV Dock mobile app, find EV charger near me, CCS2 fast charging app, EV wallet UPI payment, live EV station availability, OCPI roaming India"
    );
    setMeta(
      "og:title",
      "EV Dock Mobile App — Smart EV Charging Across India",
      true
    );
    setMeta(
      "og:description",
      "Locate EV Dock and partner charging stations, monitor live battery status, and pay securely via in-app wallet.",
      true
    );
    setMeta("og:type", "website", true);

    const schemaId = "ev-dock-mobile-app-schema";
    if (!document.getElementById(schemaId)) {
      const script = document.createElement("script");
      script.id = schemaId;
      script.type = "application/ld+json";
      script.text = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MobileApplication",
        name: "EV Dock EV Charging App",
        operatingSystem: "Android, iOS",
        applicationCategory: "TravelApplication",
        url: "https://www.tritanev.com",
        description:
          "Find nearby EV charging stations, check real-time CCS2 charger availability, monitor live kWh sessions, and pay via EV Dock Wallet.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
        },
        publisher: {
          "@type": "Organization",
          name: "EV Dock (Tritan EV Dock Pvt. Ltd.)",
          url: "https://www.tritanev.com",
        },
      });
      document.head.appendChild(script);
    }
  }, []);

  // SVG Ring calculation for 58% SoC
  const ringRadius = 86;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const socPercent = 58;
  const socOffset = ringCircumference * (1 - socPercent / 100);

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-white text-slate-900">
        {/* =========================================================
            01. HERO
        ========================================================== */}
        <section className="relative overflow-hidden bg-[#07111F] pt-24">
          {/* Animated Ambient Orbs */}
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.22, 0.34, 0.22] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#1E5FA8] blur-[135px]"
          />
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.18, 0.28, 0.18] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="pointer-events-none absolute -right-40 top-16 h-[520px] w-[520px] rounded-full bg-[#7A3FAF] blur-[145px]"
          />

          {/* Subtle Grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg,#fff 1px,transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />

          <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
            <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
              {/* Left Copy */}
              <motion.div
                variants={fadeLeft}
                initial="hidden"
                animate="visible"
                className="relative z-10"
              >
                <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.06] px-4 py-1.5 backdrop-blur-xl">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-200">
                    EV Dock Mobile App
                  </span>
                </div>

                <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-[1.06] tracking-[-0.04em] text-white sm:text-6xl lg:text-[66px]">
                  Charge smarter.
                  <span className="mt-1.5 block bg-gradient-to-r from-blue-300 via-violet-300 to-pink-300 bg-clip-text text-transparent">
                    Drive further.
                  </span>
                </h1>

                <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                  Discover nearby AC & DC fast CCS2 chargers, check live bay
                  availability, monitor charging speed in real time, and pay
                  effortlessly from your EV Dock Wallet.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to="/contact-us"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-950 shadow-xl transition duration-300 hover:-translate-y-0.5 hover:bg-blue-50"
                  >
                    Get the EV Dock App
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>

                  <a
                    href="#how-it-works"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:bg-white/10"
                  >
                    See How It Works
                  </a>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2">
                  {[
                    "Live CCS2 & AC availability",
                    "OCPI partner roaming",
                    "Instant UPI & wallet pay",
                    "Automated session receipts",
                  ].map((item, idx) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.35 + idx * 0.08, duration: 0.5 }}
                      className="flex items-center gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Right Phone Mockup — Animated Background Aura (No Box) */}
              <motion.div
                variants={fadeRight}
                initial="hidden"
                animate="visible"
                className="relative flex min-h-[460px] items-center justify-center sm:min-h-[590px]"
              >
                {/* Breathing Gradient Halo behind Phone */}
                <motion.div
                  animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.45, 0.7, 0.45] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute h-[320px] w-[320px] rounded-full bg-gradient-to-tr from-[#1E5FA8]/45 via-[#7A3FAF]/40 to-pink-500/20 blur-[90px] sm:h-[460px] sm:w-[460px]"
                />

                {/* Pulsing Signal Wave Rings */}
                {[0, 1.4].map((delay) => (
                  <motion.div
                    key={delay}
                    animate={{ scale: [0.75, 1.38], opacity: [0.35, 0] }}
                    transition={{
                      duration: 4.2,
                      repeat: Infinity,
                      ease: "easeOut",
                      delay,
                    }}
                    className="pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-blue-400/30 sm:h-[360px] sm:w-[360px]"
                  />
                ))}

                {/* Outer Slow Orbit Ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-dashed border-white/15 sm:h-[490px] sm:w-[490px]"
                >
                  <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-blue-400 shadow-[0_0_16px_rgba(96,165,250,0.9)]" />
                </motion.div>

                {/* Inner Counter-Orbit Ring */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute h-[270px] w-[270px] rounded-full border border-white/[0.08] sm:h-[395px] sm:w-[395px]"
                >
                  <span className="absolute bottom-2 right-12 h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
                </motion.div>

                {/* Transparent Floating Phone Mockup */}
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10 flex items-center justify-center"
                >
                  <img
                    src={MobileAppHero}
                    alt="EV Dock Mobile App interface showing nearby EV chargers and live session status"
                    className="relative max-h-[530px] w-full max-w-[340px] object-contain drop-shadow-[0_32px_65px_rgba(0,0,0,0.65)] sm:max-w-[400px]"
                  />
                </motion.div>

                {/* Floating Live Status Badge */}
                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute left-0 top-[18%] z-20 hidden rounded-2xl border border-white/15 bg-[#0B192C]/85 px-4 py-3 shadow-2xl backdrop-blur-xl sm:block"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/15">
                      <Zap className="h-4 w-4 text-emerald-300" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">
                        60 kW DC Fast
                      </p>
                      <p className="text-[11px] text-emerald-300">
                        Session Active
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Location Badge */}
                <motion.div
                  animate={{ y: [0, 7, 0] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-[16%] right-0 z-20 hidden rounded-2xl border border-white/15 bg-[#0B192C]/85 px-4 py-3 shadow-2xl backdrop-blur-xl sm:block"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-400/15">
                      <MapPin className="h-4 w-4 text-blue-300" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">
                        Highway Hub
                      </p>
                      <p className="text-[11px] text-blue-300">
                        1.2 km · 2 bays free
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* =========================================================
            02. HOW IT WORKS (3-STEP FLOW)
        ========================================================== */}
        <section id="how-it-works" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading
              centered
              eyebrow="SIMPLE BY DESIGN"
              title="Charge in three"
              highlight="effortless steps."
              description="Built to remove range anxiety with clear discovery, one-tap start, and transparent billing."
            />

            <div className="relative mt-14 grid gap-8 md:grid-cols-3">
              {/* Animated connecting track */}
              <div className="absolute left-[18%] right-[18%] top-8 hidden h-px overflow-hidden bg-slate-200 md:block">
                <motion.div
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
                  className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#1E5FA8] to-transparent"
                />
              </div>

              {[
                {
                  icon: LocateFixed,
                  step: "01",
                  title: "Locate a compatible charger",
                  text: "Filter by connector type (CCS2, Type 2), power output, and real-time bay availability near you.",
                },
                {
                  icon: Route,
                  step: "02",
                  title: "Plug in & start charging",
                  text: "Navigate to the station, scan the QR code on the charger, and initiate your session right from the app.",
                },
                {
                  icon: CreditCard,
                  step: "03",
                  title: "Auto-pay & track receipts",
                  text: "Monitor kWh delivered live and settle automatically via your EV Dock Wallet with digital invoices.",
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.step}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: "some" }}
                    transition={{ delay: index * 0.12 }}
                    className="group relative text-center"
                  >
                    <motion.div
                      whileHover={{ y: -4, scale: 1.04 }}
                      transition={{ type: "spring", stiffness: 320, damping: 18 }}
                      className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1E5FA8] to-[#7A3FAF] shadow-lg shadow-blue-500/20"
                    >
                      <Icon className="h-7 w-7 text-white" />
                    </motion.div>
                    <span className="mt-5 block text-[11px] font-bold tracking-[0.2em] text-[#1E5FA8]">
                      STEP {item.step}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-600">
                      {item.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            03. DISCOVERY & NAVIGATION (OPEN ANIMATED BACKGROUND)
        ========================================================== */}
        <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-8">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              className="relative flex min-h-[400px] items-center justify-center sm:min-h-[480px]"
            >
              {/* Soft Animated Radar Background (no harsh box around phone) */}
              <motion.div
                animate={{ scale: [0.95, 1.06, 0.95], opacity: [0.35, 0.55, 0.35] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute h-[320px] w-[320px] rounded-full bg-gradient-to-tr from-blue-400/25 via-violet-400/20 to-emerald-400/20 blur-[70px] sm:h-[400px] sm:w-[400px]"
              />
              <motion.div
                animate={{ scale: [0.7, 1.3], opacity: [0.45, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "easeOut" }}
                className="pointer-events-none absolute h-[260px] w-[260px] rounded-full border border-blue-500/25 sm:h-[340px] sm:w-[340px]"
              />
              <div className="pointer-events-none absolute h-[300px] w-[300px] rounded-full border border-dashed border-slate-300/80 sm:h-[380px] sm:w-[380px]" />

              <motion.img
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                src={MobileAppHero}
                alt="Navigate to nearby EV Dock fast charging stations"
                className="relative z-10 max-h-[460px] w-full max-w-[300px] object-contain drop-shadow-[0_28px_50px_rgba(15,23,42,0.22)] sm:max-w-[340px]"
              />

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-6 left-2 z-20 rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:left-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
                    <Navigation className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      Optimal Route Ready
                    </p>
                    <p className="text-[11px] text-slate-500">
                      DC Fast · 1.2 km away
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
            >
              <SectionHeading
                eyebrow="01 / DISCOVER"
                title="Find the right charger,"
                highlight="wherever you drive."
                description="Stop guessing if a charger is working or occupied. See accurate connector status across EV Dock and participating roaming partner networks."
              />

              <div className="mt-8 space-y-4">
                {[
                  "Real-time Available, Busy & Maintenance indicators",
                  "Turn-by-turn navigation directly to the charging bay",
                  "Unified access to EV Dock & partner OCPI stations",
                  "Clear tariff rates per kWh before you plug in",
                ].map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ delay: idx * 0.08, duration: 0.45 }}
                    className="flex items-start gap-3"
                  >
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100/80">
                      <Check className="h-3.5 w-3.5 text-[#1E5FA8]" />
                    </div>
                    <span className="text-sm font-medium text-slate-700">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* =========================================================
            04. LIVE CHARGING TELEMETRY (ANIMATED SVG GAUGE)
        ========================================================== */}
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-8">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
            >
              <SectionHeading
                eyebrow="02 / MONITOR"
                title="Live session telemetry"
                highlight="at your fingertips."
                description="Grab a coffee while your EV charges. Track battery percentage, energy delivered, and charging speed from your phone—no need to walk back to the kiosk."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: Activity,
                    title: "Live Session Status",
                    text: "Instant updates on active charging progress and connector health.",
                  },
                  {
                    icon: BatteryCharging,
                    title: "State of Charge (SoC)",
                    text: "Watch your vehicle battery level rise percentage by percentage.",
                  },
                  {
                    icon: PlugZap,
                    title: "Real-Time Power (kW)",
                    text: "Verify actual charging speed being delivered to your car.",
                  },
                  {
                    icon: Clock3,
                    title: "Elapsed & Est. Time",
                    text: "Plan your break smoothly with accurate session duration tracking.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      whileHover={{ y: -4 }}
                      transition={{ type: "spring", stiffness: 320, damping: 20 }}
                      className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-shadow hover:bg-white hover:shadow-lg"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                        <Icon className="h-5 w-5 text-[#1E5FA8]" />
                      </div>
                      <h3 className="mt-3.5 text-sm font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-5 text-slate-600">
                        {item.text}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Animated Session Preview Card */}
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-[32px] border border-slate-200 bg-white p-7 shadow-[0_28px_80px_rgba(15,23,42,0.09)] sm:p-9">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-400">
                      Active Session · CCS2 Gun A
                    </p>
                    <p className="mt-1 text-lg font-bold text-slate-950">
                      EV Dock Station
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    CHARGING
                  </span>
                </div>

                {/* Animated SVG Progress Ring */}
                <div className="relative mx-auto my-8 flex h-56 w-56 items-center justify-center">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 200 200">
                    <defs>
                      <linearGradient id="socGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1E5FA8" />
                        <stop offset="100%" stopColor="#7A3FAF" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="100"
                      cy="100"
                      r={ringRadius}
                      fill="none"
                      stroke="#F1F5F9"
                      strokeWidth="14"
                    />
                    <motion.circle
                      cx="100"
                      cy="100"
                      r={ringRadius}
                      fill="none"
                      stroke="url(#socGradient)"
                      strokeWidth="14"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      initial={{ strokeDashoffset: ringCircumference }}
                      whileInView={{ strokeDashoffset: socOffset }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                  <div className="absolute text-center">
                    <p className="text-5xl font-bold tracking-tight text-slate-950">
                      {socPercent}%
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-400">
                      Battery SoC
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: "16.25", label: "kWh Added" },
                    { value: "46.9", label: "kW Speed" },
                    { value: "19 min", label: "Duration" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl bg-slate-50 p-4 text-center"
                    >
                      <p className="text-base font-bold text-slate-950">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* =========================================================
            05. DIGITAL WALLET & PAYMENTS
        ========================================================== */}
        <section className="bg-slate-50 py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-8">
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
              className="relative flex justify-center"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.18, 0.3, 0.18] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute h-[360px] w-[360px] rounded-full bg-violet-500 blur-[110px]"
              />

              <motion.div
                whileHover={{ y: -6, rotate: -0.5 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="relative w-full max-w-[420px] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#1E5FA8] via-[#4B4FAE] to-[#7A3FAF] p-8 shadow-[0_30px_80px_rgba(79,70,229,0.28)]"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

                <div className="relative flex items-center justify-between">
                  <Wallet className="h-7 w-7 text-white" />
                  <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold tracking-wider text-blue-50">
                    EV DOCK WALLET
                  </span>
                </div>

                <p className="relative mt-12 text-xs font-medium uppercase tracking-wider text-blue-100">
                  Available Balance
                </p>
                <p className="relative mt-1.5 text-5xl font-bold text-white">
                  ₹2,549
                </p>

                <button
                  type="button"
                  className="relative mt-7 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-[#1E5FA8] shadow-sm transition hover:scale-[1.02] hover:bg-blue-50"
                >
                  + Add Money via UPI / Card
                </button>

                <div className="relative mt-8 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] text-blue-100">
                        Last Session · 16.25 kWh
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        Fast Charging Payment
                      </p>
                    </div>
                    <span className="text-sm font-bold text-white">-₹312</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: "some" }}
            >
              <SectionHeading
                eyebrow="03 / PAY"
                title="Seamless wallet payments."
                highlight="No hidden fees."
                description="Top up once and charge without entering card details at every stop. View complete transaction logs and download session invoices anytime."
              />

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: Wallet, text: "Prepaid EV Dock Wallet" },
                  { icon: CreditCard, text: "UPI, Cards & NetBanking" },
                  { icon: Activity, text: "Instant session receipts" },
                  { icon: ShieldCheck, text: "Secure payment gateway" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.text}
                      whileHover={{ y: -3 }}
                      className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50">
                        <Icon className="h-4 w-4 text-[#7A3FAF]" />
                      </div>
                      <span className="text-sm font-semibold text-slate-700">
                        {item.text}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* =========================================================
            06. CONNECTED ROAMING NETWORK
        ========================================================== */}
        <section className="relative overflow-hidden bg-[#07111F] py-20 sm:py-24">
          <div className="pointer-events-none absolute left-1/2 top-[-220px] h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[140px]" />

          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading
              centered
              dark
              eyebrow="OCPI CONNECTED ECOSYSTEM"
              title="One app."
              highlight="Multiple charging networks."
              description="Through open roaming partnerships, EV Dock connects drivers to a wider network of reliable highway and city chargers without juggling five different apps."
            />

            <div className="relative mx-auto mt-12 max-w-5xl">
              {/* Animated Pulse Connector */}
              <div className="absolute left-[18%] right-[18%] top-1/2 hidden h-px overflow-hidden bg-white/10 lg:block">
                <motion.div
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="h-full w-1/3 bg-gradient-to-r from-transparent via-blue-400 to-transparent"
                />
              </div>

              <div className="grid gap-5 lg:grid-cols-3">
                {[
                  {
                    icon: Zap,
                    title: "EV Dock Stations",
                    text: "High-uptime DC fast & AC chargers across highways, hotels, and commercial hubs.",
                  },
                  {
                    icon: Globe2,
                    title: "OCPI Partner Networks",
                    text: "Discover and charge at participating partner stations using your single EV Dock account.",
                  },
                  {
                    icon: Smartphone,
                    title: "Unified Driver Experience",
                    text: "One wallet, one map, and consistent charging support wherever your route leads.",
                  },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: "some" }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -5 }}
                      className="relative z-10 rounded-[26px] border border-white/10 bg-white/[0.04] p-7 text-center backdrop-blur-xl transition-colors hover:border-blue-400/30 hover:bg-white/[0.07]"
                    >
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1E5FA8] to-[#7A3FAF] shadow-lg shadow-blue-500/20">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-slate-400">
                        {item.text}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            07. FINAL CTA
        ========================================================== */}
        <section className="px-4 py-14 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-white/10 bg-[#07111F]"
          >
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#1E5FA8]/30 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-[#7A3FAF]/25 blur-[90px]" />

            <div className="relative flex flex-col items-center gap-8 px-6 py-10 sm:px-10 md:flex-row md:justify-between lg:px-14">
              <div className="flex items-center gap-5 text-center md:text-left">
                <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] sm:flex">
                  <Smartphone className="h-6 w-6 text-blue-200" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-300">
                    EV DOCK MOBILE APP
                  </p>
                  <h2 className="mt-1 text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
                    Ready to power your{" "}
                    <span className="text-blue-300">next journey?</span>
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                    Connect with our team to explore the EV Dock mobile app or
                    request a white-label solution for your charging network.
                  </p>
                </div>
              </div>

              <Link
                to="/contact-us"
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#07111F] shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Get Started
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default MobileApp;