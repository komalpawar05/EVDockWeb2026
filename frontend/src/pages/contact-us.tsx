import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
} from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BackToTop from "../components/Common/BackToTop";
import SectionHeading from "../components/Common/SectionHeading";
import EnquiryForm from "../components/EnquiryForm";

const ContactUs: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [hash]);

  const faqs = [
    {
      question: "What EV charging solutions does EV Dock provide?",
      answer:
        "EV Dock provides charging solutions for public locations, homes, businesses, fleets and other EV infrastructure requirements.",
    },
    {
      question: "Can EV Dock help me choose the right charger?",
      answer:
        "Yes. Our team can understand your location, usage requirements and charging needs and help you identify a suitable solution.",
    },
    {
      question: "Do you work with businesses and property owners?",
      answer:
        "Yes. EV Dock works with businesses, commercial properties, operators and partners looking to deploy or expand EV charging infrastructure.",
    },
    {
      question: "Can I become an EV Dock partner?",
      answer:
        "Yes. You can explore partnership opportunities with EV Dock through our Partner With Us page.",
    },
    {
      question: "How do I get started?",
      answer:
        "Fill in the enquiry form with your requirements and our team can get in touch with you regarding the next steps.",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F9FC] text-slate-950">
      <Navbar />

      <main>
        {/* =========================================================
            MINIMAL HERO
        ========================================================== */}
        <section className="relative overflow-hidden bg-[#07111F]">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-600/20 blur-[120px]" />
            <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-cyan-400/10 blur-[120px]" />
          </div>

          <div className="relative mx-auto max-w-4xl px-5 pb-16 pt-28 text-center md:px-10 md:pb-20 md:pt-36">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-300">
                Contact EV Dock
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl md:text-[56px]">
              Let&apos;s power{" "}
              <span className="bg-gradient-to-r from-[#5EA7F5] via-[#9B7BEA] to-[#E27BB7] bg-clip-text text-transparent">
                your next move.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-slate-400 md:text-base">
              Have an EV charging project in mind? Tell us what you&apos;re
              building and we&apos;ll help you get started.
            </p>

            <div className="mt-8">
              <a
                href="#contact-form"
                className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-300"
              >
                Start a conversation
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </section>

        {/* =========================================================
            CONTACT FORM
        ========================================================== */}
        <section
          id="contact-form"
          className="relative overflow-hidden bg-[#F1F5F9] px-5 py-20 md:px-10 md:py-28"
        >
          <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-200/50 blur-[130px]" />
          <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-200/40 blur-[130px]" />

          <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            {/* Left */}
            <div className="lg:pt-8">
              <SectionHeading
                eyebrow="Send an enquiry"
                title="Tell us what"
                highlight="you're building."
                description="Share a few details about your project. Our team can understand your requirements and help determine the right next step."
              />

              <div className="mt-10 space-y-3">
                <a
                  href="mailto:evdockin@gmail.com"
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50">
                    <Mail className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
                      Email
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-800">
                      evdockin@gmail.com
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+919903910391"
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-violet-200 hover:shadow-lg"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50">
                    <Phone className="h-4 w-4 text-violet-600" />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
                      Phone
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-800">
                      +91 9903910391
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pink-50">
                    <MapPin className="h-4 w-4 text-pink-600" />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
                      Location
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-800">
                      Thane, Maharashtra, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
                  Follow EV Dock
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href="https://www.instagram.com/ev.dock"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="group flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-all duration-300 hover:-translate-y-1 hover:border-pink-200 hover:bg-pink-50 hover:text-pink-600 hover:shadow-lg"
                  >
                    <FaInstagram className="h-4 w-4 transition-transform group-hover:scale-110" />
                  </a>
                  <a
                    href="https://www.facebook.com/people/EV-Dock/61591772826693/#"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="group flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 hover:shadow-lg"
                  >
                    <FaFacebookF className="h-4 w-4 transition-transform group-hover:scale-110" />
                  </a>
                  <a
                    href="https://in.linkedin.com/company/-evdock"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="group flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 hover:shadow-lg"
                  >
                    <FaLinkedinIn className="h-4 w-4 transition-transform group-hover:scale-110" />
                  </a>
                  <a
                    href="https://www.youtube.com/@tritanevdock"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="group flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:bg-red-50 hover:text-red-600 hover:shadow-lg"
                  >
                    <FaYoutube className="h-4 w-4 transition-transform group-hover:scale-110" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Shared Enquiry Form Component */}
            <EnquiryForm />
          </div>
        </section>

        {/* =========================================================
            FAQ
        ========================================================== */}
        <section className="bg-white px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="FAQ"
                title="Questions?"
                highlight="We've got answers."
                description="A few things people commonly ask about EV Dock and our charging solutions."
              />
              <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-600">
                <MessageCircle className="h-3.5 w-3.5 text-blue-600" />
                Still have a question?
              </div>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={faq.question}
                    className={`overflow-hidden rounded-[20px] border transition-all duration-300 ${
                      isOpen
                        ? "border-blue-200 bg-blue-50/40 shadow-sm"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left md:px-6"
                    >
                      <span className="flex items-center gap-4">
                        <span
                          className={`text-[10px] font-black ${
                            isOpen ? "text-blue-600" : "text-slate-300"
                          }`}
                        >
                          0{index + 1}
                        </span>
                        <span className="text-sm font-bold leading-6 text-slate-900 md:text-[15px]">
                          {faq.question}
                        </span>
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          isOpen
                            ? "bg-blue-600 text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        <ChevronDown
                          size={15}
                          className={`transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-6 pl-[58px] pr-12 text-sm leading-7 text-slate-500 md:px-6 md:pl-[68px]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
};

export default ContactUs;