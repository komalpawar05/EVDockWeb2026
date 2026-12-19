import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BatteryCharging,
  Clock3,
  MapPin,
  Navigation,
  Search,
  Zap,
  RotateCcw,
} from "lucide-react";

import IndiaStationsMap from "./IndiaStationsMap";
import {
  stations,
  getDirectionsUrl,
  type Station,
  type StationStatus,
} from "../data/stations";

const LocationExplorer: React.FC = () => {
  const [selectedState, setSelectedState] = useState("All");
  const [search, setSearch] = useState("");
  const [activeStation, setActiveStation] = useState<Station | null>(null);
  const [showAllIndia, setShowAllIndia] = useState(true);

  const states = useMemo(
    () => ["All", ...Array.from(new Set(stations.map((s) => s.state)))],
    []
  );

  const filteredStations = useMemo(() => {
    const q = search.trim().toLowerCase();
    return stations.filter((s) => {
      const stateOk = selectedState === "All" || s.state === selectedState;
      const searchOk =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.state.toLowerCase().includes(q) ||
        s.area.toLowerCase().includes(q);
      return stateOk && searchOk;
    });
  }, [selectedState, search]);

  const totalChargers = useMemo(
    () => filteredStations.reduce((sum, s) => sum + s.chargers, 0),
    [filteredStations]
  );

  const currentMapStation = activeStation ?? filteredStations[0] ?? stations[0];

  const handleStateChange = (state: string) => {
    setSelectedState(state);
    setActiveStation(null);
    setShowAllIndia(true); // Fits map to show all filtered chargers for the selected state
  };

  return (
    <section  className="mx-auto max-w-7xl px-5 py-12 md:px-10 lg:px-12">
      {/* Search + State Filter Bar */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-xs">
          <Search id="location-explorer"
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setShowAllIndia(true);
            }}
            placeholder="Search state, city, or station..."
            className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {states.map((state) => (
            <button
              key={state}
              onClick={() => handleStateChange(state)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedState === state
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-blue-600"
              }`}
            >
              {state}
            </button>
          ))}
        </div>
      </div>

      {/* 2-Column Split: Station List + Map */}
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        {/* LEFT: Station List */}
        <div className="space-y-3 lg:max-h-[580px] lg:overflow-y-auto lg:pr-1">
          <AnimatePresence mode="popLayout">
            {filteredStations.length > 0 ? (
              filteredStations.map((station) => {
                const isSelected =
                  !showAllIndia && activeStation?.id === station.id;

                return (
                  <motion.div
                    key={station.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    onClick={() => {
                      setActiveStation(station);
                      setShowAllIndia(false);
                    }}
                    className={`cursor-pointer rounded-2xl border bg-white p-4 transition ${
                      isSelected
                        ? "border-blue-500 shadow-md ring-1 ring-blue-500/20"
                        : "border-slate-200 hover:border-blue-300"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-bold text-slate-900">
                            {station.name}
                          </h3>
                          <StatusBadge status={station.status} />
                        </div>
                        <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                          <MapPin size={12} className="shrink-0 text-blue-600" />
                          {station.area}, {station.city}, {station.state}
                        </p>
                      </div>
                      <a
                        href={getDirectionsUrl(station)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-blue-600"
                      >
                        <Navigation size={11} />
                        Go
                      </a>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-4 border-t border-slate-100 pt-2.5 text-[11px] text-slate-600">
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <Zap size={12} className="text-blue-600" />
                        {station.power}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <BatteryCharging size={12} className="text-emerald-600" />
                        {station.available}/{station.chargers} free
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock3 size={12} className="text-slate-400" />
                        {station.hours}
                      </span>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-12 text-center">
                <MapPin size={28} className="mx-auto text-slate-300" />
                <p className="mt-3 text-sm font-semibold text-slate-700">
                  No stations found
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT: Sticky Map */}
        <div className="lg:sticky lg:top-24">
          <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm">
            <div className="relative">
              {!showAllIndia && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveStation(null);
                    setShowAllIndia(true);
                  }}
                  className="absolute right-3 top-3 z-[400] inline-flex items-center gap-1.5 rounded-full bg-slate-900/90 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow backdrop-blur transition hover:bg-blue-600"
                >
                  <RotateCcw size={12} />
                  {selectedState === "All" ? "All India" : `All ${selectedState}`}
                </button>
              )}

              <IndiaStationsMap
                stations={filteredStations}
                activeStation={currentMapStation}
                showAllIndia={showAllIndia}
                onSelectStation={(station) => {
                  const matched = filteredStations.find(
                    (s) => s.id === station.id
                  );
                  if (matched) {
                    setActiveStation(matched);
                    setShowAllIndia(false);
                  }
                }}
              />
            </div>

            {/* Map Footer Strip */}
            <div className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900">
                  {showAllIndia
                    ? `${filteredStations.length} station${
                        filteredStations.length === 1 ? "" : "s"
                      } (${totalChargers} chargers) ${
                        selectedState === "All"
                          ? "across India"
                          : `in ${selectedState}`
                      }`
                    : currentMapStation.name}
                </p>
                <p className="truncate text-xs text-slate-500">
                  {showAllIndia
                    ? "Click any pin or station card to zoom in"
                    : currentMapStation.address}
                </p>
              </div>

              {!showAllIndia && (
                <a
                  href={getDirectionsUrl(currentMapStation)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-500"
                >
                  <Navigation size={13} />
                  Directions
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const StatusBadge = ({ status }: { status: StationStatus }) => {
  const styles: Record<string, string> = {
    Live: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    Expanding: "bg-blue-50 text-blue-700 ring-blue-200",
    "Coming Soon": "bg-slate-100 text-slate-600 ring-slate-200",
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ring-1 ring-inset ${styles[status]}`}
    >
      {status === "Live" && (
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
      )}
      {status}
    </span>
  );
};

export default LocationExplorer;