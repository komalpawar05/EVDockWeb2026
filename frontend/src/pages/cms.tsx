import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BatteryCharging,
  CheckCircle2,
  CircleDollarSign,
  CreditCard,
  LayoutDashboard,
  MapPin,
  Network,
  PlugZap,
  RefreshCw,
  ShieldCheck,
  Users,
  Wallet,
  Zap,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SectionHeading from "../components/Common/SectionHeading";
import CMSDashboard from "../components/Common/CMSDashboard";

/* =========================================================
   SEO STRUCTURED DATA (JSON-LD)
========================================================= */

const cmsSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "EV Dock CMS",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Cloud-based EV charging management system (CMS) for CPOs, fleets, and franchise owners in India. Features real-time OCPP charger monitoring, OCPI 2.2.1 roaming, dynamic tariff billing, UPI/RFID payments, and automated GST invoicing.",
  offers: {
    "@type": "Offer",
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
  },
  provider: {
    "@type": "Organization",
    name: "EV Dock",
    url: "https://www.tritanev.com",
  },
};

/* =========================================================
   ANIMATION PRESETS
========================================================= */

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: EASE },
  }),
};

const slideSide = (dir: "left" | "right") => ({
  hidden: { opacity: 0, x: dir === "left" ? -32 : 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: EASE },
  },
});

/* =========================================================
   DATA
========================================================= */

const cmsCapabilities = [
  {
    icon: PlugZap,
    title: "Remote Charger Control",
    text: "Start, stop, reboot, and push firmware updates across AC & DC chargers over OCPP 1.6J/2.0.1.",
    gradient: "from-[#1E5FA8] to-[#2F74C9]",
  },
  {
    icon: MapPin,
    title: "Multi-Site Configuration",
    text: "Organize stations, connector types, parking rules, and operating hours across cities.",
    gradient: "from-[#2F74C9] to-[#4B4FAE]",
  },
  {
    icon: BatteryCharging,
    title: "Live Session Telemetry",
    text: "Inspect active kWh delivery, state of charge (SoC), voltage curves, and session logs.",
    gradient: "from-[#4B4FAE] to-[#7A3FAF]",
  },
  {
    icon: CircleDollarSign,
    title: "Dynamic Tariff Engine",
    text: "Set per-kWh, time-of-day, idle-fee, and fleet-specific pricing rules automatically.",
    gradient: "from-[#7A3FAF] to-[#C93C8F]",
  },
  {
    icon: CreditCard,
    title: "UPI, RFID & GST Invoicing",
    text: "Automate payment reconciliation, prepaid wallets, coupon codes, and tax-ready invoices.",
    gradient: "from-[#C93C8F] to-[#E04578]",
  },
  {
    icon: Users,
    title: "Role-Based Team Access",
    text: "Assign granular permissions for admins, site hosts, support engineers, and finance teams.",
    gradient: "from-[#1E5FA8] to-[#7A3FAF]",
  },
  {
    icon: BarChart3,
    title: "Utilization & Revenue Reports",
    text: "Export CSV/PDF summaries for charger uptime, peak load hours, and site-level ROI.",
    gradient: "from-[#2F74C9] to-[#7A3FAF]",
  },
  {
    icon: AlertTriangle,
    title: "Automated Fault Alerts",
    text: "Receive instant notifications for offline connectors, ground faults, or power drops.",
    gradient: "from-[#C93C8F] to-[#E04578]",
  },
  {
    icon: Network,
    title: "OCPI 2.2.1 Roaming",
    text: "Connect your stations with eMSPs and partner EV apps to unlock cross-network traffic.",
    gradient: "from-[#4B4FAE] to-[#7A3FAF]",
  },
];

const audiences = [
  {
    icon: Network,
    title: "Charging Point Operators (CPOs)",
    text: "Scale multi-city AC & DC networks with OCPP hardware independence, automated billing, and roaming integrations.",
  },
  {
    icon: LayoutDashboard,
    title: "FOCO & Franchise Partners",
    text: "Track daily earnings, session counts, and settlement statements across every partnered station.",
  },
  {
    icon: PlugZap,
    title: "Hotels, Malls & Fleet Hubs",
    text: "Manage guest charging, reserved fleet bays, and automated energy cost allocation without extra hardware.",
  },
];

/* =========================================================
   ANIMATED FEATURE VISUALS
========================================================= */

