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
        className="h-5 w-5 text-[#013394]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    );
  }

  if (icon === "wallet") {
    return (
      <svg
        className="h-5 w-5 text-[#013394]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
        <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
      </svg>
    );
  }

  return (
    <svg
      className="h-5 w-5 text-[#013394]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 3v18h18" />
      <path d="M18 17V9" />
      <path d="M13 17V5" />
      <path d="M8 17v-3" />
    </svg>
  );
}

/**
 * Menampilkan tiga fitur utama platform SUARA:
 * Jelajahi Campaign, Donasi, dan Impact Tracker.
 */
export default function FeatureListSection({
  onFeatureClick,
}: FeatureListSectionProps) {
  return (
    <section className="bg-[#F7FAFE] py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        <p className="text-xs font-bold tracking-wider text-[#3DABFA] uppercase md:text-sm">
          FITUR UTAMA
        </p>
        <h2 className="mt-2 text-[26px] leading-[1.2] font-bold text-[#013394] md:text-[36px]">
          Semua yang kamu perlukan untuk berbagi
        </h2>

        <div className="mt-6 grid gap-4 md:mt-8 md:grid-cols-3 md:gap-6">
          {MAIN_FEATURES.map((feature) => (
            <button
              key={feature.id}
              type="button"
              onClick={() => onFeatureClick(feature)}
              className="flex items-start gap-4 rounded-[18px] border border-[#D5E3F5] bg-white p-5 text-left shadow-suara-card transition-all hover:border-[#3DABFA] hover:shadow-suara-sm"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3FC]">
                <FeatureIcon icon={feature.icon} />
              </div>
              <div>
                <h3 className="text-[18px] font-bold text-[#12233F]">
                  {feature.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#3A4B66]">
                  {feature.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
