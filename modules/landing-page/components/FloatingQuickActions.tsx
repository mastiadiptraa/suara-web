"use client";

import React, { useEffect, useState } from "react";

const WHATSAPP_URL = "https://wa.me/6285888641272";
const SCROLL_THRESHOLD_PX = 300;

/**
 * Tombol navigasi cepat melayang di pojok kanan bawah Landing Page:
 * - Icon WhatsApp dengan animasi denyut halus & hover zoom (buka tab baru).
 * - Tombol Back to Top yang fade-in saat scroll melewati 300px.
 */
export default function FloatingQuickActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setShowBackToTop(window.scrollY > SCROLL_THRESHOLD_PX);
    };

    const initTimer = setTimeout(updateVisibility, 0);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });

    return () => {
      clearTimeout(initTimer);
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className="lp-floating-actions"
      aria-label="Navigasi cepat dan kontak WhatsApp"
    >
      {/* Floating WhatsApp Button (tepat di atas tombol Back to Top) */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="lp-fab lp-fab-whatsapp"
        aria-label="Hubungi admin SUARA via WhatsApp +62 858-8864-1272"
        title="Chat WhatsApp Admin SUARA (+62 858-8864-1272)"
      >
        <span className="lp-fab-tooltip" aria-hidden="true">
          Chat WhatsApp
        </span>
        <svg
          width="26"
          height="26"
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.01 3.2C9.04 3.2 3.38 8.85 3.38 15.82c0 2.49.73 4.82 1.98 6.79L3.2 28.8l6.37-2.09a12.57 12.57 0 0 0 6.44 1.77h.01c6.97 0 12.63-5.65 12.63-12.62 0-3.37-1.31-6.54-3.7-8.92a12.54 12.54 0 0 0-8.94-3.74Zm7.36 17.95c-.31.88-1.8 1.68-2.49 1.78-.63.1-1.43.14-2.31-.14-.53-.17-1.22-.4-2.1-.78-3.7-1.6-6.11-5.35-6.3-5.6-.18-.25-1.5-2-1.5-3.82 0-1.81.95-2.7 1.29-3.07.34-.37.74-.46.98-.46.25 0 .49.01.71.02.23.01.54-.09.84.64.31.75 1.05 2.57 1.14 2.75.09.19.15.4.03.65-.12.25-.18.4-.37.62-.18.21-.39.48-.55.64-.18.18-.38.38-.16.75.21.37.96 1.59 2.07 2.57 1.42 1.26 2.62 1.65 2.99 1.84.37.18.59.15.8-.09.22-.25.92-1.08 1.17-1.45.24-.37.49-.31.83-.18.34.12 2.15 1.01 2.52 1.2.37.18.61.28.7.43.09.16.09.9-.22 1.78Z" />
        </svg>
      </a>

      {/* Floating Back to Top Button (fade-in halus saat scroll > 300px) */}
      <button
        type="button"
        onClick={handleBackToTop}
        className={`lp-fab lp-fab-top ${showBackToTop ? "is-visible" : ""}`}
        aria-label="Kembali ke atas"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        title="Kembali ke atas"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>
    </div>
  );
}