const FeatureVisual = ({
  type,
}: {
  type: "monitor" | "manage" | "analyze" | "act";
}) => {
  if (type === "monitor") {
    return (
      <motion.div
        variants={slideSide("left")}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_24px_60px_rgba(15,23,42,.08)] sm:p-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-black text-slate-900">Charger Status</p>
            <p className="mt-0.5 text-xs text-slate-500">
              Live hardware telemetry
            </p>
          </div>
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Activity className="h-5 w-5 text-[#1E5FA8]" />
          </motion.div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {[
            ["186", "Online", "bg-emerald-500"],
            ["42", "Charging", "bg-blue-500"],
            ["20", "Attention", "bg-pink-500"],
            ["62", "Available", "bg-violet-500"],
          ].map(([value, label, dot], idx) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + idx * 0.07, duration: 0.45 }}
              whileHover={{ y: -2 }}
              className="rounded-xl border border-slate-100 bg-slate-50/60 p-3.5 transition-shadow hover:shadow-md"
            >
              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${dot}`} />
                <span className="text-[11px] font-semibold text-slate-500">
                  {label}
                </span>
              </div>
              <p className="mt-2 text-2xl font-black text-slate-900">{value}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl bg-[#07111F] p-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              Network Uptime
            </p>
            <p className="mt-1 text-2xl font-black text-white">99.2%</p>
          </div>
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400/15">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/20" />
            <CheckCircle2 className="relative h-5 w-5 text-emerald-400" />
          </div>
        </div>
      </motion.div>
    );
  }

  if (type === "manage") {
    return (
      <motion.div
        variants={slideSide("right")}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="rounded-[24px] border border-white/10 bg-[#0D1828] p-5 shadow-[0_30px_80px_rgba(0,0,0,.35)] sm:p-6"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-400/15">
              <BatteryCharging className="h-5 w-5 text-blue-300" />
            </div>
            <div>
              <p className="text-sm font-black text-white">Charging Sessions</p>
              <p className="text-xs text-slate-400">Real-time kWh stream</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-1 text-[10px] font-black tracking-wider text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            LIVE
          </span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {[
            ["42", "Active"],
            ["12.8", "MWh Today"],
            ["68%", "Avg. SoC"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-3"
            >
              <p className="text-[11px] text-slate-400">{label}</p>
              <p className="mt-1 text-lg font-black text-white">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 space-y-2.5">
          {[
            ["EV-1024", "Thane West Hub", 82],
            ["EV-1025", "Hinjewadi Phase 1", 64],
            ["EV-1026", "Vashi Sector 19", 100],
          ].map(([id, station, progress], idx) => (
            <div
              key={id}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white">{id}</p>
                  <p className="text-[11px] text-slate-400">{station}</p>
                </div>
                <span className="text-xs font-bold text-blue-300">
                  {progress}%
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${progress}%` }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.9,
                    delay: 0.2 + idx * 0.12,
                    ease: EASE,
                  }}
                  className="h-full rounded-full bg-gradient-to-r from-[#1E5FA8] to-[#B57EDC]"
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  if (type === "analyze") {
    return (
      <motion.div
        variants={slideSide("left")}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_24px_60px_rgba(15,23,42,.08)] sm:p-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-black text-slate-900">
              Revenue & Utilization
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Monthly energy dispense trends
            </p>
          </div>
          <BarChart3 className="h-5 w-5 text-[#4B4FAE]" />
        </div>

        <div className="mt-8 flex h-36 items-end gap-2">
          {[32, 45, 38, 58, 52, 70, 62, 80, 74, 92, 84, 100].map(
            (height, index) => (
              <motion.div
                key={index}
                initial={{ height: 0 }}
                whileInView={{ height: `${height}%` }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.04,
                  ease: EASE,
                }}
                whileHover={{ scaleY: 1.05, originY: 1 }}
                className="flex-1 rounded-t-md bg-gradient-to-t from-[#1E5FA8] via-[#4B4FAE] to-[#B57EDC]"
              />
            )
          )}
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {[
            ["12.8 MWh", "Dispensed"],
            ["78%", "Utilization"],
            ["4,286", "Sessions"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-xl bg-slate-50 p-3">
              <p className="text-[11px] text-slate-500">{label}</p>
              <p className="mt-1 text-sm font-black text-slate-900">{value}</p>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={slideSide("right")}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_24px_60px_rgba(15,23,42,.08)] sm:p-6"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <p className="text-sm font-black text-slate-900">Automated Alerts</p>
          <p className="mt-0.5 text-xs text-slate-500">Immediate fault triage</p>
        </div>
        <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-pink-50">
          <span className="absolute right-1.5 top-1.5 h-2 w-2 animate-ping rounded-full bg-[#C93C8F]" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#C93C8F]" />
          <AlertTriangle className="h-5 w-5 text-[#C93C8F]" />
        </div>
      </div>

      <motion.div
        whileHover={{ scale: 1.015 }}
        transition={{ duration: 0.2 }}
        className="mt-4 rounded-xl border border-pink-100 bg-pink-50/50 p-4"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
            <AlertTriangle className="h-5 w-5 text-[#C93C8F]" />
          </div>
          <div>
            <p className="text-sm font-black text-slate-900">
              Charger #EV-042
            </p>
            <p className="text-xs text-slate-600">
              OCPP heartbeat interrupted
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg bg-white p-3">
            <p className="text-[11px] text-slate-400">Location</p>
            <p className="mt-0.5 text-xs font-bold text-slate-800">
              Andheri East Hub
            </p>
          </div>
          <div className="rounded-lg bg-white p-3">
            <p className="text-[11px] text-slate-400">Status</p>
            <p className="mt-0.5 text-xs font-bold text-[#C93C8F]">
              Needs Attention
            </p>
          </div>
        </div>

        <Link
          to="/contact-us"
          className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-950 py-2.5 text-xs font-bold text-white transition hover:bg-[#C93C8F]"
        >
          Inspect Diagnostic Flow
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </motion.div>
    </motion.div>
  );
};

/* =========================================================
   CMS PAGE
========================================================= */

const CMS: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.title =
      "EV Dock CMS | EV Charging Management Software for CPOs & Fleets";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "Manage AC & DC EV chargers with EV Dock CMS. Real-time OCPP monitoring, OCPI 2.2.1 roaming, dynamic tariffs, UPI/RFID payments, GST invoicing, and uptime alerts."
    );
  }, []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cmsSchema) }}
      />

      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-[#5EA7F5] via-[#9B7BEA] to-[#E27BB7]"
      />

      <Navbar />

      <main className="overflow-hidden bg-white">
        {/* ================= HERO ================= */}
        <section className="relative overflow-hidden bg-[#07111F] pt-24 md:pt-28">
          {/* Animated Ambient Glows */}
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.2, 0.3, 0.2] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#1E5FA8]/25 blur-[130px]"
          />
          <motion.div
            animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.32, 0.2] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-[#7A3FAF]/25 blur-[130px]"
          />
          <div className="pointer-events-none absolute bottom-[-250px] left-1/2 h-[450px] w-[600px] -translate-x-1/2 rounded-full bg-[#C93C8F]/10 blur-[130px]" />

          <div
            className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg,#fff 1px,transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          <div className="relative mx-auto max-w-7xl px-6 pb-20 lg:px-8 lg:pb-24">
            <div className="grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.08 } },
                }}
              >
                <motion.div
                  variants={fadeUp}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-2"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-200">
                    EV Charging Management System
                  </span>
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  className="mt-6 text-4xl font-black leading-[1.04] tracking-[-0.04em] text-white sm:text-5xl lg:text-[58px]"
                >
                  Run your EV network.
                  <span className="block bg-gradient-to-r from-[#5EA7F5] via-[#9B7BEA] to-[#E27BB7] bg-clip-text text-transparent">
                    From one control center.
                  </span>
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base"
                >
                  Hardware-agnostic CMS built for Indian CPOs, fleets, and
                  franchise hosts. Monitor OCPP chargers, automate UPI/RFID
                  billing, manage dynamic tariffs, and resolve faults faster.
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  className="mt-7 flex flex-wrap gap-3"
                >
                  <motion.div whileTap={{ scale: 0.96 }}>
                    <Link
                      to="/contact-us"
                      className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 shadow-xl transition hover:-translate-y-0.5"
                    >
                      Request a Demo
                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </motion.div>
                  <motion.div whileTap={{ scale: 0.96 }}>
                    <a
                      href="#capabilities"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3 text-sm font-bold text-white transition hover:bg-white/[0.1]"
                    >
                      Explore Features
                    </a>
                  </motion.div>
                </motion.div>

                <motion.div
                  variants={fadeUp}
                  className="mt-9 grid grid-cols-3 border-t border-white/10 pt-6"
                >
                  <div>
                    <p className="text-sm font-black text-white">OCPP 2.0.1</p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Any charger brand
                    </p>
                  </div>
                  <div className="border-l border-white/10 pl-4">
                    <p className="text-sm font-black text-white">OCPI 2.2.1</p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Roaming ready
                    </p>
                  </div>
                  <div className="border-l border-white/10 pl-4">
                    <p className="text-sm font-black text-white">24/7 Live</p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Alerts & uptime
                    </p>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
              >
                <CMSDashboard />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ================= OPERATIONAL WORKFLOW ================= */}
        <section className="bg-slate-50 py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="mx-auto max-w-2xl text-center"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-1.5">
                <Activity className="h-3.5 w-3.5 text-[#1E5FA8]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1E5FA8]">
                  Daily Workflow
                </span>
              </div>

              <h2 className="mt-5 text-3xl font-black tracking-[-0.04em] text-slate-950 sm:text-4xl">
                From charger telemetry
                <span className="block bg-gradient-to-r from-[#1E5FA8] via-[#4B4FAE] to-[#C93C8F] bg-clip-text text-transparent">
                  to profitable operations.
                </span>
              </h2>
            </motion.div>

            {/* 01 / MONITOR */}
            <div className="mt-16 grid items-center gap-10 lg:grid-cols-2">
              <FeatureVisual type="monitor" />
              <motion.div
                variants={slideSide("right")}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
              >
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#1E5FA8]">
                  01 / Monitor
                </p>
                <h3 className="mt-2.5 text-3xl font-black tracking-[-0.03em] text-slate-950">
                  Live status across every connector.
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  See which bays are idle, charging, offline, or faulted at a
                  glance—with hardware uptime tracking built right into your
                  primary view.
                </p>
                <div className="mt-6 space-y-2.5">
                  {[
                    "Real-time connector states & heartbeats",
                    "Remote start, stop & soft-reset controls",
                    "Site-by-site availability summaries",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                      <span className="text-xs font-bold text-slate-700">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* 02 / MANAGE */}
            <div className="mt-20 grid items-center gap-10 lg:grid-cols-2">
              <motion.div
                variants={slideSide("left")}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="order-2 lg:order-1"
              >
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#7A3FAF]">
                  02 / Manage
                </p>
                <h3 className="mt-2.5 text-3xl font-black tracking-[-0.03em] text-slate-950">
                  Track every active charging session.
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Follow energy dispensed, battery percentage, session duration,
                  and payment settlement in real time for both public drivers
                  and fleet accounts.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    { icon: BatteryCharging, title: "Live SoC Tracking" },
                    { icon: Zap, title: "kWh Metering" },
                    { icon: Wallet, title: "Instant Billing" },
                    { icon: RefreshCw, title: "Auto Reconciliation" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.title}
                        whileHover={{ y: -2, scale: 1.01 }}
                        className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-50">
                          <Icon className="h-4 w-4 text-[#7A3FAF]" />
                        </div>
                        <span className="text-xs font-bold text-slate-700">
                          {item.title}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
              <div className="order-1 lg:order-2">
                <FeatureVisual type="manage" />
              </div>
            </div>

            {/* 03 / ANALYZE */}
            <div className="mt-20 grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
              <FeatureVisual type="analyze" />
              <motion.div
                variants={slideSide("right")}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
              >
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#4B4FAE]">
                  03 / Analyze
                </p>
                <h3 className="mt-2.5 text-3xl font-black tracking-[-0.03em] text-slate-950">
                  Turn charging data into ROI.
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Spot peak-demand windows, compare location profitability, and
                  export GST-compliant reports without manual spreadsheets.
                </p>
                <div className="mt-6 space-y-2.5">
                  {[
                    "Time-of-day load & peak usage charts",
                    "Station-level margin & payout breakdowns",
                    "One-click CSV & PDF financial exports",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4B4FAE]" />
                      <span className="text-xs font-bold text-slate-700">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* 04 / ACT */}
            <div className="mt-20 grid items-center gap-10 lg:grid-cols-2">
              <motion.div
                variants={slideSide("left")}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="order-2 lg:order-1"
              >
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#C93C8F]">
                  04 / Act
                </p>
                <h3 className="mt-2.5 text-3xl font-black tracking-[-0.03em] text-slate-950">
                  Fix charger faults before drivers notice.
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Catch power interruptions, disconnected OCPP streams, and
                  connector errors automatically so your maintenance team acts
                  within minutes.
                </p>
                <div className="mt-6 space-y-2.5">
                  {[
                    "Instant offline & fault notifications",
                    "Error code diagnostics & history logs",
                    "Role-based escalation for field engineers",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C93C8F]" />
                      <span className="text-xs font-bold text-slate-700">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
              <div className="order-1 lg:order-2">
                <FeatureVisual type="act" />
              </div>
            </div>
          </div>
        </section>

        {/* ================= CAPABILITIES GRID ================= */}
        <section
          id="capabilities"
          className="relative overflow-hidden bg-white py-20 md:py-24"
        >
          <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-50 blur-[110px]" />
          <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-violet-50 blur-[110px]" />

          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="mx-auto max-w-3xl text-center"
            >
              <SectionHeading
                eyebrow="CORE CAPABILITIES"
                title="Built to run an entire"
                highlight="EV charging business."
                description="Nine modular tools covering hardware control, monetization, customer billing, and partner roaming."
              />
            </motion.div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {cmsCapabilities.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.04,
                      ease: EASE,
                    }}
                    whileHover={{ y: -5 }}
                    className="group relative overflow-hidden rounded-[22px] border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:border-slate-300 hover:shadow-xl"
                  >
                    <div
                      className={`absolute -right-16 -top-16 h-32 w-32 rounded-full bg-gradient-to-br ${feature.gradient} opacity-0 blur-[50px] transition duration-500 group-hover:opacity-25`}
                    />
                    <div className="relative">
                      <motion.div
                        whileHover={{ rotate: 6, scale: 1.06 }}
                        transition={{ duration: 0.25 }}
                        className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient} shadow-md`}
                      >
                        <Icon className="h-5 w-5 text-white" />
                      </motion.div>
                      <h3 className="mt-5 text-base font-black text-slate-950">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-xs leading-6 text-slate-600">
                        {feature.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= WHO IT IS FOR (DARK CONTRAST) ================= */}
        <section className="bg-[#07111F] py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="mx-auto max-w-3xl text-center"
            >
              <SectionHeading
                centered
                eyebrow="WHO IT'S FOR"
                title="One CMS built for"
                titleClassName="text-white"
                highlight="every EV operator."
                description="Deploy EV Dock CMS across public networks, FOCO franchises, or private commercial fleets."
              />
            </motion.div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {audiences.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.1,
                      ease: EASE,
                    }}
                    whileHover={{ y: -5 }}
                    className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-400/30 hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-400/15 text-blue-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-2xl font-black text-white/15">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 text-base font-black text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-slate-400">
                      {item.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-10 flex flex-wrap items-center justify-center gap-6 border-t border-white/10 pt-8 text-xs font-semibold text-slate-300"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Role-Based Security
              </span>
              <span className="inline-flex items-center gap-2">
                <Zap className="h-4 w-4 text-blue-400" />
                AC & DC Fast Charger Support
              </span>
              <span className="inline-flex items-center gap-2">
                <CircleDollarSign className="h-4 w-4 text-pink-400" />
                GST-Ready Automated Invoicing
              </span>
            </motion.div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="px-5 py-16 md:px-8 md:py-20">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-gradient-to-r from-[#07111F] via-[#1E5FA8] to-[#4B4FAE]"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#C93C8F]/20 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-[#7A3FAF]/20 blur-[100px]" />

            <div className="relative grid items-center gap-8 px-7 py-12 sm:px-10 md:py-14 lg:grid-cols-[1fr_auto] lg:px-14">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1.5">
                  <Zap className="h-3.5 w-3.5 text-blue-200" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-100">
                    EV Dock CMS
                  </span>
                </div>

                <h2 className="mt-5 max-w-2xl text-3xl font-black leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                  Ready to take control of your charging network?
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100/80">
                  Book a live walkthrough of EV Dock CMS and see how we simplify
                  OCPP operations, billing, and uptime monitoring.
                </p>
              </div>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}>
                <Link
                  to="/contact-us"
                  className="group inline-flex w-fit items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-950 shadow-xl"
                >
                  Request a Demo
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default CMS;