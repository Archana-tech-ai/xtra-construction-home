"use client";

import React from "react";
import Link from "next/link";
import { SERVICES } from "@/data/siteData";

export default function ServicesAndCta() {
  return (
    <section id="services" className="relative w-full">
      {/* Header Band (white bg, extra bottom padding so cards overlap cleanly) */}
      <div className="bg-white pt-24 pb-48 lg:pt-[110px] lg:pb-[230px]">
        <div className="site-container text-center relative">
          <span
            aria-hidden="true"
            className="section-watermark block absolute -top-10 sm:-top-14 left-1/2 -translate-x-1/2 text-[68px] sm:text-[108px] lg:text-[138px] whitespace-nowrap"
          >
            SERVICES
          </span>
          <div className="relative z-10">
            <p className="text-[#f4c03b] text-[18px] sm:text-[22px] lg:text-[24px] uppercase tracking-[0.04em] mb-3">
              WHAT WE CAN DO FOR YOU
            </p>
            <h2 className="text-[#243344] text-[28px] sm:text-[38px] lg:text-[50px] font-bold leading-[1.15]">
              Our construction services
            </h2>
          </div>
        </div>
      </div>

      {/* Subtle Grey Band with Overlapping Asymmetric Service Cards + CTA Banner */}
      <div className="bg-[#f1f1f1] pb-20 lg:pb-24">
        <div className="site-container">
          {/* Asymmetric 26.5% / 46.7% / 26.5% Grid — natural heights so center card sits taller! */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-[1fr_1.76fr_1fr] gap-16 md:gap-7 -mt-36 lg:-mt-[175px] relative z-10 items-start">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="service-card group bg-white hover:bg-[#f4c03b] shadow-[0_14px_38px_rgba(36,51,68,0.1)] px-8 lg:px-10 pt-[56px] pb-[70px] flex flex-col items-center text-center relative"
              >
                {/* Icon with subtle pale-gold triangle accent behind it */}
                <div className="relative h-[125px] flex items-center justify-center mb-[56px]">
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-2 -right-3 w-0 h-0 border-l-[64px] border-l-transparent border-b-[64px] border-b-[#f4c03b]/15 group-hover:border-b-white/25 transition-colors"
                  />
                  <img
                    src={service.icon}
                    alt={service.title}
                    className="service-icon-bob relative z-10 max-h-[125px] w-auto object-contain transition-transform duration-300"
                  />
                </div>

                <h3 className="text-[#243344] group-hover:text-white text-[24px] font-bold pb-[15px] mb-[32px] border-b-[4px] border-[#f4c03b] group-hover:border-white transition-colors">
                  {service.title}
                </h3>
                <p className="text-[#8b8b8b] group-hover:text-white/95 text-[16px] leading-[1.8] mb-[26px] transition-colors max-w-[460px]">
                  {service.description}
                </p>

                {/* Protruding bottom Read More button (~166x62px, -45px below card edge) */}
                <Link
                  href={service.href}
                  className="btn-tactile w-[calc(100%+4rem)] sm:w-auto bg-[#243344] text-white group-hover:bg-white group-hover:text-[#243344] font-semibold text-[16px] px-[42px] py-[20px] leading-none -mb-[70px] lg:mb-0 lg:absolute lg:bottom-0 lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-1/2 shadow-[0_12px_32px_rgba(36,51,68,0.18)] whitespace-nowrap"
                >
                  Read More
                </Link>
              </div>
            ))}
          </div>

          {/* Consultation CTA Banner (exact heading + subtitle matching mobile & desktop screenshots) */}
          <div className="mt-24 lg:mt-[120px] pt-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-7">
              <img
                src="/images/safety-icon.png"
                alt="Safety helmet icon"
                className="w-[74px] h-auto object-contain shrink-0"
              />
              <div>
                <h3 className="text-[24px] sm:text-[30px] lg:text-[32px] font-bold leading-[1.25]">
                  <span className="text-[#f4c03b]">Building a dream </span>
                  <span className="text-[#243344]">
                    shouldn&apos;t be a nightmare!
                  </span>
                </h3>
                <p className="text-[#8b8b8b] text-[16px] sm:text-[18px] mt-2 leading-[1.6]">
                  We have transforming the ideas and visions into winning
                  projects.
                </p>
              </div>
            </div>

            <Link
              href="#quote"
              className="btn-tactile shrink-0 bg-white text-[#243344] hover:bg-[#f4c03b] hover:text-[#243344] font-semibold text-[18px] sm:text-[20px] px-[46px] py-[23px] leading-none shadow-[0_12px_36px_rgba(36,51,68,0.12)] whitespace-nowrap"
            >
              Free Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
