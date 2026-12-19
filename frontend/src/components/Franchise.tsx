import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowUpRight,
  BatteryCharging,
  Bell,
  ChevronRight,
  MapPin,
  Smartphone,
  Zap,
  ShieldCheck,
  IndianRupee,
} from "lucide-react";
import Logo from "../assets/logo_evdock.png";
import SectionHeading from "./Common/SectionHeading";

const Franchise = () => {
  const [activeCmsTab, setActiveCmsTab] = useState("Overview");

  const features = [
    {
      icon: Smartphone,
      title: "Mobile-First Franchise Control",
      text: "Monitor chargers, tariffs, and daily payouts from anywhere.",
      color: "text-[#1E5FA8]",
      bg: "bg-[#1E5FA8]/10",
    },
    {
      icon: Activity,
      title: "Live OCPP Station Monitoring",
      text: "Real-time kW load, bay occupancy, and session telemetry.",
      color: "text-[#7A3FAF]",
      bg: "bg-[#7A3FAF]/10",
    },
    {
      icon: Bell,
      title: "Proactive Smart Fault Alerts",
      text: "Instant diagnostics and remote reset before downtime occurs.",
      color: "text-[#C93C8F]",
      bg: "bg-[#C93C8F]/10",
    },
  ];

  const stats = [
    { value: "502", label: "Chargers", change: "+12%" },
    { value: "235", label: "Stations", change: "+4" },
    { value: "1,284", label: "Sessions", change: "+18%" },
    { value: "₹8.4L", label: "Revenue", change: "+21%" },
  ];

  const mapPins = [
    ["18%", "27%", "#1E5FA8"],
    ["38%", "63%", "#4B4FAE"],
    ["59%", "30%", "#C93C8F"],
    ["74%", "68%", "#7A3FAF"],
    ["82%", "24%", "#1E5FA8"],
  ];

  const status = [
    ["Available", "72", "bg-[#1E5FA8]"],
    ["Charging", "41", "bg-[#4B4FAE]"],
    ["Offline", "15", "bg-[#C93C8F]"],
  ];

  const activity = [
    25, 38, 31, 52, 43, 67, 51, 74, 63, 82, 71, 91, 76, 95, 84, 100,
  ];

  // Structured Data (JSON-LD) for EV Charging Franchise Software & Business Opportunity SEO
  const franchiseSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "EV Dock Franchise Cloud CMS & Partner App",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, iOS, Android",
    description:
      "EV Dock empowers EV charging franchise owners in India with real-time OCPP station monitoring, automated T+1 bank payouts, dynamic tariff control, and mobile fleet management.",
    brand: {
      "@type": "Brand",
      name: "EV Dock",
    },
    offers: {
      "@type": "Offer",
      category: "EV Charging Station Franchise India",
      availability: "https://schema.org/InStock",
      areaServed: {
        "@type": "Country",
        name: "India",
      },
    },
  };

  return (
    <section
      id="ev-dock-franchise"
      aria-labelledby="franchise-section-heading"
      className="relative overflow-hidden bg-[#FAFAFA] py-20 font-[Manrope,sans-serif] sm:py-24 lg:py-28"
    >
      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(franchiseSchema) }}
      />

      {/* Hidden Semantic SEO Context for Screen Readers & Crawlers */}
      <div className="sr-only">
        <h2 id="franchise-section-heading">
          EV Dock EV Charging Station Franchise &amp; Cloud CMS Platform in India
        </h2>
        <p>
          Start and manage a profitable EV charging franchise in India with EV
          Dock. Track CCS2 DC fast chargers, Type-2 AC stations, UPI &amp; RFID
          charging sessions, and automated daily bank settlements from one
          connected dashboard.
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* =====================================================
            HEADER
        ===================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <SectionHeading
            centered
            eyebrow="EV DOCK FRANCHISE"
            title="Your entire EV business,"
            highlight="in your hands."
            description="EV Dock gives EV charging franchise owners complete visibility across their network—from mobile control to real-time OCPP station monitoring and automated payouts."
          />
        </motion.div>

        {/* =====================================================
            MAIN SHOWCASE
        ===================================================== */}
        <div className="relative mt-12 overflow-hidden rounded-[28px] border border-slate-200/80 bg-[#F7F9FC] shadow-[0_24px_70px_-30px_rgba(15,23,42,0.12)] sm:mt-14">
          {/* Grid background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.32]"
            style={{
              backgroundImage:
                "linear-gradient(#dbe3ef 1px, transparent 1px), linear-gradient(90deg, #dbe3ef 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />

          {/* Soft ambient glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#C93C8F]/10 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-32 h-[360px] w-[360px] rounded-full bg-[#1E5FA8]/10 blur-[110px]"
          />

          <div className="relative grid lg:grid-cols-[0.78fr_1.22fr]">
            {/* =================================================
                LEFT CONTENT (IMPROVED LEGIBILITY & CTA)
            ================================================= */}
            <div className="relative z-10 flex flex-col justify-between p-7 sm:p-9 lg:p-11">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1E5FA8]/20 bg-[#1E5FA8]/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1E5FA8]">
                  <ShieldCheck size={13} />
                  <span>Smart Franchise CMS</span>
                </span>

                <h3 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-[28px]">
                  Control your franchise.{" "}
                  <span className="bg-gradient-to-r from-[#1E5FA8] via-[#4B4FAE] to-[#C93C8F] bg-clip-text text-transparent">
                    Wherever you are.
                  </span>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Monitor stations, adjust kWh tariffs, and track automated T+1
                  bank settlements without being tied to a desk.
                </p>
              </div>

              {/* Feature list */}
              <div className="mt-8 space-y-3.5">
                {features.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.article
                      key={item.title}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.07,
                      }}
                      className="group flex items-center gap-3.5 rounded-2xl border border-slate-200/70 bg-white/80 p-3 backdrop-blur-sm transition-all duration-300 hover:border-[#1E5FA8]/30 hover:bg-white hover:shadow-sm"
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.bg} ${item.color} transition-transform duration-300 group-hover:scale-105`}
                      >
                        <Icon size={18} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-bold text-slate-900 sm:text-[13px]">
                          {item.title}
                        </h4>
                        <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                          {item.text}
                        </p>
                      </div>

                      <ChevronRight
                        size={15}
                        className="shrink-0 text-slate-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#1E5FA8]"
                      />
                    </motion.article>
                  );
                })}
              </div>

              {/* Ecosystem & Partner CTA */}
              <div className="mt-8 border-t border-slate-200/90 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex -space-x-1.5" aria-hidden="true">
                      <span className="h-6 w-6 rounded-full border-2 border-[#F7F9FC] bg-[#1E5FA8]" />
                      <span className="h-6 w-6 rounded-full border-2 border-[#F7F9FC] bg-[#4B4FAE]" />
                      <span className="h-6 w-6 rounded-full border-2 border-[#F7F9FC] bg-[#C93C8F]" />
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      235+ active franchise hubs
                    </span>
                  </div>

                  <Link
                    to="/partner"
                    title="Apply for an EV Dock Charging Station Franchise"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all duration-300 hover:bg-[#1E5FA8]"
                  >
                    <span>Start a Franchise</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>

            {/* =================================================
                RIGHT VISUAL (INTERACTIVE CMS + FLOATING PHONE)
            ================================================= */}
            <div
              role="region"
              aria-label="EV Dock Franchise Cloud CMS and Mobile App Live Preview"
              className="relative min-h-[600px] overflow-hidden px-4 py-10 sm:px-8 lg:min-h-[640px] lg:px-8"
            >
              {/* Visual glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#1E5FA8]/10 via-[#4B4FAE]/10 to-[#C93C8F]/10 blur-[2px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80"
              />

              {/* =================================================
                  CMS DASHBOARD MOCKUP
              ================================================= */}
              <motion.div
                initial={{ opacity: 0, y: 25, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65 }}
                className="relative z-10 mx-auto w-full max-w-[650px] pt-8 sm:pt-5 lg:ml-auto lg:pt-6"
              >
                <div className="overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-[0_30px_80px_-35px_rgba(30,95,168,0.35)]">
                  {/* Browser header */}
                  <div className="flex h-9 items-center justify-between border-b border-slate-100 px-3.5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-rose-400/70" />
                      <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                      <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                    </div>

                    <div className="hidden rounded-md bg-slate-50 px-3 py-1 sm:block">
                      <span className="text-[10px] font-medium text-slate-400">
                        app.evdock.in / franchise-cms
                      </span>
                    </div>

                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#1E5FA8] to-[#C93C8F]">
                      <span className="text-[9px] font-bold text-white">EV</span>
                    </div>
                  </div>

                  {/* CMS body */}
                  <div className="flex min-h-[415px]">
                    {/* Sidebar */}
                    <aside className="hidden w-[125px] shrink-0 border-r border-slate-100 bg-[#FBFCFE] p-3 sm:block">
                      <div className="mb-6 flex items-center px-1">
                        <img
                          src={Logo}
                          alt="EV Dock EV Charging Franchise CMS Logo"
                          loading="lazy"
                          className="h-7 w-auto object-contain"
                        />
                      </div>

                      <nav aria-label="CMS preview tabs" className="space-y-1">
                        {["Overview", "Stations", "Chargers", "Sessions", "Revenue"].map(
                          (label) => {
                            const active = activeCmsTab === label;
                            return (
                              <button
                                key={label}
                                type="button"
                                onClick={() => setActiveCmsTab(label)}
                                className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                                  active
                                    ? "bg-gradient-to-r from-[#1E5FA8]/10 to-[#C93C8F]/10 font-bold text-[#4B4FAE]"
                                    : "text-slate-500 hover:bg-slate-100/70 hover:text-slate-800"
                                }`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    active ? "bg-[#4B4FAE]" : "bg-slate-300"
                                  }`}
                                />
                                <span className="text-[10px]">{label}</span>
                              </button>
                            );
                          }
                        )}
                      </nav>

                      <div className="mt-14 border-t border-slate-100 pt-3">
                        <p className="px-1.5 text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                          Account
                        </p>

                        <div className="mt-2.5 flex items-center gap-2 px-1.5">
                          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1E5FA8]/10 text-[9px] font-bold text-[#1E5FA8]">
                            FP
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-slate-700">
                              Franchise
                            </p>
                            <p className="text-[9px] text-slate-400">
                              Partner Admin
                            </p>
                          </div>
                        </div>
                      </div>
                    </aside>

                    {/* Main CMS */}
                    <main className="min-w-0 flex-1 bg-white p-3.5 sm:p-4">
                      {/* Header */}
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                            {activeCmsTab}
                          </p>
                          <p className="mt-0.5 text-sm font-bold tracking-tight text-slate-900">
                            Franchise Network Dashboard
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <div className="hidden rounded-md border border-slate-100 bg-slate-50 px-2.5 py-1 sm:block">
                            <span className="text-[9px] font-medium text-slate-500">
                              Live Telemetry
                            </span>
                          </div>

                          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-50">
                            <Bell size={11} className="text-slate-500" />
                          </div>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {stats.map((item, index) => (
                          <motion.div
                            key={item.label}
                            initial={{ opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.06 }}
                            className="rounded-xl border border-slate-100 bg-[#FBFCFE] p-2.5"
                          >
                            <p className="text-[9px] font-medium text-slate-400">
                              {item.label}
                            </p>
                            <div className="mt-1 flex items-end justify-between gap-1">
                              <p className="text-sm font-bold tracking-tight text-slate-900">
                                {item.value}
                              </p>
                              <span className="text-[9px] font-bold text-emerald-600">
                                {item.change}
                              </span>
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      {/* Main dashboard grid */}
                      <div className="mt-2.5 grid gap-2.5 sm:grid-cols-[1.35fr_0.65fr]">
                        {/* Network */}
                        <div className="overflow-hidden rounded-xl border border-slate-100 bg-[#F8FAFC]">
                          <div className="flex items-center justify-between border-b border-slate-100 bg-white px-3 py-2">
                            <div>
                              <p className="text-[10px] font-bold text-slate-800">
                                Pan-India Station Network
                              </p>
                              <p className="text-[8.5px] text-slate-400">
                                Live GPS &amp; OCPP heartbeat
                              </p>
                            </div>

                            <div className="flex items-center gap-1">
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                              <span className="text-[9px] font-semibold text-emerald-600">
                                Live
                              </span>
                            </div>
                          </div>

                          <div className="relative h-[170px]">
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 opacity-60"
                              style={{
                                backgroundImage:
                                  "linear-gradient(#dfe6ef 1px, transparent 1px), linear-gradient(90deg, #dfe6ef 1px, transparent 1px)",
                                backgroundSize: "24px 24px",
                              }}
                            />

                            {/* Roads */}
                            <div className="absolute left-[8%] top-[55%] h-px w-[85%] rotate-[12deg] bg-slate-200" />
                            <div className="absolute left-[18%] top-[15%] h-[80%] w-px rotate-[22deg] bg-slate-200" />
                            <div className="absolute left-[58%] top-[5%] h-[90%] w-px -rotate-[28deg] bg-slate-200" />

                            {/* Pins */}
                            {mapPins.map(([left, top, color], index) => (
                              <motion.div
                                key={index}
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.25 + index * 0.07 }}
                                className="absolute"
                                style={{ left, top }}
                              >
                                <div
                                  className="relative flex h-6 w-6 items-center justify-center rounded-full shadow-md"
                                  style={{ backgroundColor: color }}
                                >
                                  <Zap size={10} className="text-white" />
                                  <span
                                    className="absolute -inset-1 rounded-full opacity-25"
                                    style={{ border: `1px solid ${color}` }}
                                  />
                                </div>
                              </motion.div>
                            ))}

                            {/* Map info */}
                            <div className="absolute bottom-2 left-2 rounded-lg border border-slate-100 bg-white/95 px-2.5 py-1.5 shadow-sm backdrop-blur">
                              <p className="text-[9px] font-bold text-slate-800">
                                48 active hubs
                              </p>
                              <p className="text-[8px] text-slate-400">
                                Across your cluster
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Status */}
                        <div className="rounded-xl border border-slate-100 bg-white p-3">
                          <div className="flex items-center justify-between">
                            <p className="text-[10px] font-bold text-slate-800">
                              Charger status
                            </p>
                            <Activity size={11} className="text-[#4B4FAE]" />
                          </div>

                          <div className="mt-4 flex justify-center">
                            <div className="relative flex h-[80px] w-[80px] items-center justify-center rounded-full border-[6px] border-[#4B4FAE]/10">
                              <div className="absolute inset-[-6px] rounded-full border-[6px] border-transparent border-r-[#C93C8F] border-t-[#1E5FA8]" />
                              <div className="text-center">
                                <p className="text-sm font-extrabold tracking-tight text-slate-900">
                                  98.4%
                                </p>
                                <p className="text-[8px] font-medium text-slate-400">
                                  uptime
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 space-y-2">
                            {status.map(([label, value, dot]) => (
                              <div
                                key={label}
                                className="flex items-center justify-between"
                              >
                                <div className="flex items-center gap-1.5">
                                  <span
                                    className={`h-1.5 w-1.5 rounded-full ${dot}`}
                                  />
                                  <span className="text-[9px] text-slate-500">
                                    {label}
                                  </span>
                                </div>
                                <span className="text-[9.5px] font-bold text-slate-800">
                                  {value}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Activity */}
                      <div className="mt-2.5 rounded-xl border border-slate-100 bg-white p-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-[10px] font-bold text-slate-800">
                              Charging activity (kWh)
                            </p>
                            <p className="text-[8.5px] text-slate-400">
                              Real-time energy dispensed
                            </p>
                          </div>

                          <span className="flex items-center gap-1 text-[9px] font-semibold text-emerald-600">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Live
                          </span>
                        </div>

                        <div className="mt-2.5 flex h-9 items-end gap-1">
                          {activity.map((height, index) => (
                            <motion.div
                              key={index}
                              initial={{ height: 0 }}
                              whileInView={{ height: `${height}%` }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 0.45,
                                delay: index * 0.02,
                              }}
                              className={`flex-1 rounded-t-[2px] ${
                                index > 11
                                  ? "bg-gradient-to-t from-[#1E5FA8] to-[#C93C8F]"
                                  : "bg-slate-100"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </main>
                  </div>
                </div>
              </motion.div>

              {/* =================================================
                  PHONE FLOATING IN FRONT
              ================================================= */}
              <motion.div
                initial={{ opacity: 0, y: 30, rotate: -4 }}
                whileInView={{ opacity: 1, y: 0, rotate: -4 }}
                viewport={{ once: true }}
                animate={{ y: [0, -6, 0], rotate: [-4, -3, -4] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-[-15px] left-[4%] z-30 hidden h-[335px] w-[178px] rounded-[30px] border-[5px] border-slate-900 bg-slate-950 p-1.5 shadow-[0_30px_60px_-20px_rgba(30,95,168,0.45)] sm:block lg:left-[2%]"
              >
                <div className="h-full overflow-hidden rounded-[23px] bg-white">
                  {/* Phone header */}
                  <div className="px-4 pb-2.5 pt-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[8px] text-slate-400">
                          Partner App
                        </p>
                        <p className="mt-0.5 text-[11px] font-bold text-slate-900">
                          Good morning
                        </p>
                      </div>

                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#1E5FA8] to-[#C93C8F]">
                        <span className="text-[10px] font-bold text-white">
                          EV
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Revenue */}
                  <div className="mx-3 rounded-[16px] bg-gradient-to-br from-[#1E5FA8] via-[#4B4FAE] to-[#C93C8F] p-3 text-white">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] text-white/75">
                        Today&apos;s payout
                      </span>
                      <ArrowUpRight size={11} />
                    </div>

                    <p className="mt-2 text-lg font-extrabold tracking-tight">
                      ₹28,450
                    </p>

                    <div className="mt-1 flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                      <span className="text-[8px] font-medium text-white/85">
                        +18.6% vs yesterday
                      </span>
                    </div>
                  </div>

                  {/* Phone stats */}
                  <div className="grid grid-cols-2 gap-1.5 px-3 pt-2.5">
                    <div className="rounded-[14px] bg-slate-50 p-2.5">
                      <BatteryCharging size={12} className="text-[#1E5FA8]" />
                      <p className="mt-1 text-xs font-extrabold text-slate-900">
                        128
                      </p>
                      <p className="text-[8px] text-slate-400">Chargers</p>
                    </div>

                    <div className="rounded-[14px] bg-slate-50 p-2.5">
                      <Activity size={12} className="text-[#C93C8F]" />
                      <p className="mt-1 text-xs font-extrabold text-slate-900">
                        98.4%
                      </p>
                      <p className="text-[8px] text-slate-400">Uptime</p>
                    </div>
                  </div>

                  {/* Station */}
                  <div className="px-3 pt-3">
                    <div className="flex items-center justify-between">
                      <p className="text-[9px] font-bold text-slate-800">
                        Top station
                      </p>
                      <span className="text-[8px] font-semibold text-[#4B4FAE]">
                        Live
                      </span>
                    </div>

                    <div className="mt-1.5 flex items-center gap-1.5 rounded-[14px] border border-slate-100 p-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#4B4FAE]/10">
                        <MapPin size={10} className="text-[#4B4FAE]" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[9px] font-bold text-slate-800">
                          EV Dock Central
                        </p>
                        <p className="text-[8px] text-slate-400">
                          24 / 24 active
                        </p>
                      </div>

                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </div>
                  </div>

                  {/* Bottom nav */}
                  <div className="mt-3 flex justify-around border-t border-slate-100 py-2">
                    <span className="h-1 w-6 rounded-full bg-[#4B4FAE]" />
                    <span className="h-1 w-1 rounded-full bg-slate-200" />
                    <span className="h-1 w-1 rounded-full bg-slate-200" />
                    <span className="h-1 w-1 rounded-full bg-slate-200" />
                  </div>
                </div>
              </motion.div>

              {/* =================================================
                  SMART ALERT
              ================================================= */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.45 }}
                className="absolute bottom-[9%] left-[5%] z-40 hidden w-[185px] rounded-xl border border-slate-200 bg-white p-3 shadow-[0_18px_45px_-25px_rgba(15,23,42,0.3)] lg:block"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#C93C8F]/10">
                    <Bell size={12} className="text-[#C93C8F]" />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold text-slate-800">
                      Smart alert
                    </p>
                    <p className="text-[8.5px] text-slate-400">
                      Auto-reset triggered
                    </p>
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-1.5">
                  <span className="text-[8px] text-slate-400">2 min ago</span>
                  <span className="flex items-center gap-0.5 text-[8.5px] font-bold text-[#7A3FAF]">
                    Resolved
                    <ArrowUpRight size={9} />
                  </span>
                </div>
              </motion.div>

              {/* =================================================
                  NETWORK HEALTH
              ================================================= */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.65 }}
                className="absolute bottom-[3%] right-[4%] z-40 hidden rounded-xl border border-slate-200 bg-white p-3 shadow-[0_18px_45px_-25px_rgba(15,23,42,0.3)] sm:block"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50">
                    <IndianRupee size={13} className="text-emerald-600" />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold text-slate-800">
                      T+1 Bank Payout
                    </p>
                    <p className="text-[8.5px] text-slate-400">
                      Automated daily settlement
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* =====================================================
            BOTTOM BENEFITS (READABLE TYPOGRAPHY + SEO KEYWORDS)
        ===================================================== */}
        <div className="mt-10 grid border-y border-slate-200 sm:grid-cols-3">
          {[
            {
              title: "Mobile-First Control",
              text: "Manage your EV charging franchise, tariffs, and payouts on the go.",
              color: "#1E5FA8",
            },
            {
              title: "Real-Time OCPP Visibility",
              text: "Track every CCS2 DC and Type-2 AC charger live across India.",
              color: "#4B4FAE",
            },
            {
              title: "Automated Revenue & Alerts",
              text: "Instant UPI/RFID settlement with proactive remote diagnostics.",
              color: "#C93C8F",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              className={`py-6 ${
                index !== 2
                  ? "border-b border-slate-200 sm:border-b-0 sm:border-r sm:pr-6"
                  : ""
              } ${index > 0 ? "sm:pl-7" : ""}`}
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />

                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {item.text}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Franchise;