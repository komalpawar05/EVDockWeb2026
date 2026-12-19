import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  ChevronDown,
  CircleGauge,
  Home,
  Layers,
  Menu,
  Smartphone,
  Sparkles,
  Users,
  X,
  Zap,
} from "lucide-react";

import Logo from "../assets/logo_evdock.png";

type MenuItem = {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
  category?: string;
  badge?: string;
};

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  {name: "Our Network", href: "/evnetwork"},
];

const products: MenuItem[] = [
  {
    title: "AC Chargers",
    description: "Smart charging for homes, apartments & offices",
    href: "/home-charger",
    icon: Home,
    category: "Hardware",
  },
  {
    title: "DC Fast Chargers",
    description: "High-speed public & highway charging networks",
    href: "/public-charger",
    icon: BatteryCharging,
    category: "Hardware",
    badge: "Fastest",
  },
  {
    title: "White-Label SaaS",
    description: "Launch an EV charging network under your own brand",
    href: "/white-label",
    icon: Layers,
    category: "SaaS",
  },
];

const services: MenuItem[] = [
  {
    title: "CMS Dashboard",
    description: "Real-time station monitoring, billing & analytics",
    href: "/cms",
    icon: CircleGauge,
  },
  {
    title: "Mobile App",
    description: "Locate, reserve, charge & pay seamlessly",
    href: "/mobile-app",
    icon: Smartphone,
  },
];

const partners: MenuItem[] = [
  {
    title: "Become a Partner",
    description: "Connect your charging hardware & scale revenue",
    href: "/partner",
    icon: Users,
  },
];

const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileMenu, setMobileMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeAll = () => {
    setMobileOpen(false);
    setActiveMenu(null);
    setMobileMenu(null);
  };

  /* =========================================================
     DESKTOP DROPDOWN (WITH STAGGERED SPRING MOTION)
  ========================================================= */
  const DesktopDropdown = ({
    name,
    items,
    wide = false,
  }: {
    name: string;
    items: MenuItem[];
    wide?: boolean;
  }) => {
    const isOpen = activeMenu === name;

    return (
      <div
        className="relative"
        onMouseEnter={() => {
          setActiveMenu(name);
          setHoveredNav(name);
        }}
        onMouseLeave={() => {
          setActiveMenu(null);
          setHoveredNav(null);
        }}
      >
        <button
          type="button"
          onClick={() => setActiveMenu(isOpen ? null : name)}
          className={`relative z-10 flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
            scrolled
              ? isOpen
                ? "text-blue-600"
                : "text-slate-700 hover:text-slate-950"
              : isOpen
              ? "text-cyan-300"
              : "text-white/90 hover:text-white"
          }`}
        >
          <span>{name}</span>
          <ChevronDown
            size={14}
            className={`transition-transform duration-300 ${
              isOpen ? "rotate-180 text-blue-500" : ""
            }`}
          />

          {/* Sliding Hover Pill */}
          {hoveredNav === name && (
            <motion.span
              layoutId="nav-hover-pill"
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              className={`absolute inset-0 -z-10 rounded-full ${
                scrolled ? "bg-slate-100" : "bg-white/10"
              }`}
            />
          )}
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className={`absolute left-1/2 top-full -translate-x-1/2 pt-4 ${
                wide ? "w-[620px]" : "w-[360px]"
              }`}
            >
              <div className="relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white/95 p-3 shadow-[0_30px_80px_-15px_rgba(15,23,42,0.22)] backdrop-blur-2xl">
                {/* Ambient corner glow */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br from-blue-400/20 to-cyan-300/20 blur-2xl" />

                {/* Top Meta Bar */}
                <div className="relative mb-2 flex items-center justify-between rounded-2xl bg-slate-50/90 px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-sm">
                      <Zap size={12} className="fill-white" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-800">
                      {name}
                    </span>
                  </div>

                  <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                    EV Ecosystem
                  </span>
                </div>

                {/* Items Grid */}
                <div
                  className={`relative grid gap-1.5 ${
                    items.length > 2 ? "grid-cols-2" : "grid-cols-1"
                  }`}
                >
                  {items.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05, duration: 0.25 }}
                      >
                        <Link
                          to={item.href}
                          onClick={closeAll}
                          className="group relative flex h-full items-start gap-3.5 rounded-2xl p-3.5 transition-all duration-200 hover:bg-gradient-to-br hover:from-blue-50/90 hover:to-cyan-50/50"
                        >
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-blue-600 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-blue-500 group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:text-white group-hover:shadow-blue-500/25">
                            <Icon size={20} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              {item.category && (
                                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                                  {item.category}
                                </span>
                              )}
                              {item.badge && (
                                <span className="rounded-full bg-cyan-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-cyan-800">
                                  {item.badge}
                                </span>
                              )}
                            </div>

                            <div className="mt-0.5 flex items-center justify-between gap-2">
                              <p className="text-sm font-bold text-slate-900">
                                {item.title}
                              </p>
                              <ArrowUpRight
                                size={15}
                                className="shrink-0 text-slate-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600"
                              />
                            </div>

                            <p className="mt-1 text-xs leading-relaxed text-slate-500">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  /* =========================================================
     MOBILE ACCORDION
  ========================================================= */
  const MobileDropdown = ({
    name,
    items,
  }: {
    name: string;
    items: MenuItem[];
  }) => {
    const isOpen = mobileMenu === name;

    return (
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/50">
        <button
          type="button"
          onClick={() => setMobileMenu(isOpen ? null : name)}
          className="flex w-full items-center justify-between px-4 py-3.5 text-sm font-bold text-slate-800 transition hover:bg-slate-100/70"
        >
          <span>{name}</span>
          <ChevronDown
            size={17}
            className={`text-slate-500 transition-transform duration-300 ${
              isOpen ? "rotate-180 text-blue-600" : ""
            }`}
          />
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="space-y-1 px-2 pb-3 pt-1">
                {items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.title}
                      to={item.href}
                      onClick={closeAll}
                      className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-100 transition active:scale-[0.98]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                        <Icon size={18} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-slate-800">
                          {item.title}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {item.description}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  /* =========================================================
     RENDER NAVBAR
  ========================================================= */
  return (
    <>
      <header
        ref={navRef}
        className="fixed left-0 top-0 z-50 w-full transition-all duration-500"
      >
        <div
          className={`mx-auto transition-all duration-500 ${
            scrolled
              ? "max-w-6xl px-3 pt-3 sm:px-5"
              : "max-w-7xl px-4 pt-4 sm:px-6 lg:px-8"
          }`}
        >
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className={`relative flex items-center justify-between transition-all duration-500 ${
              scrolled
                ? "h-[64px] rounded-full border border-slate-200/80 bg-white/85 px-4 shadow-[0_18px_50px_-15px_rgba(15,23,42,0.18)] backdrop-blur-2xl sm:px-5"
                : "h-[74px] rounded-2xl border border-white/15 bg-slate-950/35 px-4 shadow-lg shadow-black/10 backdrop-blur-xl sm:px-6"
            }`}
          >
            {/* Subtle bottom electric accent line when scrolled */}
            {scrolled && (
              <span className="pointer-events-none absolute inset-x-10 bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
            )}

            {/* LOGO */}
            <Link
              to="/"
              onClick={closeAll}
              className="group flex shrink-0 items-center"
            >
              <motion.img
                whileHover={{ scale: 1.04 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                src={Logo}
                alt="EV Dock"
                className={`w-auto object-contain transition-all duration-300 ${
                  scrolled ? "h-11 sm:h-12" : "h-12 sm:h-14"
                }`}
              />
            </Link>

            {/* DESKTOP NAV */}
            <nav
              className="hidden items-center gap-1 lg:flex"
              onMouseLeave={() => setHoveredNav(null)}
            >
              {navLinks.map((link) => {
                const isActive = location.pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    onMouseEnter={() => setHoveredNav(link.name)}
                    className={`relative z-10 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                      scrolled
                        ? isActive
                          ? "text-blue-600"
                          : "text-slate-700 hover:text-slate-950"
                        : isActive
                        ? "text-cyan-300"
                        : "text-white/90 hover:text-white"
                    }`}
                  >
                    {link.name}

                    {hoveredNav === link.name && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className={`absolute inset-0 -z-10 rounded-full ${
                          scrolled ? "bg-slate-100" : "bg-white/10"
                        }`}
                      />
                    )}
                  </Link>
                );
              })}

              <DesktopDropdown name="Products" items={products} wide />
              <DesktopDropdown name="Services" items={services} wide />
              <DesktopDropdown name="Partners" items={partners} />
            </nav>

            {/* DESKTOP CTA WITH SHIMMER */}
            <div className="hidden items-center gap-3 lg:flex">
              <Link
                to="/contact-us"
                target="_blank"
                rel="noreferrer"
                className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#1E5FA8] via-[#3B62D1] to-[#7A3FAF] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/35"
              >
                {/* Shimmer sweep */}
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
                <Sparkles size={14} className="text-cyan-200" />
                <span>Contact Us</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* MOBILE TOGGLE */}
            <motion.button
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition lg:hidden ${
                scrolled
                  ? "bg-slate-100 text-slate-900 hover:bg-slate-200"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </motion.button>
          </motion.div>
        </div>
      </header>

      {/* =========================================================
          MOBILE BACKDROP & DRAWER
      ========================================================= */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeAll}
              className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="fixed left-3 right-3 top-[88px] z-50 max-h-[calc(100vh-110px)] overflow-y-auto rounded-3xl border border-slate-200/80 bg-white p-4 shadow-2xl lg:hidden"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={closeAll}
                    className="rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 transition hover:bg-blue-50 hover:text-blue-600"
                  >
                    {link.name}
                  </Link>
                ))}

                <MobileDropdown name="Products" items={products} />
                <MobileDropdown name="Services" items={services} />
                <MobileDropdown name="Partners" items={partners} />

                <Link
                  to="/contact-us"
                  onClick={closeAll}
                  className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#1E5FA8] via-[#3B62D1] to-[#7A3FAF] py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/25 active:scale-[0.98]"
                >
                  <span>Contact Us</span>
                  <ArrowRight size={17} />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;