import React from "react";
import { Sparkles } from "lucide-react";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import LocationExplorer from "../components/LocationExplorer";

const EVNetwork: React.FC = () => {
  return (
    <main className="min-h-screen bg-[#F5F8FC] text-slate-900">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#06111E] text-white">
        <Navbar />
        <div className="pointer-events-none absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 top-10 h-[400px] w-[400px] rounded-full bg-cyan-500/15 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl px-5 pb-16 pt-32 text-center md:px-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-blue-200">
            <Sparkles size={13} className="text-cyan-300" />
            EV Dock Network
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
            Find an EV Dock{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              charging station.
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-400 sm:text-base">
            Filter by state or search any station to view its exact location and
            get Google Maps directions.
          </p>
        </div>
      </section>

      {/* SEPARATE LOCATION COMPONENT */}
      <LocationExplorer />

      <Footer />
    </main>
  );
};

export default EVNetwork;