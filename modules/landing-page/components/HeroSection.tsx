import React from "react";
import Link from "next/link";
import LandingAppBar from "@/modules/landing-page/components/LandingAppBar";

interface HeroSectionProps {
  isGuest: boolean;
  userName: string;
}

/**
 * Header & Hero Section persis mengikuti mo1-landing-page.html:
 * latar belakang pemandangan alam dengan gradasi biru gelap,
 * eyebrow dengan garis kuning, highlight pill kuning, CTA, dan trust-bar kaca di bawah.
 */
export default function HeroSection({ isGuest, userName }: HeroSectionProps) {
  return (
    <header className="hero-wrapper">
      <div className="lp-container">
        <LandingAppBar isGuest={isGuest} userName={userName} />

        <div className="hero-content">
          <div className="hero-eyebrow">
            Crowdfunding pemulihan usaha korban bencana
          </div>
          <h1 className="hero-title">
            Bantu usaha bangkit,
            <br />
            <span className="hero-highlight">lanjutkan kebaikan</span>
          </h1>
          <p className="hero-subtitle">
            Donasi Anda membantu para pelaku usaha yang terdampak bencana untuk
            memulai kembali usahanya dan membangun masa depan yang lebih baik.
          </p>
          <div className="hero-cta-group">
            <Link href="/campaign" className="lp-btn lp-btn-yellow">
              Donasi sekarang &rarr;
            </Link>
            <a href="#tentang" className="lp-btn lp-btn-outline-white">
              Pelajari lebih lanjut &rarr;
            </a>
          </div>
        </div>
      </div>

      <div className="lp-container">
        <div className="trust-bar">
          <div className="trust-item">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <span>Aman &amp; terpercaya</span>
          </div>
          <div className="trust-item">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>Bersama untuk bangkit</span>
          </div>
          <div className="trust-item">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span>Berdampak nyata</span>
          </div>
        </div>
      </div>
    </header>
  );
}
