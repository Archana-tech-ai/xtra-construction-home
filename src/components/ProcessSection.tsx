"use client";

import React from "react";
import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/siteData";

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative w-full py-20 lg:py-28 bg-white overflow-hidden"
    >
      <div className="site-container grid grid-cols-1 lg:grid-cols-12 items-stretch gap-12 lg:gap-10">
        {/* Left Column */}
        <motion.div
          initial={{ x: -28, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-6 relative flex flex-col justify-between"
        >
          <div className="relative mb-10">
            <span
              aria-hidden="true"
              className="section-watermark block absolute -top-10 sm:-top-14 -left-2 text-[68px] sm:text-[104px] lg:text-[118px]"
            >
              HOW?
            </span>
            <div className="relative z-10">
              <p className="text-[#f4c03b] text-[18px] sm:text-[22px] uppercase tracking-[0.04em] mb-2">
                PROCESS OF CONSTRUCTION
              </p>
              <h2 className="text-[#243344] text-[30px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.12] mb-5">
                How it works in construction?
              </h2>
              <p className="text-[#8b8b8b] text-[16px] sm:text-[19px] leading-[1.75] max-w-lg">
                Slogan creation for your construction company is crucial for the
                overall branding.
              </p>
            </div>
          </div>

          <div className="relative max-w-[540px]">
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 w-[70%] h-[75%] bg-[#f4c03b]"
            />
            <div className="relative z-10 overflow-hidden shadow-[0_18px_42px_rgba(36,51,68,0.2)] transition-transform duration-500 hover:rotate-1">
              <img
                src="/images/process.jpg"
                alt="Architectural blueprints and construction planning"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* Right Dark Navy Panel with 3 Step Items */}
        <motion.div
          initial={{ x: 28, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-6 bg-[#243344] p-8 sm:p-12 lg:p-14 flex flex-col justify-center gap-8 sm:gap-10 shadow-[0_24px_50px_rgba(36,51,68,0.22)]"
        >
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="group flex items-start gap-6 sm:gap-7 transition-transform duration-300 lg:hover:-translate-x-2"
            >
              {/* Step number badge */}
              <div className="w-[74px] h-[74px] sm:w-[86px] sm:h-[86px] bg-[#f4c03b] text-[#243344] group-hover:bg-white group-hover:text-[#243344] flex items-center justify-center shrink-0 font-light text-[38px] sm:text-[46px] leading-none transition-colors duration-300 shadow-lg">
                {step.number}
              </div>

              <div className="pt-1">
                <h3 className="text-white group-hover:text-[#f4c03b] text-[22px] sm:text-[28px] lg:text-[32px] font-bold leading-tight mb-2 transition-colors">
                  {step.title}
                </h3>
                <p className="text-[#aaaaaa] text-[15px] sm:text-[17px] leading-[1.65]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
