"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import VideoModal from "./VideoModal";

export default function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideKey, setSlideKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const totalSlides = 2;

  const goToSlide = useCallback((idx: number) => {
    setActiveSlide(idx);
    setSlideKey((k) => k + 1);
  }, []);

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
    setSlideKey((k) => k + 1);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    setSlideKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (isPaused || videoOpen) return;
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [isPaused, videoOpen, nextSlide]);

  return (
    <section
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full overflow-hidden bg-white min-h-[620px] md:min-h-[760px] lg:h-[960px] xl:h-[988px]"
    >
      {/* SLIDE 1 — Exact staggered Slider Revolution choreography verified from recording */}
      <div
        aria-hidden={activeSlide !== 0}
        className={`absolute inset-0 w-full h-full overflow-hidden bg-[#ffffff] transition-opacity duration-500 ${
          activeSlide === 0
            ? "opacity-100 pointer-events-auto z-10"
            : "opacity-0 pointer-events-none z-0"
        }`}
      >
        {/* Step 1 (0.00s): BACK Diagonal Light Gold Stripe slides in from right */}
        <motion.div
          key={`stripe-1-${activeSlide === 0 ? slideKey : "idle"}`}
          initial={{ x: 260, opacity: 0 }}
          animate={{
            x: activeSlide === 0 ? 0 : 260,
            opacity: activeSlide === 0 ? 1 : 0,
          }}
          transition={{ duration: 0.9, delay: 0.0, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="pointer-events-none absolute -top-[180px] right-[-80px] sm:right-[4%] lg:right-[14%] z-[5]"
        >
          <div className="hero-stripe-light w-[320px] sm:w-[460px] lg:w-[560px] h-[1600px]" />
        </motion.div>

        {/* Step 2 (0.28s): MID Diagonal Light Gold Stripe slides in from right */}
        <motion.div
          key={`stripe-2-${activeSlide === 0 ? slideKey : "idle"}`}
          initial={{ x: 280, opacity: 0 }}
          animate={{
            x: activeSlide === 0 ? 0 : 280,
            opacity: activeSlide === 0 ? 1 : 0,
          }}
          transition={{ duration: 0.95, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="pointer-events-none absolute -top-[180px] right-[-200px] sm:right-[-120px] lg:right-[-2%] z-[8]"
        >
          <div className="hero-stripe-light w-[340px] sm:w-[480px] lg:w-[580px] h-[1600px]" />
        </motion.div>

        {/* Step 4 (0.78s): WORKER CUTOUT IMAGE slides cleanly leftward from behind the solid stripe! */}
        <motion.img
          key={`man-${activeSlide === 0 ? slideKey : "idle"}`}
          src="/images/man-model.png"
          alt="Smiling construction engineer wearing yellow hard hat"
          initial={{ x: 520, opacity: 0 }}
          animate={{
            x: activeSlide === 0 ? 0 : 520,
            opacity: activeSlide === 0 ? 1 : 0,
          }}
          transition={{
            duration: 1.35,
            delay: 0.78,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="pointer-events-none select-none absolute bottom-0 right-[-70px] sm:right-[0%] lg:right-[6%] xl:right-[10%] w-[340px] sm:w-[520px] md:w-[640px] lg:w-[820px] xl:w-[890px] h-auto max-h-[60%] lg:max-h-[84%] object-contain object-bottom z-[12]"
        />

        {/* Step 3 (0.52s): FRONT SOLID GOLD Diagonal Stripe slides in from right, IN FRONT of man's left shoulder */}
        <motion.div
          key={`stripe-3-${activeSlide === 0 ? slideKey : "idle"}`}
          initial={{ x: 300, opacity: 0 }}
          animate={{
            x: activeSlide === 0 ? 0 : 300,
            opacity: activeSlide === 0 ? 1 : 0,
          }}
          transition={{ duration: 0.95, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="pointer-events-none absolute -top-[160px] right-[-280px] sm:right-[-260px] lg:right-[-220px] xl:right-[-200px] z-[13]"
        >
          <div className="hero-stripe-solid w-[260px] sm:w-[360px] lg:w-[480px] xl:w-[520px] h-[1600px]" />
        </motion.div>

        {/* Left Content Column (z-[20]) — staggered left-to-right entrance */}
        <div className="site-container relative z-[20] h-full flex items-center pt-10 pb-52 sm:pb-56 lg:pt-[180px] lg:pb-0">
          <div className="max-w-[540px]">
            <motion.h1
              key={`h1-${activeSlide === 0 ? slideKey : "idle"}`}
              initial={{ x: -60, opacity: 0 }}
              animate={{
                x: activeSlide === 0 ? 0 : -60,
                opacity: activeSlide === 0 ? 1 : 0,
              }}
              transition={{ duration: 0.85, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="text-[48px] sm:text-[64px] lg:text-[80px] font-bold uppercase leading-[0.82] tracking-[-0.01em]"
            >
              <span className="block text-[#243344]">START</span>
              <span className="block text-[#243344]">NEW</span>
              <span className="block text-[#f4c03b]">PROJECTS</span>
            </motion.h1>

            <motion.p
              key={`sub-${activeSlide === 0 ? slideKey : "idle"}`}
              initial={{ x: -50, opacity: 0 }}
              animate={{
                x: activeSlide === 0 ? 0 : -50,
                opacity: activeSlide === 0 ? 1 : 0,
              }}
              transition={{
                duration: 0.85,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7 text-[18px] sm:text-[24px] lg:text-[30px] text-[#243344] font-normal leading-[1.33] max-w-[460px]"
              style={{ fontFamily: "var(--font-roboto), sans-serif" }}
            >
              Don&apos;t get framed by the competition, trust our solid
              reputation.
            </motion.p>

            {/* Step 5 (0.62s): Play Circle (89x89px, 10px ring, #f4c03b play icon) */}
            <motion.div
              key={`cta-${activeSlide === 0 ? slideKey : "idle"}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                opacity: activeSlide === 0 ? 1 : 0,
                scale: activeSlide === 0 ? 1 : 0.9,
              }}
              transition={{
                duration: 0.75,
                delay: 0.62,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-10 lg:mt-12 flex items-center"
            >
              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="group flex items-center gap-6 cursor-pointer text-left"
              >
                <span className="relative w-[68px] h-[68px] sm:w-[89px] sm:h-[89px] rounded-full bg-[#384043] shadow-[0_0_0_10px_#e9eaec] flex items-center justify-center text-[#f4c03b] group-hover:bg-[#f4c03b] group-hover:text-[#243344] group-hover:shadow-[0_0_0_10px_rgba(244,192,59,0.28)] group-hover:scale-105 transition-all duration-300 shrink-0">
                  <Play className="w-6 h-6 fill-current ml-1" />
                </span>
                <span
                  className="flex flex-col"
                  style={{ fontFamily: "var(--font-roboto), sans-serif" }}
                >
                  <span className="text-[16px] sm:text-[18px] font-normal text-[#6b829d] leading-[1.35]">
                    Watch video
                  </span>
                  <span className="text-[19px] sm:text-[22px] font-bold text-[#243344] group-hover:text-[#f4c03b] transition-colors leading-[1.25]">
                    Why choose us?
                  </span>
                </span>
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* SLIDE 2 */}
      <div
        aria-hidden={activeSlide !== 1}
        className={`absolute inset-0 w-full h-full flex items-center justify-center pt-16 lg:pt-[180px] pb-16 transition-opacity duration-500 ${
          activeSlide === 1
            ? "opacity-100 pointer-events-auto z-10"
            : "opacity-0 pointer-events-none z-0"
        }`}
      >
        <img
          src="/images/slide-2.jpg"
          alt="Commercial construction timber framing and blueprints"
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[6000ms] ease-out ${
            activeSlide === 1 ? "scale-100" : "scale-105"
          }`}
        />

        <div className="site-container relative z-10 flex flex-col items-center text-center">
          <motion.div
            key={`s2-top-${activeSlide === 1 ? slideKey : "idle"}`}
            initial={{ y: 45, opacity: 0 }}
            animate={{
              y: activeSlide === 1 ? 0 : 45,
              opacity: activeSlide === 1 ? 1 : 0,
            }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#243344] text-[#f4c03b] px-7 sm:px-14 pt-7 sm:pt-10 pb-12 sm:pb-[74px] shadow-2xl max-w-[1040px] w-full sm:w-auto"
            style={{ fontFamily: "var(--font-roboto), sans-serif" }}
          >
            <h2 className="text-[24px] sm:text-[38px] lg:text-[48px] xl:text-[51px] font-bold leading-[1.1] lg:whitespace-nowrap">
              Committed to superior quality and results
            </h2>
          </motion.div>

          <motion.div
            key={`s2-bot-${activeSlide === 1 ? slideKey : "idle"}`}
            initial={{ y: 50, opacity: 0 }}
            animate={{
              y: activeSlide === 1 ? 0 : 50,
              opacity: activeSlide === 1 ? 1 : 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="bg-[#f4c03b] text-[#243344] px-7 sm:px-14 py-6 sm:py-9 shadow-xl -mt-7 sm:-mt-10 max-w-[820px] w-full sm:w-auto"
            style={{ fontFamily: "var(--font-roboto), sans-serif" }}
          >
            <p className="text-[19px] sm:text-[28px] lg:text-[36px] xl:text-[40px] font-bold leading-[1.15] lg:whitespace-nowrap">
              We&apos;ll get it done, like us there are none
            </p>
          </motion.div>
        </div>
      </div>

      {/* Grouped White Prev / Next Arrows in bottom-right yellow stripe area */}
      <div className="absolute bottom-8 sm:bottom-11 right-6 sm:right-[14%] lg:right-[19%] z-30 flex items-center gap-1">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="w-10 h-10 text-white hover:text-[#243344] hover:scale-110 flex items-center justify-center transition-all cursor-pointer drop-shadow-[0_1px_4px_rgba(36,51,68,0.28)]"
        >
          <ChevronLeft className="w-7 h-7 stroke-[2]" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="w-10 h-10 text-white hover:text-[#243344] hover:scale-110 flex items-center justify-center transition-all cursor-pointer drop-shadow-[0_1px_4px_rgba(36,51,68,0.28)]"
        >
          <ChevronRight className="w-7 h-7 stroke-[2]" />
        </button>
      </div>

      {/* Mobile Slide Indicator Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 lg:hidden">
        {[0, 1].map((idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => goToSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2.5 transition-all cursor-pointer ${
              activeSlide === idx
                ? "w-8 bg-[#f4c03b]"
                : "w-2.5 bg-[#243344]/35 hover:bg-[#f4c03b]/80"
            }`}
          />
        ))}
      </div>

      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </section>
  );
}
