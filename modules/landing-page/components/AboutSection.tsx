import React from "react";
import { ABOUT_STEPS } from "@/modules/landing-page/data/landingData";
import type { StepItem } from "@/modules/landing-page/types";

function StepIcon({ icon }: { icon: StepItem["icon"] }) {
  if (icon === "heart") {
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
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    );
  }

  if (icon === "store") {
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
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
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
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

/**
 * Section Tentang SUARA persis mengikuti mo1-landing-page.html.
 */
export default function AboutSection() {
  return (
    <section id="tentang" className="section-tentang">
      <div className="lp-container">
        <div className="tentang-header">
          <h2 className="section-title-blue">
            Bukan hanya rumah
            <br />
            yang hilang
          </h2>
          <p className="tentang-desc">
            Bagi pelaku usaha kecil, bencana juga berarti hilangnya sumber
            penghasilan. SUARA hadir supaya mereka mendapat kembali modal dan
            sarana untuk memulai usahanya.
          </p>
        </div>

        <div className="steps-grid">
          {ABOUT_STEPS.map((step, index) => (
            <div key={step.id} className="step-card">
              <div className="step-card-top">
                <div className="icon-circle-blue">
                  <StepIcon icon={step.icon} />
                </div>
                <span className="step-label">Langkah {index + 1}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
