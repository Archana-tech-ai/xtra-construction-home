"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FEATURES } from "@/data/siteData";

export default function FeaturesSection() {
  const [flippedId, setFlippedId] = useState<string | null>(null);

  return (
    <section
      id="features"
      className="relative w-full py-20 lg:py-28 bg-[#243344] overflow-hidden"
    >
      {/* Background construction image layer */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/images/row-bg.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#243344]/85"
      />

      <div className="site-container relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <img
            src="/images/safety-icon.png"
            alt="Construction safety helmet"
            className="w-16 h-auto mx-auto mb-5 object-contain"
          />
          <p className="text-[#f4c03b] text-[18px] sm:text-[22px] tracking-[0.06em] uppercase font-normal mb-2">
            FEATURES AT A GLANCE
          </p>
          <h2 className="text-white text-[30px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.15]">
            We know what your needs are
          </h2>
        </motion.div>

        {/* 3-Column Interactive 3D Flip Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {FEATURES.map((feature, index) => {
            const isFlipped = flippedId === feature.id;
            return (
              <motion.div
                key={feature.id}
                initial={{ y: 28, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className={`flip-card h-[360px] sm:h-[380px] cursor-pointer ${
                  isFlipped ? "is-flipped" : ""
                }`}
                onClick={() =>
                  setFlippedId((prev) =>
                    prev === feature.id ? null : feature.id
                  )
                }
              >
                <div className="flip-card-inner shadow-[0_18px_40px_rgba(0,0,0,0.28)]">
                  {/* Front Face */}
                  <div className="flip-card-front overflow-hidden">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-[#243344]/80 py-5 px-6 text-center">
                      <h3 className="text-white text-[22px] font-medium">
                        {feature.title}
                      </h3>
                    </div>
                  </div>

                  {/* Back Face */}
                  <div className="flip-card-back overflow-hidden">
                    <img
                      src={feature.image}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-[#f4c03b]/95 p-8 flex flex-col items-center justify-center text-center">
                      <h3 className="text-[#243344] text-[24px] font-bold mb-4">
                        {feature.title}
                      </h3>
                      <p className="text-[#243344]/90 text-[15px] sm:text-[16px] leading-[1.65] mb-7">
                        {feature.description}
                      </p>
                      <Link
                        href={feature.href}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white text-[#243344] hover:bg-[#243344] hover:text-[#f4c03b] text-[15px] font-semibold px-7 py-3 transition-colors duration-300"
                      >
                        Learn More ...
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
