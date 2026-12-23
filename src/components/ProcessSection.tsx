"use client";

import React from "react";
import { PROCESS_STEPS } from "@/data/siteData";
import TiltFrame from "./TiltFrame";

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative w-full py-20 lg:py-[135px] bg-white overflow-hidden"
    >
      <div className="site-container grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-6">
        {/* Left Column */}
        <div className="lg:col-span-6 relative flex flex-col justify-between">
          <div className="relative mb-12">
            <span
              aria-hidden="true"
              className="section-watermark block absolute -top-10 sm:-top-14 -left-2 lg:-left-10 text-[68px] sm:text-[104px] lg:text-[138px]"
            >
              HOW?
            </span>
            <div className="relative z-10">
              <p className="text-[#f4c03b] text-[18px] sm:text-[22px] lg:text-[24px] uppercase tracking-[0.04em] mb-3">
                PROCESS OF CONSTRUCTION
              </p>
              <h2 className="text-[#243344] text-[28px] sm:text-[38px] lg:text-[50px] font-bold leading-[1.15] mb-6">
                How it works in construction?
              </h2>
              <p className="text-[#8b8b8b] text-[16px] sm:text-[19px] leading-[1.8] max-w-lg">
                Slogan creation for your construction company is crucial for the
                overall branding.
              </p>
            </div>
          </div>

          {/* Photo with full bold L-shaped bottom-left solid yellow backing rectangle (matches uploaded Image 4) */}
          <div className="relative max-w-[650px] pl-6 pb-6 sm:pl-9 sm:pb-9 lg:pl-[40px] lg:pb-[40px]">
            <div
              aria-hidden="true"
              className="absolute left-0 bottom-0 top-[44px] right-[40px] bg-[#f4c03b]"
            />
            <TiltFrame
              maxTilt={7}
              className="relative z-10 overflow-hidden shadow-[0_18px_42px_rgba(36,51,68,0.18)]"
            >
              <img
                src="/images/process.jpg"
                alt="Architectural blueprints and construction planning"
                className="w-full aspect-[16/10] object-cover"
              />
            </TiltFrame>
          </div>
        </div>

        {/* Right Dark Navy Panel */}
        <div className="lg:col-span-6 lg:pl-16 flex">
          <div className="w-full bg-[#243344] px-7 sm:px-12 lg:pl-14 lg:pr-12 py-14 lg:py-[125px] flex flex-col justify-center gap-10 sm:gap-14 shadow-[0_24px_50px_rgba(36,51,68,0.22)]">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="group flex items-start gap-6 sm:gap-8 transition-transform duration-300 lg:hover:-translate-x-3 cursor-default"
              >
                <div className="w-[78px] h-[78px] sm:w-[98px] sm:h-[98px] lg:-ml-[104px] bg-[#f4c03b] text-white group-hover:bg-white group-hover:text-[#243344] group-hover:shadow-[0_10px_50px_rgba(36,51,68,0.24)] flex items-center justify-center shrink-0 font-light text-[44px] sm:text-[58px] leading-none transition-all duration-300">
                  {step.number}
                </div>

                <div className="pt-1">
                  <h3 className="text-white group-hover:text-[#f4c03b] text-[22px] sm:text-[28px] lg:text-[36px] font-bold leading-tight mb-2.5 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-[#c1c1c1] text-[15px] sm:text-[18px] leading-[1.65]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
