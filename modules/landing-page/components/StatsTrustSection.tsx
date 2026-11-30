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
        className="h-5 w-5 text-[#013394]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }

  if (icon === "file-check") {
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
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
        <path d="m9 15 2 2 4-4" />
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
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

/**
 * Bagian Angka & Transparansi: menampilkan 4 statistik ringkas platform
 * pada panel navy (#013394) dan 3 pilar kepercayaan pada latar terang (#F7FAFE).
 */
export default function StatsTrustSection() {
  return (
    <section aria-label="Angka dan transparansi">
      {/* Stats Grid */}
      <div className="bg-[#013394] py-10 text-white md:py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 md:grid-cols-4 md:gap-6 md:px-10">
          {PLATFORM_STATS.map((stat) => (
            <div
              key={stat.id}
              className="rounded-[20px] border border-white/15 bg-white/10 p-5 backdrop-blur-sm md:p-6"
            >
              <p className="text-[36px] leading-none font-extrabold text-white md:text-[40px]">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-medium text-[#EAF2FF] md:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Trust List */}
      <div className="bg-[#F7FAFE] py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-10">
          <p className="text-xs font-bold tracking-wider text-[#3DABFA] uppercase md:text-sm">
            TRANSPARANSI
          </p>
          <h2 className="mt-2 text-[26px] leading-[1.2] font-bold text-[#013394] md:text-[36px]">
            Kenapa kamu bisa percaya
          </h2>

          <div className="mt-6 grid gap-4 md:mt-8 md:grid-cols-3 md:gap-6">
            {TRUST_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-4 rounded-[18px] border border-[#D5E3F5] bg-white p-5 shadow-suara-card"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF3FC]">
                  <TrustIcon icon={item.icon} />
                </div>
                <div>
                  <h3 className="text-[18px] font-bold text-[#12233F]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#3A4B66]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
