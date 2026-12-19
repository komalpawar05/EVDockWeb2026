import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import Herobg from "../assets/evcharging-hero.png";

const seoSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "EV Dock Charging Network & Franchise",
  provider: {
    "@type": "Organization",
    name: "EV Dock",
    areaServed: ["Thane", "Mumbai", "Maharashtra", "India"],
  },
  serviceType: [
    "EV Charging Station",
    "DC Fast Charging",
    "AC Home & Office Charging",
    "EV Charging Franchise",
    "White-Label EV CMS Software",
  ],
  description:
    "Fast AC and DC electric vehicle charging stations across Thane, Mumbai, and India, plus turnkey EV charging station franchises and white-label CMS solutions.",
};

const Hero = () => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#04060b] text-white"
    >
      {/* Structured Data for Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(seoSchema) }}
      />

      {/* =====================================================
          BACKGROUND IMAGE (ANCHORED RIGHT SO STATION BREATHES)
      ====================================================== */}
      <motion.div
        initial={{ scale: 1.02 }}
        animate={{ scale: 1.06 }}
        transition={{
          duration: 28,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="absolute inset-0"
      >
        <img
          src={Herobg}
          alt="EV Dock DC fast electric vehicle charging station in Thane and Mumbai, India"
          fetchPriority="high"
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover object-center lg:object-[72%_center]"
        />
      </motion.div>

      {/* Clean, Subtle Cinematic Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#04060b]/92 via-[#04060b]/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#04060b] via-[#04060b]/70 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#04060b]/70 to-transparent" />

      {/* Spacer for fixed Navbar */}
      <div className="h-24 shrink-0" />

      {/* =====================================================
          MAIN CONTENT — SPACIOUS & MINIMAL
      ====================================================== */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-16 lg:px-16">
        <div className="max-w-2xl">
          

          {/* Spacious, High-Impact H1 */}
          <h1
            id="hero-heading"
            className="text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[4.25rem]"
          >
            Fast EV Charging{" "}
            <span className="block bg-gradient-to-r from-cyan-200 via-blue-300 to-white bg-clip-text font-light text-transparent">
              Built for India.
            </span>
          </h1>

          {/* Concise SEO Description */}
          <p className="mt-7 max-w-lg text-base font-light leading-relaxed text-slate-300/95 sm:text-lg">
            Charge seamlessly across EV Dock&apos;s AC &amp; DC fast charging
            stations or launch a turnkey{" "}
            <span className="font-normal text-white">
              EV charging station franchise
            </span>{" "}
            powered by our mobile app and white-label CMS.
          </p>

          {/* Clean, Uncluttered CTAs */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              to="/partner"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#04060b] transition-all duration-300 hover:bg-cyan-50"
            >
              <span>Start an EV Franchise</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              to="/evnetwork#location-explorer"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-8 py-4 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/[0.09]"
            >
              <MapPin size={15} className="text-cyan-300" />
              <span>Find Charging Stations</span>
            </Link>
          </div>
        </div>
      </div>

      {/* =====================================================
          WHISPER-THIN BOTTOM METRICS BAR
      ====================================================== */}
      <div className="relative z-10 border-t border-white/10 bg-[#04060b]/40 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-6 px-6 py-6 sm:grid-cols-4 lg:px-16">
          <div>
            <p className="text-2xl font-semibold tracking-tight text-white">
              1,164<span className="text-cyan-400">+</span>
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-slate-400">
              Charging Points
            </p>
          </div>

          <div>
            <p className="text-2xl font-semibold tracking-tight text-white">
              ~99<span className="text-cyan-400">%</span>
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-slate-400">
              Network Uptime
            </p>
          </div>

          <div>
            <p className="text-2xl font-semibold tracking-tight text-white">
              AC &amp; DC
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-slate-400">
              CCS2 &middot; Type-2
            </p>
          </div>

          <div className="flex items-center justify-start sm:justify-end">
            <Link
              to="/cms"
              className="group inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-slate-300 transition hover:text-cyan-300"
            >
              <span>Explore CMS</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;