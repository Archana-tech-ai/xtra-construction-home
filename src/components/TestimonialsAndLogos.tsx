"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TESTIMONIALS, CLIENT_LOGOS } from "@/data/siteData";

export default function TestimonialsAndLogos() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = TESTIMONIALS[active];

  return (
    <section id="testimonials" className="relative w-full">
      {/* Testimonials Band */}
      <div className="bg-white pt-24 pb-32 lg:pb-40">
        <div className="site-container">
          <div className="text-center relative mb-14">
            <span
              aria-hidden="true"
              className="section-watermark block absolute -top-10 sm:-top-14 left-1/2 -translate-x-1/2 text-[52px] sm:text-[96px] lg:text-[124px] whitespace-nowrap"
            >
              TESTIMONIALS
            </span>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="relative z-10"
            >
              <p className="text-[#f4c03b] text-[18px] sm:text-[22px] uppercase tracking-[0.04em] mb-2">
                SEE WHAT SAYS OUR HAPPY CLIENTS
              </p>
              <h2 className="text-[#243344] text-[30px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.15]">
                Our happy customers
              </h2>
            </motion.div>
          </div>

          {/* Testimonial Carousel Card */}
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4 }}
                className="relative bg-white p-8 sm:p-12 shadow-[0_14px_45px_rgba(36,51,68,0.09)] flex flex-col md:flex-row items-center gap-8 md:gap-12"
              >
                {/* Big translucent quote mark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute top-4 right-8 text-[120px] leading-none font-serif text-[#f4c03b]/25"
                >
                  &ldquo;
                </span>

                {/* Avatar with iconic offset yellow shadow */}
                <div className="shrink-0">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="w-[150px] h-[150px] sm:w-[190px] sm:h-[190px] object-cover shadow-[-14px_14px_0_#f4c03b]"
                  />
                </div>

                {/* Quote Text */}
                <div className="relative z-10 text-center md:text-left">
                  <p className="text-[#243344]/85 text-[16px] sm:text-[18px] leading-[1.8] italic mb-6">
                    &ldquo;{current.quote}&rdquo;
                  </p>
                  <p className="text-[#243344] font-bold text-[19px]">
                    {current.name}
                  </p>
                  <p className="text-[#aaaaaa] text-[14px] mt-0.5">
                    {current.role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Pagination Dots */}
            <div className="flex items-center justify-center gap-3 mt-10">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Show testimonial from ${item.name}`}
                  className={`h-3 transition-all cursor-pointer ${
                    active === idx
                      ? "w-9 bg-[#f4c03b]"
                      : "w-3 bg-[#243344]/25 hover:bg-[#f4c03b]/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Gold Client Logos Strip over Dark Navy Base */}
      <div className="bg-[#243344] pt-2 pb-12">
        <div className="site-container">
          <div className="-mt-16 lg:-mt-20 bg-[#f4c03b] px-6 sm:px-10 py-10 shadow-[0_18px_40px_rgba(0,0,0,0.2)]">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 items-center justify-items-center gap-8">
              {CLIENT_LOGOS.map((logo) => (
                <img
                  key={logo.name}
                  src={logo.src}
                  alt={logo.name}
                  className="max-h-12 w-auto object-contain opacity-85 hover:opacity-100 hover:scale-105 transition-all duration-300"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
