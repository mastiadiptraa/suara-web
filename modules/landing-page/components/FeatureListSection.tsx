"use client";

import React from "react";
import { MAIN_FEATURES } from "@/modules/landing-page/data/landingData";
import type { FeatureItem } from "@/modules/landing-page/types";

interface FeatureListSectionProps {
  onFeatureClick: (feature: FeatureItem) => void;
}

function FeatureIcon({ icon }: { icon: FeatureItem["icon"] }) {
  if (icon === "search") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    );
  }

  if (icon === "wallet") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    );
  }

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}

function FeatureWidget({ id }: { id: FeatureItem["id"] }) {
  if (id === "jelajahi") {
    return (
      <div className="fitur-widget">
        <div className="chip-row">
          <span className="chip chip-active">Warung</span>
          <span className="chip">Perikanan</span>
        </div>
        <div className="chip-row">
          <span className="chip">Aceh</span>
          <span className="chip">Jawa Tengah</span>
        </div>
      </div>
    );
  }

  if (id === "donasi") {
    return (
      <div className="fitur-widget">
        <div className="chip-row">
          <span className="chip">Rp25.000</span>
          <span className="chip chip-active">Rp50.000</span>
        </div>
        <div className="qris-btn-mini">Bayar dengan QRIS</div>
      </div>
    );
  }

  return (
    <div className="fitur-widget">
      <div className="tracker-list">
        <div className="tracker-item">
          <span className="dot-done" />
          <span>Dana tersalur</span>
        </div>
        <div className="tracker-item">
          <span className="dot-done" />
          <span>Modal dibeli</span>
        </div>
        <div className="tracker-item pending">
          <span className="dot-pending" />
          <span>Usaha dibuka kembali</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Section Fitur Utama persis mengikuti mo1-landing-page.html.
 */
export default function FeatureListSection({
  onFeatureClick,
}: FeatureListSectionProps) {
  return (
    <section id="fitur" className="section-fitur">
      <div className="lp-container">
        <div className="fitur-header">
          <h2 className="section-title-blue">
            Semua yang kamu perlukan
            <br />
            untuk berbagi
          </h2>
        </div>

        <div className="fitur-grid">
          {MAIN_FEATURES.map((feature) => (
            <button
              key={feature.id}
              type="button"
              onClick={() => onFeatureClick(feature)}
              className="fitur-card"
            >
              <div className="fitur-top">
                <div className="icon-square-blue">
                  <FeatureIcon icon={feature.icon} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>

              <FeatureWidget id={feature.id} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
