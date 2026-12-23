"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
} from "lucide-react";
import { PROJECTS } from "@/data/siteData";

export default function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))],
    []
  );

  const visibleProjects = useMemo(
    () =>
      selectedCategory === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight")
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleProjects.length
        );
      if (e.key === "ArrowLeft")
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleProjects.length) % visibleProjects.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, visibleProjects.length]);

  const activeProject =
    selectedIndex !== null ? visibleProjects[selectedIndex] : null;

  return (
    <section id="projects" className="relative w-full py-20 lg:py-28 bg-white">
      <div className="site-container-wide">
        {/* Heading — exact SERVICES watermark behind heading matching reference */}
        <div className="text-center relative mb-10">
          <span
            aria-hidden="true"
            className="section-watermark block absolute -top-10 sm:-top-14 left-1/2 -translate-x-1/2 text-[68px] sm:text-[108px] lg:text-[138px] whitespace-nowrap"
          >
            SERVICES
          </span>
          <div className="relative z-10">
            <p className="text-[#f4c03b] text-[18px] sm:text-[22px] lg:text-[24px] uppercase tracking-[0.04em] mb-3">
              WE ARE PROFESSIONAL
            </p>
            <h2 className="text-[#243344] text-[28px] sm:text-[38px] lg:text-[50px] font-bold leading-[1.15]">
              Our latest projects
            </h2>
          </div>
        </div>

        {/* Category Filter Tabs (.cz_grid_filters) */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 lg:mb-14">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setSelectedIndex(null);
                }}
                className={`px-5 py-2.5 text-[15px] sm:text-[16px] font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-[#f4c03b] text-[#243344] shadow-[0_10px_30px_rgba(244,192,59,0.3)]"
                    : "bg-transparent text-[#8b8b8b] hover:text-[#243344] hover:bg-[#f1f1f1]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 4x2 Portfolio Grid — wider ~328px tiles, tight 10px gutter */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[10px]">
          {visibleProjects.map((project, index) => (
            <button
              type="button"
              key={project.id}
              onClick={() => setSelectedIndex(index)}
              className="group relative aspect-square overflow-hidden bg-[#243344] cursor-pointer text-left hover:shadow-[0_10px_50px_rgba(36,51,68,0.18)] transition-shadow duration-300"
              aria-label={`View ${project.title}`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#f4c03b]/80 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-5 text-center">
                <span className="w-12 h-12 bg-[#243344] text-[#f4c03b] flex items-center justify-center mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <Search className="w-5 h-5" />
                </span>
                <h3 className="text-[#243344] text-[20px] sm:text-[24px] font-bold leading-snug translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  {project.title}
                </h3>
                <p className="text-[#243344]/85 text-[12px] uppercase tracking-[0.12em] font-semibold mt-1.5 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                  {project.category}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Project Lightbox Modal */}
      {activeProject && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[90] bg-[#141d27]/90 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative bg-white w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close project preview"
              className="absolute top-3 right-3 z-20 w-9 h-9 bg-[#243344] text-white hover:bg-[#f4c03b] hover:text-[#243344] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:col-span-7 relative aspect-square md:aspect-auto bg-[#243344]">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-5 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <span className="inline-block bg-[#f4c03b] text-[#243344] text-xs font-bold uppercase tracking-[0.1em] px-3 py-1 mb-4">
                  {activeProject.category}
                </span>
                <h3 className="text-[#243344] text-[26px] font-bold leading-tight mb-4">
                  {activeProject.title}
                </h3>
                <div className="flex flex-wrap gap-4 text-sm text-[#8b8b8b] mb-6">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#f4c03b]" />
                    {activeProject.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#f4c03b]" />
                    {activeProject.year}
                  </span>
                </div>
                <p className="text-[#666666] text-[15px] leading-[1.75]">
                  {activeProject.summary}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#243344]/10 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#8b8b8b]">
                  {selectedIndex + 1} / {visibleProjects.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + visibleProjects.length) %
                          visibleProjects.length
                      )
                    }
                    aria-label="Previous project"
                    className="w-10 h-10 bg-[#f1f1f1] hover:bg-[#f4c03b] text-[#243344] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex + 1) % visibleProjects.length
                      )
                    }
                    aria-label="Next project"
                    className="w-10 h-10 bg-[#f1f1f1] hover:bg-[#f4c03b] text-[#243344] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
