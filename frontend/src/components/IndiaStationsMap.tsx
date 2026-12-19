import React, { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Navigation, Zap } from "lucide-react";

type Status = "Live" | "Private Residential" | "Coming Soon";

export type MapStation = {
  id: number;
  name: string;
  city: string;
  status: Status;
  power: string;
  available: number;
  chargers: number;
  latitude: number;
  longitude: number;
  mapsUrl?: string;
};

const pinColors: Record<Status, string> = {
  Live: "#10b981",
  "Private Residential": "#b5ad07",
  "Coming Soon": "#64748b",
};

const getPin = (status: Status, active: boolean) => {
  const c = pinColors[status];
  const size = active ? 42 : 30;

  return L.divIcon({
    className: "",
    html: `
      <div style="
        position:relative;
        width:${size}px;
        height:${size}px;
        display:flex;
        align-items:center;
        justify-content:center;
        background:transparent;
        transition:transform 0.2s ease;
        transform:${active ? "scale(1.1)" : "scale(1)"};
      ">
        ${
          active
            ? `<span style="
                position:absolute;
                bottom:-2px;
                left:50%;
                transform:translateX(-50%);
                width:28px;
                height:28px;
                border-radius:9999px;
                background:${c}40;
                border:2px solid ${c};
                animation:evPulse 1.6s ease-out infinite;
                pointer-events:none;
              "></span>`
            : ""
        }
        <svg
          width="${size}"
          height="${size}"
          viewBox="0 0 36 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style="position:relative;z-index:2;filter:drop-shadow(0 3px 6px rgba(0,0,0,0.45));"
        >
          <path
            d="M18 1C8.611 1 1 8.611 1 18c0 12.25 17 25 17 25s17-12.75 17-25C35 8.611 27.389 1 18 1z"
            fill="${c}"
            stroke="#ffffff"
            stroke-width="2.2"
          />
          <path
            d="M19.5 8.5L11.5 19.5H17.5L16.5 27.5L24.5 16.5H18.5L19.5 8.5Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
  });
};

const FlyTo = ({
  station,
  stations,
  all,
}: {
  station: MapStation | null;
  stations: MapStation[];
  all: boolean;
}) => {
  const map = useMap();

  useEffect(() => {
    if (!all && station) {
      map.flyTo([station.latitude, station.longitude], 14, { duration: 0.9 });
    } else if (stations.length > 0) {
      const bounds = L.latLngBounds(
        stations.map((s) => [s.latitude, s.longitude] as [number, number])
      );
      map.flyToBounds(bounds, { padding: [40, 40], maxZoom: 12, duration: 0.9 });
    } else {
      map.flyTo([21.1458, 79.0882], 5, { duration: 0.9 });
    }
  }, [station, stations, all, map]);

  return null;
};

type Props = {
  stations: MapStation[];
  activeStation: MapStation | null;
  showAllIndia: boolean;
  onSelectStation: (station: MapStation) => void;
};

const IndiaStationsMap: React.FC<Props> = ({
  stations,
  activeStation,
  showAllIndia,
  onSelectStation,
}) => {
  const [satellite, setSatellite] = useState(true);

  const counts = useMemo(() => {
    return {
      Live: stations.filter((s) => s.status === "Live").length,
      "Private Residential": stations.filter((s) => s.status === "Private Residential").length,
      "Coming Soon": stations.filter((s) => s.status === "Coming Soon").length,
    };
  }, [stations]);

  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-t-[24px] bg-slate-900">
      {/* Pulse animation for the active pin */}
      <style>{`
        @keyframes evPulse {
          0% { transform: translateX(-50%) scale(0.6); opacity: 0.9; }
          100% { transform: translateX(-50%) scale(2.1); opacity: 0; }
        }
      `}</style>

      {/* Satellite / Street Toggle */}
      <button
        type="button"
        onClick={() => setSatellite((prev) => !prev)}
        className="absolute left-3 top-3 z-[400] rounded-full bg-slate-900/90 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-md backdrop-blur transition hover:bg-blue-600"
      >
        {satellite ? "Street Map" : "Satellite View"}
      </button>

      <MapContainer
        center={[21.1458, 79.0882]}
        zoom={5}
        scrollWheelZoom={true}
        className="z-0 h-full w-full"
      >
        {satellite ? (
          <>
            <TileLayer
              attribution="Tiles &copy; Esri"
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            />
            <TileLayer url="https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}" />
          </>
        ) : (
          <TileLayer
            attribution="&copy; OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        )}

        <FlyTo station={activeStation} stations={stations} all={showAllIndia} />

        {stations.map((s) => (
          <Marker
            key={s.id}
            position={[s.latitude, s.longitude]}
            icon={getPin(s.status, !showAllIndia && activeStation?.id === s.id)}
            eventHandlers={{ click: () => onSelectStation(s) }}
          >
            <Popup>
              <div className="min-w-[180px] font-sans">
                <p className="text-sm font-bold text-slate-900">{s.name}</p>
                <p className="text-[11px] text-slate-500">{s.city}</p>
                <div className="my-2 flex justify-between text-[11px] font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-1">
                    <Zap size={12} className="text-blue-600" /> {s.power}
                  </span>
                  <span>
                    {s.available}/{s.chargers} free
                  </span>
                </div>
                <a
                  href={
                    s.mapsUrl ||
                    `https://www.google.com/maps/dir/?api=1&destination=${s.latitude},${s.longitude}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1 rounded-lg bg-blue-600 py-1.5 text-[11px] font-semibold text-white hover:bg-blue-500"
                >
                  <Navigation size={11} /> Directions
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Dynamic Status Legend with Live Counts */}
      <div className="pointer-events-none absolute bottom-3 left-3 z-[400] flex flex-wrap gap-3 rounded-full bg-white/95 px-3.5 py-1.5 text-[10px] font-bold text-slate-700 shadow backdrop-blur">
        {(Object.entries(pinColors) as [Status, string][]).map(
          ([label, color]) => (
            <span key={label} className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: color }}
              />
              {label} ({counts[label]})
            </span>
          )
        )}
      </div>
    </div>
  );
};

export default IndiaStationsMap;