import { motion } from "framer-motion";
import {
  BatteryCharging,
  CheckCircle2,
  CreditCard,
  MapPin,
  Sparkles,
  Zap,
} from "lucide-react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import SectionHeading from "./Common/SectionHeading";

import AppImage from "../assets/app.png";

const features = [
  {
    icon: MapPin,
    title: "Find Nearby Chargers",
    text: "Discover live AC & CCS2 DC fast stations across India.",
  },
  {
    icon: Zap,
    title: "Start & Monitor Live",
    text: "Track battery %, power (kW), and session time remotely.",
  },
  {
    icon: CreditCard,
    title: "Seamless Payments",
    text: "Pay instantly with UPI, cards, or EV Dock Wallet.",
  },
];

const AppSection = () => {
  // Structured Data (JSON-LD) for EV Dock Mobile App SEO
  const mobileAppSchema = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "EV Dock — EV Charging Station Finder & App",
    operatingSystem: "ANDROID, IOS",
    applicationCategory: "UtilitiesApplication",
    description:
      "Find nearby EV charging stations across India, check live charger availability, start and monitor charging sessions, and pay securely via UPI and cards.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    brand: {
      "@type": "Brand",
      name: "EV Dock",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };

  return (
    <section
      id="mobile-app"
      aria-labelledby="mobile-app-heading"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50/70 via-white to-slate-50/60 py-20 sm:py-24 lg:py-28"
    >
      {/* SEO JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(mobileAppSchema) }}
      />

      {/* Semantic Screen-Reader & Search Crawler Context */}
      <div className="sr-only">
        <h2 id="mobile-app-heading">
          EV Dock EV Charging Mobile App for Android and iOS in India
        </h2>
        <p>
          Locate nearby CCS2 DC fast chargers and Type-2 AC EV charging stations,
          monitor real-time charging status, and pay securely using UPI, RFID,
          and cards with the EV Dock app.
        </p>
      </div>

      {/* =====================================================
          AMBIENT BACKGROUND
      ====================================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Subtle Architectural Dot Grid */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Soft Ambient Gradient Orbs */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.14, 0.22, 0.14] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[4%] top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[#1E5FA8] blur-[130px]"
        />
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute right-[22%] top-1/3 h-[340px] w-[340px] rounded-full bg-[#7A3FAF] blur-[120px]"
        />
        <div className="absolute -left-32 -top-32 h-[320px] w-[320px] rounded-full bg-[#6FA8FF]/15 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          {/* ===================================================
              LEFT CONTENT
          ==================================================== */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 max-w-xl"
          >
            {/* Eyebrow Pill */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#1E5FA8]/15 bg-white/80 px-3.5 py-1.5 shadow-sm backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#1E5FA8]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1E5FA8]">
                EV Dock Mobile App
              </span>
            </div>

            <SectionHeading
              title="Your EV charging"
              highlight="made simple."
              description="Find nearby charging stations, check live availability, start charging, and pay securely—all from one sleek mobile app built for Indian EV drivers."
            />

            {/* Features */}
            <div className="mt-8 space-y-3.5">
              {features.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ delay: index * 0.09, duration: 0.45 }}
                    whileHover={{ x: 4 }}
                    className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/85 p-3.5 shadow-[0_6px_24px_rgba(15,23,42,0.03)] backdrop-blur-md transition-all duration-300 hover:border-[#1E5FA8]/25 hover:bg-white hover:shadow-[0_14px_36px_rgba(30,95,168,0.08)]"
                  >
                    <div
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#1E5FA8]/10 to-[#7A3FAF]/10 text-[#1E5FA8] transition-all duration-300 group-hover:from-[#1E5FA8] group-hover:to-[#7A3FAF] group-hover:text-white group-hover:shadow-md group-hover:shadow-blue-500/20"
                    >
                      <Icon size={19} strokeWidth={1.9} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-5 text-slate-500">
                        {item.text}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Download Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              {/* Google Play */}
              <motion.a
                href="https://play.google.com/store/apps/details?id=app.evdock.evdock&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download EV Dock EV Charging App on Google Play"
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 rounded-2xl bg-[#07111F] px-5 py-3.5 text-white shadow-[0_14px_32px_rgba(7,17,31,0.18)] transition-all hover:bg-[#0E1E36] hover:shadow-[0_18px_38px_rgba(7,17,31,0.24)]"
              >
                <FaGooglePlay size={20} aria-hidden="true" />
                <div className="text-left leading-none">
                  <span className="text-[9px] font-medium uppercase tracking-wider text-white/55">
                    Get it on
                  </span>
                  <p className="mt-1 text-sm font-bold">Google Play</p>
                </div>
              </motion.a>

              {/* App Store */}
              <motion.a
                href="https://apps.apple.com/in/app/ev-dock/id1625633222"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download EV Dock EV Charging App on Apple App Store"
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-slate-900 shadow-[0_10px_26px_rgba(15,23,42,0.06)] transition-all hover:border-slate-300 hover:shadow-[0_14px_32px_rgba(15,23,42,0.1)]"
              >
                <FaApple size={22} aria-hidden="true" />
                <div className="text-left leading-none">
                  <span className="text-[9px] font-medium uppercase tracking-wider text-slate-400">
                    Download on the
                  </span>
                  <p className="mt-1 text-sm font-bold">App Store</p>
                </div>
              </motion.a>
            </div>

            {/* Trust Row */}
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5">
              {["Live availability", "Secure UPI payments", "OCPI networks"].map(
                (item) => (
                  <span
                    key={item}
                    className="flex items-center gap-1.5 text-xs font-medium text-slate-600"
                  >
                    <CheckCircle2
                      size={14}
                      strokeWidth={2.2}
                      aria-hidden="true"
                      className="text-emerald-500"
                    />
                    {item}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* ===================================================
              RIGHT — PREMIUM FLOATING APP VISUAL
          ==================================================== */}
          <motion.div
            role="region"
            aria-label="EV Dock Mobile App live charging preview"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex min-h-[450px] items-center justify-center lg:min-h-[540px]"
          >
            {/* Breathing Multi-Color Aura */}
            <motion.div
              aria-hidden="true"
              animate={{ scale: [0.94, 1.07, 0.94], opacity: [0.4, 0.65, 0.4] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute h-[340px] w-[340px] rounded-full bg-gradient-to-tr from-[#1E5FA8]/25 via-[#7A3FAF]/20 to-[#E04578]/15 blur-[85px] sm:h-[430px] sm:w-[430px]"
            />

            {/* Pulsing Radar Wave */}
            {[0, 1.6].map((delay) => (
              <motion.div
                key={delay}
                aria-hidden="true"
                animate={{ scale: [0.75, 1.32], opacity: [0.4, 0] }}
                transition={{
                  duration: 4.4,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay,
                }}
                className="pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-[#1E5FA8]/20 sm:h-[360px] sm:w-[360px]"
              />
            ))}

            {/* Rotating Orbit Ring */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-dashed border-[#1E5FA8]/20 sm:h-[460px] sm:w-[460px]"
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#1E5FA8] shadow-[0_0_16px_rgba(30,95,168,0.6)]" />
            </motion.div>

            {/* Inner Subtle Ring */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: -360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute h-[270px] w-[270px] rounded-full border border-[#7A3FAF]/15 sm:h-[380px] sm:w-[380px]"
            >
              <span className="absolute bottom-3 right-12 h-2.5 w-2.5 rounded-full bg-[#7A3FAF] shadow-[0_0_14px_rgba(122,63,175,0.6)]" />
            </motion.div>

            {/* Floating App Mockup (No boxed frame) */}
            <motion.img
              src={AppImage}
              alt="EV Dock Mobile App showing nearby EV charging stations, live battery charging progress, and UPI payment options"
              loading="lazy"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 w-[290px] object-contain drop-shadow-[0_32px_55px_rgba(15,23,42,0.24)] sm:w-[360px] lg:w-[420px] xl:w-[460px]"
            />

            {/* Floating Charging Status Badge */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-[2%] top-[18%] z-20 rounded-2xl border border-white/90 bg-white/92 px-3.5 py-2.5 shadow-[0_16px_40px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:left-[6%]"
            >
              <div className="flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"
                >
                  <BatteryCharging size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Charging
                  </p>
                  <p className="text-sm font-bold text-slate-900">78% SoC</p>
                </div>
              </div>
            </motion.div>

            {/* Floating Nearest Charger Badge */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[14%] right-[2%] z-20 rounded-2xl border border-white/90 bg-white/92 px-3.5 py-2.5 shadow-[0_16px_40px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:right-[4%]"
            >
              <div className="flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1E5FA8]/10 text-[#1E5FA8]"
                >
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Nearest Charger
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    1.2 km away
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppSection;