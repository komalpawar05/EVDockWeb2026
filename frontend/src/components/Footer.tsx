import React from "react";
import { MapPin, Mail, Phone, ArrowRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import Logo from "../assets/logo_evdock.png";

const Footer = () => {
  const exploreLinks = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "Contact", path: "/contact-us" },
  ];

  const platformLinks = [
    { label: "CMS Dashboard", path: "/cms" },
    { label: "Mobile Application", path: "/mobile-app" },
    { label: "White Label Solutions", path: "/white-label" },
    { label: "Become a Partner", path: "/partner" },
  ];

  const legalLinks = [
    { label: "Privacy Policy", path: "/privacy-policy" },
    { label: "Terms & Conditions", path: "/terms-conditions" },
    { label: "Data Policy", path: "/data-policy" },
    { label: "Refund & Cancellation", path: "/refund-cancellation" },
    { label: "General Terms", path: "/general-terms" },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#071321] text-white">
      {/* ================= BACKGROUND ================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-72 w-72 rounded-full bg-[#1E5FA8]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-72 w-72 rounded-full bg-[#E04578]/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-12 lg:px-10">
        {/* ================= MAIN FOOTER ================= */}
        <div className="grid gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_.8fr_.9fr_1fr]">
          {/* ================= BRAND ================= */}
          <div className="lg:pr-10">
            <Link to="/" aria-label="EV Dock Home" className="inline-block">
              <img
                src={Logo}
                alt="EV Dock"
                className="h-20 w-auto object-contain"
              />
            </Link>

            <p className="mt-3 max-w-xs text-sm leading-6 text-slate-400">
              Smart EV charging solutions for connected, scalable and
              future-ready mobility.
            </p>

            {/* Social */}
            <div className="mt-5 flex gap-2">
              <a
                href="https://www.facebook.com/people/EV-Dock/61591772826693/#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EV Dock on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.035] text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-[#6FA8FF]/40 hover:bg-[#1E5FA8] hover:text-white"
              >
                <FaFacebookF size={13} />
              </a>

              <a
                href="https://www.instagram.com/ev.dock"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EV Dock on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.035] text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-[#E04578]/40 hover:bg-[#E04578] hover:text-white"
              >
                <FaInstagram size={14} />
              </a>

              <a
                href="https://in.linkedin.com/company/-evdock"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EV Dock on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.035] text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-[#6FA8FF]/40 hover:bg-[#1E5FA8] hover:text-white"
              >
                <FaLinkedinIn size={14} />
              </a>

              <a
                href="https://www.youtube.com/@tritanevdock"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EV Dock on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.035] text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/40 hover:bg-red-600 hover:text-white"
              >
                <FaYoutube size={14} />
              </a>
            </div>
          </div>

          {/* ================= EXPLORE ================= */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white">
              Explore
            </h3>

            <ul className="space-y-3 text-sm text-slate-400">
              {exploreLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group flex items-center gap-2 transition-colors duration-200 hover:text-white"
                  >
                    <span>{link.label}</span>
                    <ArrowRight
                      size={12}
                      aria-hidden="true"
                      className="opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ================= PLATFORM ================= */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white">
              Platform
            </h3>

            <ul className="space-y-3 text-sm text-slate-400">
              {platformLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group flex items-center gap-2 transition-colors duration-200 hover:text-white"
                  >
                    <span>{link.label}</span>
                    <ArrowRight
                      size={12}
                      aria-hidden="true"
                      className="opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ================= CONTACT ================= */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white">
              Contact Us
            </h3>

            <div className="space-y-4 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <MapPin
                  size={16}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[#6FA8FF]"
                />
                <span>
                  Thane, Maharashtra,
                  <br />
                  India
                </span>
              </div>

              <a
                href="tel:+919903910391"
                className="flex items-center gap-3 transition-colors duration-200 hover:text-white"
              >
                <Phone
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-[#B57EDC]"
                />
                <span>+91 9903910391</span>
              </a>

              <a
                href="mailto:evdockin@gmail.com"
                className="flex items-center gap-3 transition-colors duration-200 hover:text-white"
              >
                <Mail
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-[#F28BB5]"
                />
                <span>evdockin@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* ================= LEGAL + COPYRIGHT ================= */}
        <div className="flex flex-col gap-5 pt-6">
          <nav
            aria-label="Legal"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-slate-500 md:justify-start"
          >
            {legalLinks.map((link, index) => (
              <React.Fragment key={link.path}>
                {index > 0 && (
                  <span aria-hidden="true" className="text-slate-700">
                    •
                  </span>
                )}
                <Link
                  to={link.path}
                  className="transition-colors duration-200 hover:text-white"
                >
                  {link.label}
                </Link>
              </React.Fragment>
            ))}
          </nav>

          <div className="flex flex-col gap-2 border-t border-white/10 pt-5 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 EV Dock. All Rights Reserved.</p>
            <p className="text-slate-600">
              Smart charging. Connected mobility.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;