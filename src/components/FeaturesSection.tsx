"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronUp } from "lucide-react";
import { FEATURES } from "@/data/siteData";

export default function FeaturesSection() {
  const [flippedId, setFlippedId] = useState<string | null>(null);

  return (
    <section
      id="features"
      className="relative w-full pt-24 pb-20 lg:pt-[115px] lg:pb-0 bg-[#243344] overflow-visible z-20"
    >
      {/* Subtle crane background photo clearly visible through #243344 tint */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center opacity-35 overflow-hidden"
        style={{ backgroundImage: "url('/images/row-bg.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#243344]/72 overflow-hidden"
      />

      <div className="site-container relative z-10">
        {/* Section header */}
        <div className="text-center mb-14 lg:mb-[92px]">
          <img
            src="/images/safety-icon.png"
            alt="Construction safety helmet"
            className="w-[80px] h-[67px] mx-auto mb-10 object-contain"
          />
          <p className="text-[#f4c03b] text-[18px] sm:text-[22px] lg:text-[24px] tracking-[0.04em] uppercase font-normal mb-5">
            FEATURES AT A GLANCE
          </p>
          <h2 className="text-white text-[28px] sm:text-[38px] lg:text-[50px] font-bold leading-[1.15]">
            We know what your needs are
          </h2>
        </div>

        {/* 3-Column Bottom-Hinged 3D Bend-In Flip Cards (exact XTRA fx_backed_bend_in) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:-mb-[100px]">
          {FEATURES.map((feature) => {
            const isFlipped = flippedId === feature.id;
            return (
              <div
                key={feature.id}
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                aria-label={`${feature.title} — flip card for details`}
                className={`flip-card h-[400px] sm:h-[440px] lg:h-[510px] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#f4c03b] ${
                  isFlipped ? "is-flipped" : ""
                }`}
                onClick={() =>
                  setFlippedId((prev) =>
                    prev === feature.id ? null : feature.id
                  )
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setFlippedId((prev) =>
                      prev === feature.id ? null : feature.id
                    );
                  }
                }}
              >
                <div className="flip-card-inner shadow-[0_10px_50px_rgba(36,51,68,0.22)]">
                  {/* Front Face — inset dark bottom bar with serif title + white chevron */}
                  <div className="flip-card-front overflow-hidden">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute left-3 right-3 bottom-3 sm:left-4 sm:right-4 sm:bottom-4 bg-[#243344]/72 py-[28px] px-[32px] flex items-center justify-between gap-4">
                      <h3
                        className="text-white text-[22px] font-normal"
                        style={{
                          fontFamily: "Georgia, 'Times New Roman', serif",
                        }}
                      >
                        {feature.title}
                      </h3>
                      <ChevronUp className="w-5 h-5 text-white shrink-0 stroke-[2.5]" />
                    </div>
                  </div>

                  {/* Back Face — swings up vertically from bottom hinge, left-aligned yellow panel */}
                  <div className="flip-card-back overflow-hidden">
                    <img
                      src={feature.image}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-[#f4c03b]/92 px-8 sm:px-10 py-10 flex flex-col items-start justify-center text-left">
                      <h3
                        className="text-[#243344] text-[22px] sm:text-[24px] font-bold mb-6"
                        style={{
                          fontFamily: "Georgia, 'Times New Roman', serif",
                        }}
                      >
                        {feature.title}
                      </h3>
                      <p
                        className="text-[#243344]/90 text-[15px] sm:text-[16px] leading-[1.75] mb-9"
                        style={{
                          fontFamily: "Georgia, 'Times New Roman', serif",
                        }}
                      >
                        {feature.description}
                      </p>
                      <Link
                        href={feature.href}
                        onClick={(e) => e.stopPropagation()}
                        className="btn-tactile bg-white text-[#243344] hover:bg-[#243344] hover:text-[#f4c03b] text-[14px] font-semibold px-7 py-3 shadow-sm"
                        style={{
                          fontFamily: "Georgia, 'Times New Roman', serif",
                        }}
                      >
                        Learn More ...
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
