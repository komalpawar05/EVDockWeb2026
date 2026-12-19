import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Pause,
  Play,
  ArrowUpRight,
  ParkingCircle,
  Handshake,
  TrendingUp,
  Building2,
} from "lucide-react";
import { Link } from "react-router-dom";

import HeroVideo from "../assets/ev-dock-smart-charging.mp4";
import SectionHeading from "./Common/SectionHeading";

const VideoSection = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);

    return () => {
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
    };
  }, []);

  const partnerSteps = [
    {
      step: "01",
      icon: ParkingCircle,
      title: "Monetize Your Idle Parking",
      desc: "Turn unused commercial, hotel, or retail parking space into a high-demand EV charging asset.",
    },
    {
      step: "02",
      icon: Handshake,
      title: "Zero-Hassle Turnkey Setup",
      desc: "Partner with EV Dock—we handle charger installation, OCPP software, and 24/7 maintenance.",
    },
    {
      step: "03",
      icon: TrendingUp,
      title: "Attract High-Value EV Footfall",
      desc: "EV riders stop to charge, increasing dwell time, repeat visits, and passive charging revenue.",
    },
  ];

  return (
    <section
      aria-label="EV Dock Parking Host and Franchise Partnership Opportunity"
      className="relative overflow-hidden bg-gradient-to-b from-[#040814] via-[#071226] to-[#040814] py-20 text-white sm:py-24 lg:py-28"
    >
      {/* =====================================================
          DARK BLUE AMBIENT LIGHTING & SUBTLE GRID
      ====================================================== */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-1/4 h-[520px] w-[520px] rounded-full bg-blue-600/20 blur-[150px]" />
        <div className="absolute right-0 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-cyan-500/15 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(147,197,253,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(147,197,253,0.4) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_auto] lg:gap-20">
          {/* =====================================================
              LEFT COLUMN — BUSINESS & FRANCHISE PITCH (Matches Video)
          ====================================================== */}
          <div>
            <SectionHeading
              eyebrow="EV DOCK PARTNER PROGRAM"
              title="Turn your parking into"
              titleClassName="text-white"
              highlight="a business asset."
              description="Every day, EV drivers pass by looking for a reliable charger. Partner with EV Dock to host a fast EV charging station and unlock a new revenue stream across India."
            />

            {/* 3-Step Partner Value Cards */}
            <div className="mt-10 space-y-4">
              {partnerSteps.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="group flex items-start gap-4 rounded-2xl border border-blue-400/15 bg-blue-950/30 p-4 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/40 hover:bg-blue-900/35 sm:p-5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/15 text-cyan-300 transition-colors duration-300 group-hover:bg-blue-500 group-hover:text-white">
                      <Icon size={18} />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-bold tracking-wider text-cyan-400">
                          {item.step}
                        </span>
                        <h3 className="text-base font-bold text-white">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Crawl-able B2B & Franchise CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/partner"
                className="group inline-flex items-center gap-2.5 rounded-full bg-blue-500 px-6 py-3.5 text-xs font-bold text-white shadow-[0_12px_35px_rgba(59,130,246,0.35)] transition-all duration-300 hover:bg-cyan-400 hover:text-[#040814]"
              >
                <Building2 size={15} />
                Partner with EV Dock Today
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                to="/white-label"
                className="inline-flex items-center gap-2 rounded-full border border-blue-300/25 bg-white/[0.04] px-6 py-3.5 text-xs font-bold text-white backdrop-blur-md transition-colors hover:border-cyan-400/50 hover:bg-blue-500/15"
              >
                Explore Franchise Models
              </Link>
            </div>
          </div>

          {/* =====================================================
              RIGHT COLUMN — MOBILE DEVICE FRAME (ORIGINAL 9:16 VIDEO)
          ====================================================== */}
          <motion.div
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto w-full max-w-[330px] lg:mx-0"
          >
            {/* Blue Glow Behind Phone */}
            <div className="pointer-events-none absolute -inset-8 rounded-[56px] bg-gradient-to-tr from-blue-600/35 via-cyan-400/20 to-indigo-500/30 blur-2xl" />

            {/* Hardware Side Buttons */}
            <div className="pointer-events-none absolute -left-[3px] top-28 h-8 w-[3px] rounded-l-sm bg-slate-600" />
            <div className="pointer-events-none absolute -left-[3px] top-40 h-12 w-[3px] rounded-l-sm bg-slate-600" />
            <div className="pointer-events-none absolute -left-[3px] top-56 h-12 w-[3px] rounded-l-sm bg-slate-600" />
            <div className="pointer-events-none absolute -right-[3px] top-44 h-16 w-[3px] rounded-r-sm bg-slate-600" />

            {/* Outer Metallic Phone Chassis */}
            <div className="relative rounded-[48px] border-[2px] border-blue-300/25 bg-gradient-to-b from-[#1a2639] via-[#0d1524] to-[#162235] p-[10px] shadow-[0_35px_90px_rgba(0,0,0,0.75)]">
              {/* Inner Black Glass Bezel */}
              <div className="relative overflow-hidden rounded-[38px] border border-white/10 bg-black">
                {/* Dynamic Island / Speaker Notch */}
                <div className="pointer-events-none absolute left-1/2 top-3 z-20 flex h-6 w-28 -translate-x-1/2 items-center justify-between rounded-full border border-white/10 bg-black/90 px-3 shadow-md">
                  <span className="h-1.5 w-8 rounded-full bg-slate-800" />
                  <span className="h-2 w-2 rounded-full bg-blue-950 ring-1 ring-blue-400/40" />
                </div>

                {/* Original Aspect Ratio Video (Zero Cropping) */}
                <video
                  ref={videoRef}
                  src={HeroVideo}
                  aria-label="EV Dock business partnership video showing how commercial parking spaces earn revenue with EV chargers"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className="block h-auto w-full"
                />

                {/* Top Overlay Badge */}
                <div className="absolute left-3.5 right-3.5 top-11 z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Business Host
                  </span>

                  <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[10px] font-bold text-cyan-300 backdrop-blur-md">
                    Pan-India
                  </span>
                </div>

                {/* Play / Pause Button */}
                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label={
                    isPlaying
                      ? "Pause partner opportunity video"
                      : "Play partner opportunity video"
                  }
                  className="absolute bottom-6 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white shadow-lg backdrop-blur-md transition-transform duration-200 hover:scale-105 hover:border-cyan-400 hover:bg-blue-500"
                >
                  {isPlaying ? (
                    <Pause size={15} fill="currentColor" />
                  ) : (
                    <Play size={15} fill="currentColor" className="ml-0.5" />
                  )}
                </button>

                {/* Bottom iOS Home Indicator Bar */}
                <div className="pointer-events-none absolute bottom-2 left-1/2 z-20 h-1 w-28 -translate-x-1/2 rounded-full bg-white/60" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;