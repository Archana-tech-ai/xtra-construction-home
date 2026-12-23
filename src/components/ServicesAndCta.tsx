"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { SERVICES } from "@/data/siteData";

export default function ServicesAndCta() {
  return (
    <section id="services" className="relative w-full">
      {/* Header Band (white bg, extra bottom padding so cards overlap cleanly) */}
      <div className="bg-white pt-20 pb-48 lg:pt-24 lg:pb-56">
        <div className="site-container text-center relative">
          <span
            aria-hidden="true"
            className="section-watermark block absolute -top-10 sm:-top-14 left-1/2 -translate-x-1/2 text-[68px] sm:text-[108px] lg:text-[132px] whitespace-nowrap"
          >
            SERVICES
          </span>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <p className="text-[#f4c03b] text-[18px] sm:text-[22px] uppercase tracking-[0.04em] mb-2">
              WHAT WE CAN DO FOR YOU
            </p>
            <h2 className="text-[#243344] text-[30px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.15]">
              Our construction services
            </h2>
          </motion.div>
        </div>
      </div>

      {/* Grey Band with Overlapping Service Cards + CTA Banner */}
      <div className="bg-[#f1f1f1] pb-20 lg:pb-24">
        <div className="site-container">
          {/* 3 Overlapping Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 -mt-36 lg:-mt-44 relative z-10">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="service-card group bg-white hover:bg-[#f4c03b] shadow-[0_14px_38px_rgba(36,51,68,0.1)] p-9 lg:p-11 flex flex-col items-center text-center"
              >
                <div className="h-[100px] flex items-center justify-center mb-6">
                  <img
                    src={service.icon}
                    alt={service.title}
                    className="max-h-[96px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-[#243344] group-hover:text-white text-[24px] font-bold pb-3.5 mb-5 border-b-[4px] border-[#f4c03b] group-hover:border-white transition-colors">
                  {service.title}
                </h3>
                <p className="text-[#8b8b8b] group-hover:text-white/95 text-[16px] leading-[1.75] mb-8 flex-1 transition-colors">
                  {service.description}
                </p>
                <Link
                  href={service.href}
                  className="bg-[#243344] text-white group-hover:bg-white group-hover:text-[#243344] font-semibold text-[15px] px-8 py-3.5 transition-colors duration-300"
                >
                  Read More
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Consultation CTA Banner */}
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="mt-16 lg:mt-20 pt-10 border-t border-[#243344]/10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left"
          >
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <img
                src="/images/safety-icon.png"
                alt="Safety helmet icon"
                className="w-16 h-auto object-contain shrink-0"
              />
              <div>
                <h3 className="text-[24px] sm:text-[30px] lg:text-[32px] font-bold leading-[1.2]">
                  <span className="text-[#f4c03b]">Building a dream </span>
                  <span className="text-[#243344]">
                    shouldn&apos;t be a nightmare!
                  </span>
                </h3>
                <p className="text-[#888888] text-[16px] sm:text-[18px] mt-2">
                  We have transforming the ideas and visions into winning
                  projects.
                </p>
              </div>
            </div>

            <Link
              href="#quote"
              className="shrink-0 bg-white text-[#243344] hover:bg-[#f4c03b] hover:text-[#243344] font-semibold text-[17px] sm:text-[18px] px-10 py-4 shadow-[0_10px_28px_rgba(36,51,68,0.1)] transition-all duration-300 whitespace-nowrap"
            >
              Free Consultation
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
