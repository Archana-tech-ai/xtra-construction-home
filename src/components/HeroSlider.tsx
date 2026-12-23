"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import VideoModal from "./VideoModal";

export default function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const totalSlides = 2;

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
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
      className="relative w-full overflow-hidden bg-white min-h-[600px] md:min-h-[680px] lg:min-h-[820px] flex items-stretch"
    >
      <AnimatePresence mode="wait">
        {activeSlide === 0 ? (
          <motion.div
            key="slide-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
            className="relative w-full flex-1 flex items-center overflow-hidden bg-white pt-10 lg:pt-32"
          >
            {/* Diagonal Gold Stripes running from top right behind header */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              {/* Soft outer stripe */}
              <div className="hero-stripe-light absolute -top-[180px] -right-[140px] sm:-right-[40px] lg:right-[6%] w-[240px] sm:w-[340px] lg:w-[430px] h-[1400px]" />
              {/* Solid bold gold stripe */}
              <div className="hero-stripe-solid absolute -top-[100px] -right-[240px] sm:-right-[180px] lg:-right-[110px] w-[240px] sm:w-[320px] lg:w-[400px] h-[1400px]" />
              {/* Subtle inner gold sliver */}
              <div className="hidden lg:block hero-stripe-light absolute top-[120px] right-[24%] w-[90px] h-[1200px] opacity-60" />
            </div>

            <div className="site-container relative z-10 grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-4 h-full">
              {/* Left text block */}
              <div className="lg:col-span-6 pb-8 lg:pb-24 pt-6 lg:pt-12">
                <motion.h1
                  initial={{ y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="text-[48px] sm:text-[64px] lg:text-[78px] font-bold leading-[0.98] tracking-tight uppercase"
                >
                  <span className="block text-[#243344]">START</span>
                  <span className="block text-[#243344]">NEW</span>
                  <span className="block text-[#f4c03b]">PROJECTS</span>
                </motion.h1>

                <motion.p
                  initial={{ y: 22, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
                  className="mt-6 text-[18px] sm:text-[22px] lg:text-[26px] text-[#243344]/85 font-normal leading-[1.4] max-w-[490px]"
                >
                  Don&apos;t get framed by the competition, trust our solid
                  reputation.
                </motion.p>

                {/* Video trigger button */}
                <motion.div
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.28, ease: "easeOut" }}
                  className="mt-9 flex items-center"
                >
                  <button
                    type="button"
                    onClick={() => setVideoOpen(true)}
                    className="group flex items-center gap-4 cursor-pointer text-left"
                  >
                    <span className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#384043] ring-[7px] ring-[#e9eaec] flex items-center justify-center text-white group-hover:bg-[#f4c03b] group-hover:text-[#243344] group-hover:ring-[#f4c03b]/30 transition-all duration-300">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-[15px] sm:text-[16px] font-bold text-[#243344] group-hover:text-[#f4c03b] transition-colors">
                        Watch video
                      </span>
                      <span className="text-[13px] sm:text-[14px] text-[#6b829d]">
                        Why choose us?
                      </span>
                    </span>
                  </button>
                </motion.div>
              </div>

              {/* Right cutout worker image */}
              <div className="lg:col-span-6 relative flex justify-center lg:justify-end self-end">
                <motion.img
                  src="/images/man-model.png"
                  alt="Smiling construction engineer wearing yellow hard hat"
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
                  className="relative z-10 w-[320px] sm:w-[440px] lg:w-[600px] xl:w-[660px] h-auto object-contain object-bottom select-none pointer-events-none lg:-mr-10"
                />
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="slide-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
            className="relative w-full flex-1 flex items-center pt-16 lg:pt-36 pb-16"
          >
            {/* Background photo */}
            <img
              src="/images/slide-2.jpg"
              alt="Commercial construction site"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#243344]/45" />

            <div className="site-container relative z-10">
              <div className="max-w-3xl">
                <motion.div
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  className="bg-[#243344] text-[#f4c03b] px-7 sm:px-10 py-6 sm:py-8 shadow-2xl"
                >
                  <h2 className="text-[28px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.15]">
                    Committed to superior quality and results
                  </h2>
                </motion.div>

                <motion.div
                  initial={{ x: 30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.18 }}
                  className="bg-[#f4c03b] text-[#243344] px-7 sm:px-9 py-5 sm:py-6 max-w-2xl -mt-3 sm:ml-10 shadow-xl"
                >
                  <p className="text-[20px] sm:text-[30px] lg:text-[36px] font-bold leading-[1.2]">
                    We&apos;ll get it done, like us there are none
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Prev / Next Controls */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 bg-[#243344]/75 hover:bg-[#f4c03b] text-white hover:text-[#243344] flex items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 bg-[#243344]/75 hover:bg-[#f4c03b] text-white hover:text-[#243344] flex items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicator Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {[0, 1].map((idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2.5 transition-all cursor-pointer ${
              activeSlide === idx
                ? "w-8 bg-[#f4c03b]"
                : "w-2.5 bg-[#243344]/40 hover:bg-[#f4c03b]/80"
            }`}
          />
        ))}
      </div>

      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </section>
  );
}
