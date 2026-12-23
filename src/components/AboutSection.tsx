"use client";

import React from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { ABOUT_CHECKLIST } from "@/data/siteData";

export default function AboutSection() {
  return (
    <section id="about" className="relative w-full py-24 lg:py-32 bg-white">
      <div className="site-container grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
        {/* Left tilted photo with gold offset accent block */}
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-6 relative"
        >
          <div className="relative max-w-[500px] mx-auto lg:mx-0">
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 sm:-bottom-7 sm:-left-7 w-[78%] h-[78%] bg-[#f4c03b]"
            />
            <div className="relative z-10 overflow-hidden shadow-[0_20px_50px_rgba(36,51,68,0.18)] transition-transform duration-500 hover:-rotate-1 hover:scale-[1.02]">
              <img
                src="/images/about-company.jpg"
                alt="Construction engineers inspecting building plans"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* Right content block */}
        <motion.div
          initial={{ x: 30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-6 relative"
        >
          {/* Oversized Watermark */}
          <span
            aria-hidden="true"
            className="section-watermark block absolute -top-12 sm:-top-16 -left-2 text-[72px] sm:text-[108px] lg:text-[124px]"
          >
            ABOUT
          </span>

          <div className="relative z-10">
            <p className="text-[#f4c03b] text-[18px] sm:text-[22px] tracking-[0.04em] uppercase mb-2">
              ABOUT OUR COMPANY
            </p>
            <h2 className="text-[#243344] text-[30px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.12] mb-6">
              Always dedicated and devoted
            </h2>
            <p className="text-[#8b8b8b] text-[16px] sm:text-[19px] leading-[1.8] mb-9">
              Slogan creation for your construction company is crucial for the
              overall branding. And branding in today&apos;s world can&apos;t be
              ignored, We hope that the above Construction Slogans. Don&apos;t
              forget to share it on social media and related building
              communities.
            </p>

            {/* 2x2 Checkmark List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {ABOUT_CHECKLIST.map((item) => (
                <div key={item} className="flex items-center gap-3.5 group">
                  <span className="w-8 h-8 bg-[#f4c03b] text-[#243344] flex items-center justify-center shrink-0 group-hover:bg-[#243344] group-hover:text-[#f4c03b] transition-colors">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                  <span className="text-[#243344] font-semibold text-[16px]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
