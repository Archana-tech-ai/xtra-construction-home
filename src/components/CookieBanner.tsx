"use client";

import React, { useSyncExternalStore } from "react";
import { Cookie } from "lucide-react";

const STORAGE_KEY = "xtra_cookie_consent_accepted";
const CONSENT_EVENT = "xtra-cookie-consent-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "true";
  } catch {
    return true;
  }
}

function getServerSnapshot() {
  return false;
}

export default function CookieBanner() {
  const visible = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const handleAccept = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-[72px] lg:bottom-6 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-24px)] max-w-[920px] bg-white rounded-2xl lg:rounded-full shadow-[0_14px_45px_rgba(36,51,68,0.18)] border border-[#243344]/8 px-5 sm:px-7 py-3.5 sm:py-3 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-5"
    >
      <div className="flex items-center gap-3.5 text-left">
        <Cookie className="w-8 h-8 text-[#555555] shrink-0 stroke-[1.5]" />
        <p
          className="text-[#555555] text-[14px] sm:text-[16px] leading-snug"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          This website uses cookies to improve user experience.
        </p>
      </div>

      <button
        type="button"
        onClick={handleAccept}
        className="shrink-0 bg-[#243344] hover:bg-[#f4c03b] text-white hover:text-[#243344] font-semibold text-[14px] sm:text-[15px] px-6 sm:px-7 py-3 rounded-full transition-colors duration-250 cursor-pointer whitespace-nowrap"
        style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
      >
        Accept and close
      </button>
    </div>
  );
}
