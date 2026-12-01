import React from "react";
import {
  PLATFORM_STATS,
  TRUST_ITEMS,
} from "@/modules/landing-page/data/landingData";
import type { TrustItem } from "@/modules/landing-page/types";

function TrustIcon({ icon }: { icon: TrustItem["icon"] }) {
  if (icon === "eye") {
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
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }

  if (icon === "file-check") {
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
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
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
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

/**
 * Section Angka & Transparansi persis mengikuti mo1-landing-page.html.
 */
export default function StatsTrustSection() {
  return (
    <section
      id="transparansi"
      className="section-transparansi"
      aria-label="Angka dan transparansi"
    >
      <div className="stats-banner">
        <div className="lp-container">
          <div className="stats-grid">
            {PLATFORM_STATS.map((stat) => (
              <div key={stat.id} className="stat-box">
                <div className="stat-number">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="lp-container">
        <div className="trust-cards-header">
          <h2 className="section-title-blue">Kenapa kamu bisa percaya</h2>
        </div>

        <div className="trust-cards-grid">
          {TRUST_ITEMS.map((item) => (
            <div key={item.id} className="trust-card">
              <div className="trust-card-content">
                <div className="icon-square-teal">
                  <TrustIcon icon={item.icon} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
