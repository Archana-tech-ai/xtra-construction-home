"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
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
      className="relative w-full py-20 lg:py-28 bg-[#243344] overflow-hidden"
    >
      <div className="site-container grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
        {/* Left Navy Info Column */}
        <motion.div
          initial={{ x: -28, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 relative text-white"
        >
          <span
            aria-hidden="true"
            className="section-watermark block absolute -top-10 sm:-top-14 -left-2 text-[68px] sm:text-[104px] lg:text-[124px]"
          >
            QUOTE
          </span>
          <div className="relative z-10">
            <p className="text-[#f4c03b] text-[18px] sm:text-[22px] uppercase tracking-[0.04em] mb-2">
              INTERESTED IN CONSTRUCTION?
            </p>
            <h2 className="text-white text-[30px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.12] mb-6">
              Request a free and fair quote
            </h2>
            <p className="text-[#c1c1c1] text-[16px] sm:text-[19px] leading-[1.8]">
              Slogan creation for your construction company is crucial for the
              overall branding. And branding in today&apos;s world can&apos;t be
              ignored, We hope that the above Construction Slogans. Don&apos;t
              forget to share it on social media.
            </p>
          </div>
        </motion.div>

        {/* Right Overlapping Gold Form Card */}
        <motion.div
          initial={{ x: 28, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 bg-[#f4c03b] p-7 sm:p-10 lg:p-12 shadow-[0_24px_60px_rgba(0,0,0,0.3)]"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="quote-name"
                  className="block text-xs font-bold uppercase tracking-wider text-[#243344] mb-1.5"
                >
                  Your Name (required)
                </label>
                <input
                  id="quote-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                  className={`w-full bg-white text-[#282828] placeholder:text-[#999] px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#243344] ${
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
                  className="block text-xs font-bold uppercase tracking-wider text-[#243344] mb-1.5"
                >
                  Your Email (required)
                </label>
                <input
                  id="quote-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="john@example.com"
                  className={`w-full bg-white text-[#282828] placeholder:text-[#999] px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#243344] ${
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="quote-subject"
                  className="block text-xs font-bold uppercase tracking-wider text-[#243344] mb-1.5"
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
                  placeholder="Commercial Renovation"
                  className="w-full bg-white text-[#282828] placeholder:text-[#999] px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#243344]"
                />
              </div>

              <div>
                <label
                  htmlFor="quote-department"
                  className="block text-xs font-bold uppercase tracking-wider text-[#243344] mb-1.5"
                >
                  Department
                </label>
                <select
                  id="quote-department"
                  value={form.department}
                  onChange={(e) =>
                    setForm({ ...form, department: e.target.value })
                  }
                  className="w-full bg-white text-[#282828] px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#243344]"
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
                className="block text-xs font-bold uppercase tracking-wider text-[#243344] mb-1.5"
              >
                Your Message
              </label>
              <textarea
                id="quote-message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your project scope, location, and timeline..."
                className="w-full bg-white text-[#282828] placeholder:text-[#999] px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#243344] resize-y"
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

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 bg-[#243344] text-white hover:bg-white hover:text-[#243344] font-semibold text-[16px] px-10 py-3.5 transition-colors duration-300 cursor-pointer disabled:opacity-70"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{submitting ? "Sending..." : "Send"}</span>
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
