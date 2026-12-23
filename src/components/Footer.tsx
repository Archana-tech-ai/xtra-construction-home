"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUp, Phone } from "lucide-react";

const FOOTER_SOCIALS = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    hoverClass: "hover:bg-[#1877f2] hover:text-white",
    path: "M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z",
  },
  {
    name: "X (Twitter)",
    href: "https://x.com",
    hoverClass: "hover:bg-[#000000] hover:text-white",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    hoverClass:
      "hover:text-white hover:bg-[linear-gradient(45deg,#f09433_0%,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888_100%)]",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    hoverClass: "hover:bg-[#ff0000] hover:text-white",
    path: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
];

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full relative z-10">
      {/* Middle Footer (.cz_middle_footer) */}
      <div className="bg-[#243344] text-center pt-16 pb-20 lg:pt-[180px] lg:pb-[100px]">
        <div className="site-container flex flex-col items-center">
          <img
            src="/images/footer-logo-construction.png"
            alt="XTRA Construction"
            className="w-[220px] sm:w-[270px] h-auto object-contain mb-9"
          />
          <p
            className="text-[#c1c1c1] text-[16px] sm:text-[20px] leading-[1.9] max-w-2xl mb-11"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            A company is any entity that engages in business.
            <br className="hidden sm:inline" /> Companies can be structured in
            different ways.
            <br className="hidden sm:inline" /> For example, your company can be
            a sole proprietorship,
            <br className="hidden sm:inline" /> a partnership, or a corporation.
          </p>

          <div className="flex items-center justify-center gap-3">
            {FOOTER_SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className={`btn-tactile w-[54px] h-[54px] bg-[#f4c03b] text-[#243344] flex items-center justify-center transition-all duration-300 ${social.hoverClass}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                >
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar (.footer_2, extra bottom padding on mobile for sticky call bar) */}
      <div className="bg-white pt-[30px] pb-[82px] lg:py-[34px] border-t border-[#243344]/10">
        <div className="site-container flex flex-col sm:flex-row items-center justify-between gap-4 text-[14px]">
          <p className="text-[#8b8b8b]">
            &copy; Copyright 2026 &ndash; XTRA Construction
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#home"
              className="text-[#243344] hover:text-[#f4c03b] font-medium transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#about"
              className="text-[#243344] hover:text-[#f4c03b] font-medium transition-colors"
            >
              About
            </Link>
            <Link
              href="#quote"
              className="text-[#243344] hover:text-[#f4c03b] font-medium transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Sticky Mobile Bottom Phone Bar (matches uploaded Screenshots 5 & 6) */}
      <a
        href="tel:+1818112344534"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-[55] flex items-stretch h-[54px] shadow-[0_-6px_24px_rgba(36,51,68,0.22)]"
        aria-label="Call +1 (818) 112344534"
      >
        <span className="w-[58px] bg-[#f4c03b] text-[#243344] flex items-center justify-center shrink-0">
          <Phone className="w-5 h-5 fill-[#243344]" />
        </span>
        <span className="flex-1 bg-[#243344] text-white font-medium text-[18px] tracking-wide flex items-center justify-center">
          +1 (818) 112344534
        </span>
      </a>

      {/* Floating Square Back-to-Top Button (clears mobile sticky bar cleanly) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed bottom-[70px] lg:bottom-6 hover:lg:bottom-8 right-5 lg:right-6 z-[65] w-12 h-12 bg-[#243344] text-white hover:bg-[#f4c03b] hover:text-[#243344] shadow-[0_15px_50px_rgba(36,51,68,0.2)] flex items-center justify-center transition-all duration-300 cursor-pointer ${
          showTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
}
