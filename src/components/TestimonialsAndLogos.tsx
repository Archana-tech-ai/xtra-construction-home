"use client";

import React, { useState, useEffect } from "react";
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
  const prevItem =
    TESTIMONIALS[(active - 1 + TESTIMONIALS.length) % TESTIMONIALS.length];
  const nextItem = TESTIMONIALS[(active + 1) % TESTIMONIALS.length];

  return (
    <section id="testimonials" className="relative w-full overflow-x-clip">
      {/* Testimonials Band */}
      <div className="bg-white pt-24 pb-[110px] lg:pt-28 lg:pb-[190px]">
        <div className="site-container">
          <div className="text-center relative mb-24 lg:mb-28">
            <span
              aria-hidden="true"
              className="section-watermark block absolute -top-10 sm:-top-14 left-1/2 -translate-x-1/2 text-[52px] sm:text-[96px] lg:text-[134px] whitespace-nowrap"
            >
              TESTIMONIALS
            </span>
            <div className="relative z-10">
              <p className="text-[#f4c03b] text-[18px] sm:text-[22px] lg:text-[24px] uppercase tracking-[0.04em] mb-3">
                SEE WHAT SAYS OUR HAPPY CLIENTS
              </p>
              <h2 className="text-[#243344] text-[28px] sm:text-[38px] lg:text-[50px] font-bold leading-[1.15]">
                Our happy customers
              </h2>
            </div>
          </div>

          {/* Slick-style Carousel showing faded peeking adjacent cards WITH their avatars */}
          <div className="relative max-w-[1040px] mx-auto">
            {/* Left peeking faded avatar + card */}
            <button
              type="button"
              onClick={() =>
                setActive(
                  (active - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                )
              }
              aria-label={`Previous testimonial from ${prevItem.name}`}
              className="hidden xl:block absolute top-0 bottom-0 -left-[340px] w-[240px] opacity-30 hover:opacity-55 transition-opacity cursor-pointer text-left"
            >
              <div className="relative bg-white shadow-[0_10px_40px_rgba(36,51,68,0.12)] h-full p-6">
                <img
                  src={prevItem.avatar}
                  alt={prevItem.name}
                  className="w-[180px] h-[180px] object-cover shadow-[-14px_14px_0_#f4c03b] -mt-12 -ml-10"
                />
              </div>
            </button>

            {/* Right peeking faded avatar + card (matching uploaded Screenshot 3) */}
            <button
              type="button"
              onClick={() => setActive((active + 1) % TESTIMONIALS.length)}
              aria-label={`Next testimonial from ${nextItem.name}`}
              className="hidden xl:block absolute top-0 bottom-0 -right-[340px] w-[240px] opacity-30 hover:opacity-55 transition-opacity cursor-pointer text-left"
            >
              <div className="relative bg-white shadow-[0_10px_40px_rgba(36,51,68,0.12)] h-full p-6">
                <img
                  src={nextItem.avatar}
                  alt={nextItem.name}
                  className="w-[180px] h-[180px] object-cover shadow-[-14px_14px_0_#f4c03b] -mt-12 -ml-10"
                />
              </div>
            </button>

            {/* Active Main Card (exact serif quote, italic muted - Author, heavy pale-gold quote mark) */}
            <div className="relative md:ml-14 bg-white px-7 pt-4 pb-12 sm:px-14 sm:py-16 lg:py-[82px] lg:pl-[160px] lg:pr-[110px] shadow-[0_10px_50px_rgba(36,51,68,0.12)] flex flex-col md:flex-row items-center md:items-start gap-8">
              {/* Heavy pale-gold closing quote mark bottom-right */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute bottom-4 right-10 text-[128px] leading-none font-black text-[#f4c03b]/30"
                style={{ fontFamily: "Georgia, serif" }}
              >
                &rdquo;
              </span>

              {/* Overlapping Avatar with exact solid yellow L-bar offset shadow */}
              <div className="shrink-0 -mt-20 md:mt-0 md:absolute md:-top-[50px] md:-left-[100px] z-10">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-[150px] h-[150px] md:w-[200px] md:h-[200px] object-cover shadow-[-15px_15px_0_#f4c03b]"
                />
              </div>

              <div className="relative z-10 text-center md:text-left">
                <p
                  className="text-[#243344] text-[17px] sm:text-[21px] lg:text-[24px] leading-[1.7] font-normal mb-10"
                  style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                >
                  &ldquo;{current.quote}&rdquo;
                </p>
                <p
                  className="text-[#8b8b8b] italic text-[17px] sm:text-[19px]"
                  style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                >
                  &ndash; {current.name}
                </p>
              </div>
            </div>

            {/* Thin Horizontal Gold Bar Pagination Dots */}
            <div className="flex items-center justify-center gap-3 mt-12">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Show testimonial from ${item.name}`}
                  className={`h-1.5 transition-all cursor-pointer ${
                    active === idx
                      ? "w-10 bg-[#f4c03b]"
                      : "w-5 bg-[#243344]/20 hover:bg-[#f4c03b]/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Partner Logos Strip — full-bleed 2+2+1 centered on mobile, boxed 1280px stepping -90px into footer on desktop */}
      <div className="relative z-20 px-0 lg:px-6 lg:-mb-[90px]">
        <div className="max-w-[1280px] mx-auto bg-[#f4c03b] px-6 sm:px-[50px] py-[44px] sm:py-[50px] lg:shadow-[0_18px_40px_rgba(36,51,68,0.18)]">
          <div className="grid grid-cols-2 md:grid-cols-5 items-center justify-items-center gap-x-6 gap-y-8 md:gap-8">
            {CLIENT_LOGOS.map((logo, idx) => (
              <div
                key={logo.name + idx}
                className={`group relative flex items-center justify-center py-1 ${
                  idx === CLIENT_LOGOS.length - 1
                    ? "col-span-2 md:col-span-1"
                    : ""
                }`}
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="max-h-14 sm:max-h-16 md:max-h-14 w-auto object-contain opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                />
                <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 bg-[#243344] text-white text-[12px] font-medium px-3 py-1 whitespace-nowrap opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-lg">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
