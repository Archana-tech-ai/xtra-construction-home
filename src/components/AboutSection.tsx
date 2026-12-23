"use client";

import React from "react";
import { Check } from "lucide-react";
import { ABOUT_CHECKLIST } from "@/data/siteData";
import TiltFrame from "./TiltFrame";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full py-20 lg:pt-[200px] lg:pb-[100px] bg-white z-10 overflow-hidden"
    >
      {/* Full-bleed left-edge #f4c03b block spanning 50% viewport width, framing the photo evenly above & below */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute left-0 top-[135px] bottom-[35px] w-1/2 bg-[#f4c03b] z-0"
      />

      <div className="site-container relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
        {/* Left square photo sitting on top of the yellow band, extending ~75px past the center seam */}
        <div className="lg:col-span-6 relative order-2 lg:order-1">
          <div className="relative p-6 sm:p-8 lg:p-0">
            {/* Mobile / Tablet fallback yellow backing */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute top-0 left-0 bottom-0 right-12 bg-[#f4c03b]"
            />
            <TiltFrame
              maxTilt={6}
              className="relative z-10 overflow-hidden shadow-[0_18px_50px_rgba(36,51,68,0.18)] lg:ml-auto lg:mr-[-76px] max-w-[540px]"
            >
              <img
                src="/images/about-company.jpg"
                alt="Construction engineers inspecting building plans"
                className="w-full aspect-square object-cover"
              />
            </TiltFrame>
          </div>
        </div>

        {/* Right content block — exact alignment, single-line heading with comfortable right margin */}
        <div className="lg:col-span-6 relative order-1 lg:order-2 lg:pl-[64px]">
          <span
            aria-hidden="true"
            className="section-watermark block absolute -top-10 sm:-top-12 left-0 lg:left-[28px] text-[72px] sm:text-[104px] lg:text-[124px] whitespace-nowrap"
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              color: "rgba(244, 192, 59, 0.09)",
            }}
          >
            ABOUT
          </span>

          <div className="relative z-10">
            <p
              className="text-[#f4c03b] text-[17px] sm:text-[19px] tracking-[0.03em] uppercase mb-5"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              ABOUT OUR COMPANY
            </p>
            <h2
              className="text-[#243344] text-[28px] sm:text-[34px] lg:text-[33px] xl:text-[38px] font-bold leading-[1.15] mb-7"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              Always dedicated and devoted
            </h2>
            <p
              className="text-[#8b8b8b] text-[15px] sm:text-[16px] leading-[1.9] mb-10 max-w-[520px]"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              Slogan creation for your construction company is crucial for the
              overall branding. And branding in today&apos;s world can&apos;t be
              ignored, We hope that the above Construction Slogans. Don&apos;t
              forget to share it on social media and related building
              communities.
            </p>

            {/* 2x2 Checkmark List — plain #f4c03b check icon + bold serif labels */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 max-w-[520px]">
              {ABOUT_CHECKLIST.map((item) => (
                <div key={item} className="flex items-center gap-3.5 group">
                  <span className="w-6 h-6 flex items-center justify-center shrink-0 text-[#f4c03b] group-hover:bg-[#f4c03b] group-hover:text-[#243344] transition-colors duration-250">
                    <Check className="w-5 h-5 stroke-[3.2]" />
                  </span>
                  <span
                    className="text-[#243344] font-bold text-[16px] sm:text-[17px] whitespace-nowrap"
                    style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
