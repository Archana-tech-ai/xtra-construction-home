"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Phone,
  Search,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Home,
} from "lucide-react";
import { NAV_ITEMS, SEARCH_SUGGESTIONS } from "@/data/siteData";

function SocialIcons({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <>
      <a
        href="https://facebook.com"
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
        className="w-8 h-8 flex items-center justify-center text-white hover:text-[#f4c03b] hover:-translate-y-0.5 transition-all"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      </a>
      <a
        href="https://x.com"
        target="_blank"
        rel="noreferrer"
        aria-label="X (Twitter)"
        className="w-8 h-8 flex items-center justify-center text-white hover:text-[#f4c03b] hover:-translate-y-0.5 transition-all"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className="w-8 h-8 flex items-center justify-center text-white hover:text-[#f4c03b] hover:-translate-y-0.5 transition-all"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      </a>
      <a
        href="https://linkedin.com"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        className="w-8 h-8 flex items-center justify-center text-white hover:text-[#f4c03b] hover:-translate-y-0.5 transition-all"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      </a>
    </>
  );
}

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobilePagesOpen, setMobilePagesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 180);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredSuggestions = SEARCH_SUGGESTIONS.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  return (
    <>
      <header className="w-full relative z-40">
        {/* Top utility bar (.header_1) — 52px tall, 16px phone text, hidden <= 1024px */}
        <div className="hidden lg:flex bg-[#243344] text-white h-[52px] items-center">
          <div className="site-container flex items-center justify-between gap-4">
            <a
              href="tel:0018182345678"
              className="group flex items-center gap-2.5 text-[16px] whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#f4c03b] shrink-0" />
              <span className="text-white/85">Have any questions? call us</span>
              <span className="font-semibold text-white group-hover:text-[#f4c03b] transition-colors">
                +1 (818) 23 45 678
              </span>
            </a>
            <div className="flex items-center gap-1.5">
              <SocialIcons className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Main navigation bar (.header_2) — ~200px tall transparent over hero stripes on desktop */}
        <div
          className={`w-full transition-all duration-300 ${
            isScrolled
              ? "fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(36,51,68,0.12)] py-3 z-50"
              : "relative lg:absolute lg:top-[52px] lg:left-0 lg:right-0 bg-white lg:bg-transparent py-4 lg:py-[48px] shadow-sm lg:shadow-none"
          }`}
        >
          <div className="site-container flex items-center justify-between gap-6">
            {/* Logo — exact 270x100px desktop size */}
            <Link href="#home" className="shrink-0 flex items-center">
              <img
                src="/images/logo-construction.png"
                alt="XTRA Construction"
                className={`w-auto object-contain transition-all duration-300 ${
                  isScrolled
                    ? "h-12 md:h-14"
                    : "h-12 sm:h-14 lg:h-[100px] lg:max-w-[270px]"
                }`}
              />
            </Link>

            {/* Desktop Navigation — 40px-feel spacing, bottom-to-top gold highlight bar behind text */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-8 xl:gap-10"
            >
              {NAV_ITEMS.map((item) => (
                <div key={item.label} className="relative group">
                  <Link
                    href={item.href}
                    className="relative z-10 flex items-center gap-1 text-[16px] font-medium py-2.5 px-0.5 text-[#243344] transition-colors whitespace-nowrap"
                  >
                    {item.isHome ? (
                      <Home className="w-[18px] h-[18px] fill-[#243344] text-[#243344]" />
                    ) : (
                      <span>{item.label}</span>
                    )}
                    {item.children && (
                      <ChevronDown className="w-3.5 h-3.5 mt-0.5 transition-transform duration-200 group-hover:rotate-180" />
                    )}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-[9px] h-[8px] bg-[#f4c03b]/50 -z-10 origin-bottom transition-transform duration-200 ${
                        item.isHome
                          ? "scale-y-100"
                          : "scale-y-0 group-hover:scale-y-100"
                      }`}
                    />
                  </Link>

                  {/* Level 1 Dropdown */}
                  {item.children && (
                    <div className="absolute left-0 top-full pt-3 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                      <div className="bg-[#243344] min-w-[215px] py-2 shadow-[0_14px_38px_rgba(36,51,68,0.28)] border-t-4 border-[#f4c03b]">
                        {item.children.map((sub) => (
                          <div key={sub.label} className="relative group/sub">
                            <Link
                              href={sub.href}
                              className="flex items-center justify-between px-5 py-2.5 text-[15px] text-[#e2e2e2] hover:bg-[#f4c03b] hover:text-[#243344] hover:pl-7 transition-all duration-200"
                            >
                              <span>{sub.label}</span>
                              {sub.children && (
                                <ChevronRight className="w-3.5 h-3.5" />
                              )}
                            </Link>
                            {sub.children && (
                              <div className="absolute left-full top-0 opacity-0 invisible translate-x-2 group-hover/sub:opacity-100 group-hover/sub:visible group-hover/sub:translate-x-0 transition-all duration-200">
                                <div className="bg-[#1b2735] min-w-[185px] py-2 shadow-xl border-l-2 border-[#f4c03b]">
                                  {sub.children.map((nested) => (
                                    <Link
                                      key={nested.label}
                                      href={nested.href}
                                      className="block px-5 py-2.5 text-[15px] text-[#e2e2e2] hover:bg-[#f4c03b] hover:text-[#243344] hover:pl-7 transition-all duration-200"
                                    >
                                      {nested.label}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right utilities — exact 207x63.6px CTA button */}
            <div className="hidden lg:flex items-center gap-6 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Open search"
                className="p-2 text-[#243344] hover:text-[#f4c03b] transition-colors cursor-pointer"
              >
                <Search className="w-5 h-5 stroke-[2.2]" />
              </button>
              <Link
                href="#quote"
                className="btn-tactile bg-white text-[#243344] hover:bg-[#243344] hover:text-[#f4c03b] font-semibold text-[16px] px-[40px] py-[19px] shadow-[0_15px_50px_rgba(36,51,68,0.15)] whitespace-nowrap leading-none"
              >
                Free Consultation
              </Link>
            </div>

            {/* Tablet / Mobile square controls */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Open search"
                className="w-10 h-10 bg-[#f1f1f1] text-[#243344] hover:bg-[#f4c03b] flex items-center justify-center transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
              <a
                href="tel:0018182345678"
                aria-label="Call us"
                className="w-10 h-10 bg-[#f4c03b] text-[#243344] hover:bg-[#243344] hover:text-[#f4c03b] flex items-center justify-center transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="w-10 h-10 bg-[#243344] text-white hover:bg-[#f4c03b] hover:text-[#243344] flex items-center justify-center transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute right-0 top-0 bottom-0 w-[82%] max-w-[340px] bg-[#243344] text-white p-6 overflow-y-auto shadow-2xl flex flex-col">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
              <img
                src="/images/footer-logo-construction.png"
                alt="XTRA Construction"
                className="h-10 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-1.5 text-white hover:text-[#f4c03b]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-1 flex-1">
              {NAV_ITEMS.map((item) => (
                <div key={item.label} className="border-b border-white/10">
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setMobilePagesOpen((prev) => !prev)}
                        className="w-full flex items-center justify-between py-3 text-[16px] font-medium text-white hover:text-[#f4c03b]"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            mobilePagesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {mobilePagesOpen && (
                        <div className="pl-4 pb-3 flex flex-col gap-2">
                          {item.children.map((sub) => (
                            <div key={sub.label}>
                              <Link
                                href={sub.href}
                                onClick={() => setMobileOpen(false)}
                                className="block py-1.5 text-sm text-white/80 hover:text-[#f4c03b]"
                              >
                                {sub.label}
                              </Link>
                              {sub.children && (
                                <div className="pl-4 flex flex-col gap-1">
                                  {sub.children.map((nested) => (
                                    <Link
                                      key={nested.label}
                                      href={nested.href}
                                      onClick={() => setMobileOpen(false)}
                                      className="block py-1 text-xs text-white/65 hover:text-[#f4c03b]"
                                    >
                                      {nested.label}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 text-[16px] font-medium text-white hover:text-[#f4c03b]"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            <div className="mt-8 space-y-4">
              <Link
                href="#quote"
                onClick={() => setMobileOpen(false)}
                className="btn-tactile block text-center bg-[#f4c03b] text-[#243344] font-semibold py-3.5 px-6 hover:bg-white"
              >
                Free Consultation
              </Link>
              <div className="flex items-center justify-center gap-2 pt-2">
                <SocialIcons className="w-4 h-4" />
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Fullscreen Search Overlay Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[80] bg-[#243344]/95 backdrop-blur-sm flex items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Site search"
        >
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="absolute top-6 right-6 p-2 text-white hover:text-[#f4c03b] transition-colors cursor-pointer"
          >
            <X className="w-8 h-8" />
          </button>

          <div className="w-full max-w-2xl">
            <p className="text-[#f4c03b] uppercase tracking-[0.2em] text-xs font-semibold mb-4">
              Search XTRA Construction
            </p>
            <div className="relative border-b-2 border-[#f4c03b] pb-3 flex items-center gap-3">
              <Search className="w-6 h-6 text-[#f4c03b] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type keyword to search ..."
                className="w-full bg-transparent text-white placeholder:text-white/50 text-xl sm:text-3xl font-medium focus:outline-none"
              />
            </div>

            <div className="mt-8">
              <p className="text-white/60 text-sm mb-3">
                {searchQuery ? "Matching sections:" : "Quick jumps:"}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {filteredSuggestions.length > 0 ? (
                  filteredSuggestions.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                      }}
                      className="px-4 py-2 bg-white/10 hover:bg-[#f4c03b] text-white hover:text-[#243344] text-sm font-medium transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))
                ) : (
                  <p className="text-white/70 text-sm">
                    No matching sections found. Try &ldquo;Services&rdquo; or
                    &ldquo;Quote&rdquo;.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
