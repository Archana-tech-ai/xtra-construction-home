"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { QUOTE_DEPARTMENTS } from "@/data/siteData";

interface FormState {
  name: string;
  email: string;
  subject: string;
  department: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  department: QUOTE_DEPARTMENTS[0],
  message: "",
};

export default function QuoteSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        if (data.errors) setFieldErrors(data.errors);
        setStatus({
          type: "error",
          message:
            data.message || "Unable to submit your request. Please try again.",
        });
      } else {
        setStatus({ type: "success", message: data.message });
        setForm(INITIAL_FORM);
      }
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="quote"
      className="relative w-full py-16 lg:py-[110px] bg-white overflow-hidden"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left Navy Block (~calc(100%+100px), tall generous vertical padding matching reference) */}
          <div className="lg:col-span-6 relative bg-[#243344] text-white px-7 py-16 sm:px-12 sm:py-20 lg:pl-[56px] lg:pr-[150px] lg:py-[160px] lg:-mr-[100px] z-10">
            <span
              aria-hidden="true"
              className="section-watermark block absolute top-10 lg:top-[76px] left-4 lg:left-2 text-[68px] sm:text-[104px] lg:text-[138px]"
            >
              QUOTE
            </span>
            <div className="relative z-10">
              <p className="text-[#f4c03b] text-[18px] sm:text-[22px] lg:text-[24px] uppercase tracking-[0.04em] mb-3">
                INTERESTED IN CONSTRUCTION?
              </p>
              <h2 className="text-white text-[28px] sm:text-[38px] lg:text-[50px] font-bold leading-[1.15] mb-7">
                Request a free and fair quote
              </h2>
              <p className="text-[#c1c1c1] text-[16px] sm:text-[20px] leading-[1.8]">
                Slogan creation for your construction company is crucial for the
                overall branding. And branding in today&apos;s world can&apos;t
                be ignored. Share your scope and timeline for a transparent
                estimate.
              </p>
            </div>
          </div>

          {/* Right Overlapping Gold Form Card (padding: 75px 75px 50px, sentence-case 14px labels) */}
          <div className="lg:col-span-6 relative z-20 bg-[#f4c03b] px-7 py-10 sm:px-[72px] sm:pt-[75px] sm:pb-[50px] shadow-[0_24px_60px_rgba(36,51,68,0.22)] lg:my-[80px]">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-[14px] font-medium text-[#243344]/75 mb-2"
                  >
                    Your Name (required)
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`w-full bg-white text-[#282828] px-4 py-3.5 text-[15px] border border-transparent focus:outline-none focus:border-[#243344] ${
                      fieldErrors.name ? "ring-2 ring-red-600" : ""
                    }`}
                  />
                  {fieldErrors.name && (
                    <p className="text-red-800 text-xs font-semibold mt-1">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-email"
                    className="block text-[14px] font-medium text-[#243344]/75 mb-2"
                  >
                    Your Email (required)
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className={`w-full bg-white text-[#282828] px-4 py-3.5 text-[15px] border border-transparent focus:outline-none focus:border-[#243344] ${
                      fieldErrors.email ? "ring-2 ring-red-600" : ""
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="text-red-800 text-xs font-semibold mt-1">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="quote-subject"
                    className="block text-[14px] font-medium text-[#243344]/75 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="quote-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    className="w-full bg-white text-[#282828] px-4 py-3.5 text-[15px] border border-transparent focus:outline-none focus:border-[#243344]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-department"
                    className="block text-[14px] font-medium text-[#243344]/75 mb-2"
                  >
                    Department
                  </label>
                  <select
                    id="quote-department"
                    value={form.department}
                    onChange={(e) =>
                      setForm({ ...form, department: e.target.value })
                    }
                    className="w-full bg-white text-[#282828] px-4 py-3.5 text-[15px] border border-transparent focus:outline-none focus:border-[#243344]"
                  >
                    {QUOTE_DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-message"
                  className="block text-[14px] font-medium text-[#243344]/75 mb-2"
                >
                  Your Message
                </label>
                <textarea
                  id="quote-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full bg-white text-[#282828] px-4 py-3.5 text-[15px] border border-transparent focus:outline-none focus:border-[#243344] resize-y"
                />
              </div>

              {status && (
                <div
                  role="status"
                  className={`p-3.5 text-sm font-medium flex items-start gap-2.5 ${
                    status.type === "success"
                      ? "bg-[#243344] text-white"
                      : "bg-red-700 text-white"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle2 className="w-5 h-5 text-[#f4c03b] shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-tactile inline-flex items-center justify-center gap-2 bg-[#243344] text-white hover:bg-white hover:text-[#243344] font-semibold text-[16px] min-w-[122px] h-[54px] px-9 cursor-pointer disabled:opacity-70"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{submitting ? "Sending..." : "Send"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
