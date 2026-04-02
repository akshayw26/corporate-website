import React, { useRef } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Tooltip,
  Polyline, // ✅ Added
} from "react-leaflet";
import { motion } from "framer-motion";

const locations = [
  {
    city: "Gujarat",
    role: "Manufacturing Plant",
    flag: "🏭",
    badge: "Manufacturing",
    badgeStyle: "bg-orange-500/20 text-orange-400",
    lat: 22.2587,
    lng: 71.1924,
    color: "#FF6B2B",
  },
  {
    city: "Mumbai",
    role: "Head Office & Corporate",
    flag: "🏙️",
    badge: "India HQ",
    badgeStyle: "bg-white/40 text-white",
    lat: 19.076,
    lng: 72.8777,
    color: "#FFFFFF",
  },
  {
    city: "Trivandrum",
    role: "CSR — TTSS School",
    flag: "🌴",
    badge: "CSR",
    badgeStyle: "bg-green-400/20 text-green-400",
    lat: 8.5241,
    lng: 76.9366,
    color: "#138808",
  },
  {
    city: "Miami",
    role: "Central American Operations",
    flag: "🌎",
    badge: "Americas",
    badgeStyle: "bg-red-500/20 text-red-300",
    lat: 25.7617,
    lng: -80.1918,
    color: "#f21128",
  },
  {
    city: "Guatemala",
    role: "Office & Sales Operations",
    flag: "🌋",
    badge: "Americas",
    badgeStyle: "bg-yellow-500/20 text-yellow-400",
    lat: 14.6349,
    lng: -90.5069,
    color: "#FFE600",
  },
  {
    city: "El Salvador",
    role: "Office & Sales Operations",
    flag: "🌊",
    badge: "Americas",
    badgeStyle: "bg-purple-500/20 text-purple-400",
    lat: 13.6929,
    lng: -89.2182,
    color: "#7C3AED",
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 80, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function PresenceSection() {
  const mapRef = useRef(null);

  const mumbai = locations.find((loc) => loc.city === "Mumbai");
  const connectedCities = ["Miami", "Guatemala", "El Salvador"];

  return (
    <section className="bg-linear-to-br from-dark via-[#1f1001]  to-dark text-white px-6 sm:px-10 lg:px-20 py-12 sm:py-16 lg:py-20">
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        id="pulse-about"
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-[3px] bg-prism-orange rounded-sm" />
          <span className="text-xs md:text-sm font-jakarta font-bold tracking-[0.12em] uppercase text-white/70">
            Presence
          </span>
        </div>

        <h2 className="font-inter text-3xl md:text-[clamp(1.8rem,2.5vw,2.5rem)] font-bold  mb-6">
          Prism, Wherever Patients Need Us.
        </h2>

        <p className="text-white/70 font-roboto max-w-3xl  text-base md:text-lg">
          At Prism Life Sciences, our reach reflects our responsibility. Today,
          Prism is present across 22 countries, delivering trusted healthcare
          solutions through strong field excellence and strategic partnerships.
          Our expanding global footprint spans dermatology, cardiology,
          nutrition, ophthalmology, and neuropsychiatry — ensuring quality
          science and patient-focused care travel far beyond borders.
        </p>

        <div className="mt-14 ">
          <div
            ref={mapRef}
            className="relative z-0 bg-white/5 border border-white/10 rounded-2xl overflow-hidden"
          >
            <div className="relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              {/* Mobile Map */}
              <MapContainer
                center={[20, -5]}
                zoom={0.5}
                scrollWheelZoom={false}
                className=" md:hidden  w-full min-h-[400px]"
                style={{ background: "#1A1A2E" }}
              >
                <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />

                {/* ✅ Connection Lines from Mumbai */}
                {mumbai &&
                  locations
                    .filter((loc) => connectedCities.includes(loc.city))
                    .map((loc, i) => (
                      <Polyline
                        key={`line-${i}`}
                        positions={[
                          [mumbai.lat, mumbai.lng],
                          [loc.lat, loc.lng],
                        ]}
                        pathOptions={{
                          color: loc.color,
                          weight: 1,
                          opacity: 0.6,
                          dashArray: "6",
                        }}
                      />
                    ))}

                {locations.map((loc, i) => (
                  <CircleMarker
                    key={i}
                    className="animate-pulse"
                    center={[loc.lat, loc.lng]}
                    radius={6}
                    pathOptions={{
                      color: loc.color,
                      fillColor: loc.color,
                      fillOpacity: 0.6,
                    }}
                  >
                    <Tooltip direction="right" offset={[20, 0]} opacity={1}>
                      <div className="bg-[#0a0f1e] text-white px-1.5 py-1.5 rounded-md border border-white/20">
                        <div className="text-sm">{loc.flag}</div>
                        <div className="font-bold text-xs">{loc.city}</div>
                        <div className="text-[0.54rem] text-white/60">
                          {loc.role}
                        </div>
                      </div>
                    </Tooltip>
                  </CircleMarker>
                ))}
              </MapContainer>

              {/* Tab and Desktop(1024p) Map */}
              <MapContainer
                center={[20, -5]}
                zoom={2}
                scrollWheelZoom={false}
                className="w-full hidden md:flex xl:hidden  min-h-[400px]"
                style={{ background: "#1A1A2E" }}
              >
                <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />

                {/* ✅ Connection Lines from Mumbai */}
                {mumbai &&
                  locations
                    .filter((loc) => connectedCities.includes(loc.city))
                    .map((loc, i) => (
                      <Polyline
                        key={`line-${i}`}
                        positions={[
                          [mumbai.lat, mumbai.lng],
                          [loc.lat, loc.lng],
                        ]}
                        pathOptions={{
                          color: loc.color,
                          weight: 1,
                          opacity: 0.6,
                          dashArray: "6",
                        }}
                      />
                    ))}

                {locations.map((loc, i) => (
                  <CircleMarker
                    key={i}
                    className="animate-pulse"
                    center={[loc.lat, loc.lng]}
                    radius={6}
                    pathOptions={{
                      color: loc.color,
                      fillColor: loc.color,
                      fillOpacity: 0.6,
                    }}
                  >
                    <Tooltip direction="right" offset={[10, 0]} opacity={1}>
                      <div className="bg-[#0a0f1e] text-white px-1.5 py-1.5 rounded-md border border-white/20">
                        <div className="text-lg">{loc.flag}</div>
                        <div className="font-bold text-sm">{loc.city}</div>
                        <div className="text-[0.64rem] text-white/60">
                          {loc.role}
                        </div>
                      </div>
                    </Tooltip>
                  </CircleMarker>
                ))}
              </MapContainer>

              {/* Desktop(1440p) Map */}
              <MapContainer
                center={[18, -5]}
                zoom={3}
                scrollWheelZoom={false}
                className="w-full hidden xl:flex min-h-[400px]"
                style={{ background: "#1A1A2E" }}
              >
                <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />

                {/* ✅ Connection Lines from Mumbai */}
                {mumbai &&
                  locations
                    .filter((loc) => connectedCities.includes(loc.city))
                    .map((loc, i) => (
                      <Polyline
                        key={`line-${i}`}
                        positions={[
                          [mumbai.lat, mumbai.lng],
                          [loc.lat, loc.lng],
                        ]}
                        pathOptions={{
                          color: loc.color,
                          weight: 1,
                          opacity: 0.6,
                          dashArray: "6",
                        }}
                      />
                    ))}

                {locations.map((loc, i) => (
                  <CircleMarker
                    key={i}
                    className="animate-pulse"
                    center={[loc.lat, loc.lng]}
                    radius={6}
                    pathOptions={{
                      color: loc.color,
                      fillColor: loc.color,
                      fillOpacity: 0.6,
                    }}
                  >
                    <Tooltip direction="top" offset={[0, -10]} opacity={1}>
                      <div className="bg-[#0a0f1e] text-white px-3 py-2 rounded-md border border-white/20">
                        <div className="text-lg">{loc.flag}</div>
                        <div className="font-bold text-sm">{loc.city}</div>
                        <div className="text-xs text-white/60">{loc.role}</div>
                      </div>
                    </Tooltip>
                  </CircleMarker>
                ))}
              </MapContainer>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mt-8">
            {locations.map((loc, i) => (
              <div
                key={i}
                className="bg-white/5 border font-jakarta border-white/10 hover:border-prism-orange/50 rounded-xl p-5 text-center hover:bg-white/10 hover:-translate-y-1 transition-all cursor-pointer"
              >
                <div className="text-2xl mb-2">{loc.flag}</div>
                <div className="font-bold font-jakarta text-sm mb-1">
                  {loc.city}
                </div>
                <div className="text-xs font-jakarta text-white/50 mb-2">
                  {loc.role}
                </div>
                <div
                  className={`inline-block font-jakarta text-[0.52rem] md:text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full ${loc.badgeStyle}`}
                >
                  {loc.badge}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
