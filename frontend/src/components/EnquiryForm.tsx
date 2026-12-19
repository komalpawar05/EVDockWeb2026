import React, { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Loader2,
  Copy,
  Check,
  RotateCcw,
  Phone,
} from "lucide-react";

const API_URL = "http://prod.tritanev.com:3004/api/location_account/connect";

interface SubmittedSummary {
  refId: string;
  name: string;
  email: string;
  phone: string;
  category: string;
  company?: string;
}

const EnquiryForm: React.FC = () => {
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [submittedData, setSubmittedData] = useState<SubmittedSummary | null>(
    null
  );
  const [copiedRef, setCopiedRef] = useState(false);

  const handleCopyRef = (refId: string) => {
    navigator.clipboard.writeText(refId);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setSubmitting(true);
    setErrorMessage("");

    const formData = new FormData(form);
    const fullName = String(formData.get("fullName") || "").trim();
    const company = String(formData.get("company") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phoneRaw = String(formData.get("phone") || "");
    const requirement = String(formData.get("requirement") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const phoneDigits = phoneRaw.replace(/\D/g, "");
    if (!phoneDigits) {
      setSubmitting(false);
      setErrorMessage("Please enter a valid phone number.");
      return;
    }

    const payload = {
      name: fullName,
      mail_id: email,
      phone: Number(phoneDigits),
      category: requirement || "Other",
      description: message || "Enquiry submitted",
      company,
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result?.success) {
        const refId = `EVD-${Math.floor(1000 + Math.random() * 9000)}`;
        setSubmittedData({
          refId,
          name: fullName,
          email,
          phone: phoneDigits,
          category: requirement || "General Enquiry",
          company: company || undefined,
        });
        form.reset();
      } else {
        setErrorMessage(
          result?.message ||
            `Request failed (${response.status}). Please try again.`
        );
      }
    } catch (err) {
      console.error("Enquiry form submit error:", err);
      setErrorMessage(
        err instanceof Error
          ? `Submission error: ${err.message}`
          : "Unable to submit right now. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedData) {
    return (
      <div className="relative overflow-hidden rounded-[28px] border border-emerald-200/80 bg-white shadow-[0_25px_80px_rgba(15,23,42,0.08)]">
        <div className="h-1.5 w-full bg-gradient-to-r from-emerald-400 via-cyan-500 to-blue-600" />

        <div className="p-6 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="flex items-center gap-4">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-50">
                <span className="absolute inset-0 animate-ping rounded-2xl bg-emerald-400/20" />
                <CheckCircle2 className="relative h-7 w-7 text-emerald-600" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-emerald-600">
                  Enquiry Confirmed
                </p>
                <h3 className="mt-1 text-2xl font-black tracking-[-0.03em] text-slate-950 md:text-3xl">
                  Thank you, {submittedData.name}!
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCopyRef(submittedData.refId)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
            >
              <span className="text-slate-400">Ref:</span>
              <span>{submittedData.refId}</span>
              {copiedRef ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-slate-400" />
              )}
            </button>
          </div>

          <div className="mt-6 grid gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-5 sm:grid-cols-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Requirement
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {submittedData.category}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Email Address
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {submittedData.email}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Phone Number
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                +91 {submittedData.phone}
              </p>
            </div>
            {submittedData.company && (
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Company
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900">
                  {submittedData.company}
                </p>
              </div>
            )}
          </div>

          <div className="mt-7">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">
              What happens next
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                <p className="text-[10px] font-black text-emerald-700">
                  01 · DONE
                </p>
                <p className="mt-1.5 text-xs font-bold text-slate-900">
                  Details Received
                </p>
                <p className="mt-1 text-[11px] leading-4 text-slate-500">
                  Logged in our EV Dock CRM.
                </p>
              </div>
              <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4">
                <p className="text-[10px] font-black text-blue-700">
                  02 · IN PROGRESS
                </p>
                <p className="mt-1.5 text-xs font-bold text-slate-900">
                  Team Review
                </p>
                <p className="mt-1 text-[11px] leading-4 text-slate-500">
                  Specialist checks your requirement.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-[10px] font-black text-slate-500">
                  03 · NEXT
                </p>
                <p className="mt-1.5 text-xs font-bold text-slate-900">
                  Direct Connect
                </p>
                <p className="mt-1 text-[11px] leading-4 text-slate-500">
                  We'll call or email within 24 hrs.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
            <a
              href="tel:+919903910391"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3.5 text-xs font-black text-white transition hover:bg-blue-600 sm:flex-none"
            >
              <Phone className="h-3.5 w-3.5" />
              Call for Urgent Help
            </a>

            <button
              type="button"
              onClick={() => {
                setSubmittedData(null);
                setErrorMessage("");
              }}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50 sm:flex-none"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Send Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_25px_80px_rgba(15,23,42,0.08)]"
    >
      <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-blue-600 to-violet-600" />

      <div className="border-b border-slate-100 px-6 py-6 md:px-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              <span className="text-[10px] font-black uppercase tracking-[0.22em] text-blue-600">
                Contact EV Dock
              </span>
            </div>
            <h3 className="mt-3 text-2xl font-black tracking-[-0.035em] text-slate-950 md:text-3xl">
              Let's talk.
            </h3>
            <p className="mt-1.5 text-xs leading-5 text-slate-400">
              Tell us about your project or partnership goal and we'll take it
              from there.
            </p>
          </div>
          <div className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 shadow-lg sm:flex">
            <Zap className="h-5 w-5 text-cyan-300" />
          </div>
        </div>
      </div>

      <div className="px-6 py-7 md:px-8 md:py-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="flex items-center gap-2 text-xs font-bold text-slate-700"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-50 text-[9px] font-black text-blue-600">
                01
              </span>
              Full Name <span className="text-blue-600">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              placeholder="Enter your name"
              className="mt-2.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 hover:bg-white focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />
          </div>

          <div>
            <label
              htmlFor="company"
              className="flex items-center gap-2 text-xs font-bold text-slate-700"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-violet-50 text-[9px] font-black text-violet-600">
                02
              </span>
              Company
            </label>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Company name"
              className="mt-2.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 hover:bg-white focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="flex items-center gap-2 text-xs font-bold text-slate-700"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-cyan-50 text-[9px] font-black text-cyan-600">
                03
              </span>
              Email Address <span className="text-blue-600">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@company.com"
              className="mt-2.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 hover:bg-white focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="flex items-center gap-2 text-xs font-bold text-slate-700"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-50 text-[9px] font-black text-emerald-600">
                04
              </span>
              Phone Number <span className="text-blue-600">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              placeholder="+91 00000 00000"
              className="mt-2.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 hover:bg-white focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="requirement"
              className="flex items-center gap-2 text-xs font-bold text-slate-700"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-orange-50 text-[9px] font-black text-orange-600">
                05
              </span>
              What do you need? <span className="text-blue-600">*</span>
            </label>
            <div className="relative mt-2.5">
              <select
                id="requirement"
                name="requirement"
                required
                defaultValue=""
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 pr-10 text-sm font-medium text-slate-600 outline-none transition hover:border-slate-300 hover:bg-white focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              >
                <option value="" disabled>
                  Select your requirement
                </option>
                <option value="EV Charging Franchise">
                  EV Charging Franchise
                </option>
                <option value="Property Partnership">
                  Property Partnership
                </option>
                <option value="Hotel / Hospitality">Hotel / Hospitality</option>
                <option value="Business / Retail">Business / Retail</option>
                <option value="Public Charging">Public Charging</option>
                <option value="Home Charging">Home Charging</option>
                <option value="Fleet Charging">Fleet Charging</option>
                <option value="Investment Opportunity">
                  Investment Opportunity
                </option>
                <option value="Other">Other</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="message"
              className="flex items-center gap-2 text-xs font-bold text-slate-700"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-pink-50 text-[9px] font-black text-pink-600">
                06
              </span>
              Tell us about your project{" "}
              <span className="text-blue-600">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              placeholder="Tell us about your location, charging requirements, fleet size, installation plans..."
              className="mt-2.5 w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 hover:bg-white focus:border-pink-500 focus:bg-white focus:ring-4 focus:ring-pink-500/10"
            />
          </div>
        </div>

        {errorMessage && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
            {errorMessage}
          </div>
        )}

        <div className="mt-7 border-t border-slate-100 pt-6">
          <button
            type="submit"
            disabled={submitting}
            className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-slate-950 px-6 py-4 text-sm font-black text-white shadow-lg shadow-slate-950/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-600/20 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            {submitting ? (
              <>
                <Loader2 className="relative h-4 w-4 animate-spin" />
                <span className="relative">Sending Enquiry...</span>
              </>
            ) : (
              <>
                <span className="relative">Send Enquiry</span>
                <span className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-white/10">
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </>
            )}
          </button>

          <div className="mt-4 flex items-center justify-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            <p className="text-[10px] text-slate-400">
              Your information is secure and will only be used to respond to
              your enquiry.
            </p>
          </div>
        </div>
      </div>
    </form>
  );
};

export default EnquiryForm;