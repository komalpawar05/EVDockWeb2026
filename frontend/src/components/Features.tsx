import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SectionHeading from "./Common/SectionHeading";
import {
  CreditCard,
  Smartphone,
  ShieldCheck,
  ArrowUpRight,
  Zap,
  QrCode,
  Wifi,
  TrendingUp,
  Activity,
  PlugZap,
} from "lucide-react";

const specialFeatures = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "EV Dock Franchise",
    description: "Live charger telemetry and automated daily bank payouts.",
    tag: "Partner CMS",
    to: "/partner",
  },
  {
    number: "02",
    icon: Smartphone,
    title: "Live App Charging Track",
    description: "Monitor live kW speed, battery %, and slot status on mobile.",
    tag: "iOS & Android",
    to: "/home-charger",
  },
  {
    number: "03",
    icon: CreditCard,
    title: "RFID Card & Auto Charge",
    description: "Tap your RFID pass or plug in for instant auto-start.",
    tag: "2-Sec Start",
    to: "/public-charging",
  },
  {
    number: "04",
    icon: QrCode,
    title: "Instant UPI Charging",
    description: "Scan QR and pay directly—zero wallet lock-in.",
    tag: "Hassle-Free",
    to: "/public-charging",
  },
];

const Features = () => {
  const [previewMode, setPreviewMode] = useState("driver");

  return (
    <section
      aria-label="Why EV Dock Features"
      className="relative overflow-hidden bg-white py-20 text-slate-950 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/60 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="mx-auto max-w-xl text-center">
          <SectionHeading
            centered
            eyebrow="WHY EV DOCK"
            title="Hassle-free charging &"
            highlight="smart franchise control."
            description="Instant UPI, RFID, Auto Charge, and live app tracking for drivers and franchise partners."
          />
        </div>

        {/* COMPACT ECOSYSTEM SHOWCASE */}
        <div className="mt-12 overflow-hidden rounded-[28px] border border-slate-800/90 bg-gradient-to-br from-[#060E1B] via-[#0B192E] to-[#071222] p-6 text-white shadow-[0_20px_60px_rgba(7,17,31,0.16)] sm:p-8 lg:mt-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* LEFT: PUNCHY VALUE + TOGGLE */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-cyan-300">
                <Zap size={12} className="fill-cyan-300" />
                <span>More Effective. Zero Hassle.</span>
              </div>

              <h3 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
                Plug, tap, or scan.{" "}
                <span className="text-cyan-300">Track everything live.</span>
              </h3>

              {/* Quick Feature Pills */}
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "Auto Charge",
                  "RFID Pass",
                  "Direct UPI",
                  "Live App Track",
                  "Franchise CMS",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-semibold text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* View Switcher */}
              <div className="mt-7 inline-flex rounded-xl border border-white/10 bg-white/[0.05] p-1">
                <button
                  type="button"
                  onClick={() => setPreviewMode("driver")}
                  className={`rounded-lg px-4 py-2 text-xs font-bold transition-all ${
                    previewMode === "driver"
                      ? "bg-[#1E5FA8] text-white shadow-md"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Driver Live Track
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode("franchise")}
                  className={`rounded-lg px-4 py-2 text-xs font-bold transition-all ${
                    previewMode === "franchise"
                      ? "bg-cyan-500 text-slate-950 shadow-md"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Franchise Partner Track
                </button>
              </div>
            </div>

            {/* RIGHT: COMPACT TELEMETRY & RFID/AUTO CARD */}
            <div className="lg:col-span-6">
              <div className="mx-auto max-w-md space-y-3">
                {/* RFID + Auto Charger Strip */}
                <div className="flex items-center justify-between rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-[#1E5FA8]/90 to-[#0D2E57] px-4 py-3 shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-cyan-200">
                      <Wifi size={17} className="rotate-90" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-cyan-200">
                        RFID &amp; AUTO CHARGER
                      </p>
                      <p className="text-xs font-bold text-white">
                        Plug-In Auto Start • UPI Linked
                      </p>
                    </div>
                  </div>
                  <PlugZap size={18} className="text-emerald-300" />
                </div>

                {/* Live Screen Card */}
                <div className="rounded-2xl border border-white/15 bg-[#081324]/95 p-5 shadow-xl">
                  {previewMode === "driver" ? (
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2 font-bold text-cyan-300">
                          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                          AUTO CHARGING LIVE
                        </span>
                        <span className="text-slate-400">60 kW DC</span>
                      </div>

                      <div className="mt-3 flex items-baseline justify-between">
                        <p className="text-3xl font-extrabold text-white">
                          78<span className="text-base text-cyan-400">%</span>
                        </p>
                        <p className="text-sm font-bold text-emerald-400">
                          ₹331 • UPI Auto-Pay
                        </p>
                      </div>

                      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2 font-bold text-cyan-300">
                          <Activity size={14} className="text-emerald-400" />
                          FRANCHISE LIVE TRACK
                        </span>
                        <span className="font-bold text-emerald-300">
                          Online
                        </span>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                          <p className="text-[11px] text-slate-400">
                            Today&apos;s Payout
                          </p>
                          <p className="mt-0.5 flex items-center gap-1 text-lg font-extrabold text-white">
                            ₹6,840
                            <TrendingUp
                              size={14}
                              className="text-emerald-400"
                            />
                          </p>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                          <p className="text-[11px] text-slate-400">
                            Energy Sold
                          </p>
                          <p className="mt-0.5 text-lg font-extrabold text-cyan-300">
                            342 kWh
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 FEATURE CARDS */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {specialFeatures.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  to={feature.to}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-slate-800/90 bg-gradient-to-b from-[#07111F] via-[#0B182B] to-[#081324] p-6 text-white shadow-[0_16px_40px_rgba(7,17,31,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50"
                >
                  <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300 group-hover:w-full" />

                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-cyan-300 transition-colors group-hover:bg-[#1E5FA8] group-hover:text-white">
                        <Icon size={19} strokeWidth={1.8} />
                      </div>
                      <span className="text-xs font-bold tracking-[0.16em] text-slate-500 group-hover:text-cyan-400">
                        {feature.number}
                      </span>
                    </div>

                    <h4 className="mt-6 text-base font-bold text-white transition-colors group-hover:text-cyan-300">
                      {feature.title}
                    </h4>

                    <p className="mt-2 text-xs font-medium leading-relaxed text-slate-300">
                      {feature.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3.5">
                    <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-slate-300 group-hover:text-cyan-300">
                      {feature.tag}
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300"
                    />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;