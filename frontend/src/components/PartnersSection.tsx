import { motion } from "framer-motion";
import { ArrowRight, Building2, Cpu, PlugZap } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "./Common/SectionHeading";

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const partnerGroups = [
  {
    id: "ocpi",
    label: "OCPI Roaming",
    icon: PlugZap,
    partners: [
      { name: "ChargeZone", logo: asset("partners/chargezone_logo.png") },
      { name: "Ionage", logo: asset("partners/ionage_logo.webp") },
      { name: "ElectreeFi", logo: asset("partners/electreefi_logo.webp") },
      { name: "ChargeMOD", logo: asset("partners/chargemod.jpeg") },
      { name: "Pulse Energy", logo: asset("partners/pulse_energy_logo.png") },
      { name: "KIA", logo: asset("partners/kia.png") },
      { name: "MG", logo: asset("partners/mg_logo.webp") },
      { name: "EVnnovator", logo: asset("partners/evnnovator_logo.avif") },
      { name: "Nikol EV", logo: asset("partners/nikol_logo.webp") },
    ],
  },
  {
    id: "hardware",
    label: "Hardware & Tech",
    icon: Cpu,
    partners: [
      { name: "Siemens", logo: asset("partners/siemens.png") },
      { name: "Exicom", logo: asset("partners/exicom_logo.svg") },
      { name: "Lubi", logo: asset("partners/lubi_logo.avif") },
      { name: "Quench", logo: asset("partners/quench.png") },
      { name: "S.Charge", logo: asset("partners/scharge.png") },
    ],
  },
  {
    id: "hospitality",
    label: "Hospitality",
    icon: Building2,
    partners: [
      { name: "Lemon Tree Hotels", logo: asset("partners/lemon_tree_logo.webp") },
      { name: "Key Select by Lemon Tree", logo: asset("partners/keyselect_logo.png") },
      { name: "Radisson Blu Kharadi", logo: asset("partners/radisson_blu.jpeg") },
      { name: "Aurika", logo: asset("partners/aurika_logo.png") },
      { name: "Grand Continent", logo: asset("partners/grand_continent_logo.png") },
    ],
  },
];

const PartnersSection = () => {
  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#F2F6FC] via-[#F7F9FD] to-[#F3F1FA] py-16 sm:py-20"
    >
      {/* Top & Bottom Hairlines */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-300/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-300/80 to-transparent"
      />

      {/* Animated EV Dock Brand Glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.1, 0.16, 0.1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-24 top-0 h-[340px] w-[340px] rounded-full bg-[#1E5FA8] blur-[115px]"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.09, 0.15, 0.09] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -right-24 bottom-0 h-[340px] w-[340px] rounded-full bg-[#7A3FAF] blur-[115px]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <SectionHeading
            centered
            eyebrow="Our Partners"
            title="Powering India's"
            highlight="EV Ecosystem"
            description="All our OCPI roaming networks, charger hardware leaders, and destination hosts working together."
          />
        </motion.div>

        {/* All Partner Groups Shown Together */}
        <div className="mt-12 space-y-8">
          {partnerGroups.map((group, groupIdx) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: groupIdx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Compact Group Title Bar */}
                <div className="mb-3.5 flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#1E5FA8] to-[#7A3FAF] text-white shadow-sm">
                    <Icon size={14} />
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#07111F]">
                    {group.label}
                  </h3>
                  <span className="rounded-full bg-[#1E5FA8]/10 px-2 py-0.5 text-[10px] font-bold text-[#1E5FA8]">
                    {group.partners.length}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-slate-300/80 to-transparent" />
                </div>

                {/* Full-Color Logo Grid */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                  {group.partners.map((partner, idx) => (
                    <motion.div
                      key={partner.name}
                      initial={{ opacity: 0, scale: 0.94 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        delay: idx * 0.03,
                        duration: 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ y: -3, scale: 1.02 }}
                      className="group relative flex h-[76px] items-center justify-center overflow-hidden rounded-xl border border-slate-200/90 bg-white px-4 shadow-[0_4px_16px_rgba(15,23,42,0.045)] transition-all duration-300 hover:border-[#1E5FA8]/40 hover:shadow-[0_12px_26px_rgba(30,95,168,0.12)] sm:h-20"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#1E5FA8] via-[#4B4FAE] to-[#7A3FAF] transition-transform duration-300 group-hover:scale-x-100"
                      />
                      <img
                        src={partner.logo}
                        alt={`${partner.name} logo`}
                        loading="lazy"
                        className="max-h-9 max-w-[118px] object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-10"
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 border-t border-slate-300/60 pt-7 sm:flex-row sm:gap-5">
          <span className="text-xs font-medium text-slate-600 sm:text-sm">
            Want to connect your network or host an EV Dock station?
          </span>

          <Link
            to="/contact-us"
            className="group inline-flex items-center gap-2 rounded-full bg-[#07111F] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-gradient-to-r hover:from-[#1E5FA8] hover:to-[#7A3FAF]"
          >
            Partner With Us
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;