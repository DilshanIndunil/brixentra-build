"use client";

import { useState, type FormEvent } from "react";

const PROJECT_TYPES = [
  "General Construction",
  "Residential Construction",
  "Commercial Construction",
  "Renovation & Remodeling",
  "Project Management",
  "Design & Planning",
  "Other",
];

const BUDGET_OPTIONS = [
  "Under $25,000",
  "$25,000–$50,000",
  "$50,000–$100,000",
  "$100,000–$250,000",
  "$250,000+",
];

export function ContactFormClient() {
  const [status, setStatus] = useState<"idle" | "pending" | "success">("idle");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    budget: "",
    location: "",
    details: "",
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "pending") return;
    setStatus("pending");
    window.setTimeout(() => {
      setStatus("success");
    }, 550);
  };

  const resetForm = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      company: "",
      projectType: "",
      budget: "",
      location: "",
      details: "",
    });
    setStatus("idle");
  };

  const labelClass =
    "block text-[11px] font-medium tracking-[0.06em] uppercase text-[#62666d] mb-2";
  const inputClass =
    "w-full rounded-[12px] bg-white border border-[#e3e5e8] px-4 py-3.5 text-[15px] text-[#0e0f11] placeholder:text-[#9aa0a8] focus:outline-none focus:border-[#6f8dae] transition-colors";

  return (
    <div className="rounded-[24px] bg-[#f3f4f6] p-7 md:p-10">
      <div className="mb-8">
        <h3 className="brix-display text-[32px] md:text-[36px] leading-[1.08] tracking-[-0.04em] text-[#0e0f11] mb-2">
          Start a Conversation
        </h3>
        <p className="text-[15px] leading-[1.55] text-[#62666d]">
          Fill out the form below and our team will be in touch.
        </p>
      </div>

      {status === "success" ? (
        <div
          role="status"
          className="rounded-[20px] bg-white border border-[#e3e5e8] p-8 text-left"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#dce4ee] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.06em] uppercase text-[#0e0f11] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#6f8dae]" />
            INQUIRY RECEIVED
          </div>
          <h4 className="brix-display brix-h4 text-[#0e0f11] mb-3">
            Thank You, {formData.fullName || "Partner"}.
          </h4>
          <p className="text-[15px] leading-[1.6] text-[#62666d] mb-6">
            Your project inquiry has been received by the Brixentra Group team.
            A project advisor will review your details and reach out within one
            business day.
          </p>
          <button
            type="button"
            onClick={resetForm}
            className="brix-btn brix-btn-dark"
          >
            <span>SEND ANOTHER INQUIRY</span>
            <span className="brix-btn-dot" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="block">
              <span className={labelClass}>FULL NAME</span>
              <input
                type="text"
                required
                placeholder="Jane Cooper"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, fullName: e.target.value }))
                }
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>EMAIL ADDRESS</span>
              <input
                type="email"
                required
                placeholder="jane@company.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, email: e.target.value }))
                }
                className={inputClass}
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="block">
              <span className={labelClass}>PHONE NUMBER</span>
              <input
                type="tel"
                placeholder="+1 (512) 555-0100"
                value={formData.phone}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, phone: e.target.value }))
                }
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className={labelClass}>COMPANY NAME (OPTIONAL)</span>
              <input
                type="text"
                placeholder="Company name"
                value={formData.company}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, company: e.target.value }))
                }
                className={inputClass}
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="block">
              <span className={labelClass}>PROJECT TYPE</span>
              <select
                required
                value={formData.projectType}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, projectType: e.target.value }))
                }
                className={`${inputClass} appearance-none cursor-pointer`}
              >
                <option value="">Select an option</option>
                {PROJECT_TYPES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className={labelClass}>ESTIMATED PROJECT BUDGET</span>
              <select
                required
                value={formData.budget}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, budget: e.target.value }))
                }
                className={`${inputClass} appearance-none cursor-pointer`}
              >
                <option value="">Select an option</option>
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block">
            <span className={labelClass}>PROJECT LOCATION</span>
            <input
              type="text"
              placeholder="City, State"
              value={formData.location}
              onChange={(e) =>
                setFormData((p) => ({ ...p, location: e.target.value }))
              }
              className={inputClass}
            />
          </label>

          <label className="block">
            <span className={labelClass}>TELL US ABOUT YOUR PROJECT</span>
            <textarea
              rows={4}
              required
              placeholder="Share your goals, timeline, and any details that will help us understand your project."
              value={formData.details}
              onChange={(e) =>
                setFormData((p) => ({ ...p, details: e.target.value }))
              }
              className={`${inputClass} resize-y min-h-[120px]`}
            />
          </label>

          <div className="pt-2">
            <button
              type="submit"
              disabled={status === "pending"}
              className={`brix-btn brix-btn-dark w-full justify-between px-6 py-[18px] ${
                status === "pending" ? "opacity-60 pointer-events-none" : ""
              }`}
            >
              <span>
                {status === "pending" ? "SENDING INQUIRY..." : "SEND PROJECT INQUIRY"}
              </span>
              <span className="brix-btn-dot" aria-hidden="true" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
