import React from "react";
import { ABOUT_STEPS } from "@/modules/landing-page/data/landingData";
import type { StepItem } from "@/modules/landing-page/types";

function StepIcon({ icon }: { icon: StepItem["icon"] }) {
  if (icon === "heart") {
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
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    );
  }

  if (icon === "store") {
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
        <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
        <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
        <path d="M2 7h20" />
        <path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7" />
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
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

/**
 * Bagian Tentang SUARA: menjelaskan konteks pemulihan usaha terdampak bencana
 * dan tiga langkah utama: Donate, Recover, Continue.
 */
export default function AboutSection() {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-12 md:items-center md:gap-12 md:px-10">
        <div className="md:col-span-5">
          <p className="text-xs font-bold tracking-wider text-[#3DABFA] uppercase md:text-sm">
            TENTANG SUARA
          </p>
          <h2 className="mt-2 text-[26px] leading-[1.2] font-bold text-[#013394] md:text-[36px]">
            Bukan hanya rumah yang hilang
          </h2>
          <p className="mt-4 text-[17px] leading-[1.7] text-[#3A4B66]">
            Bagi pelaku usaha kecil, bencana juga berarti hilangnya sumber
            penghasilan. SUARA hadir supaya mereka mendapat kembali modal dan
            sarana untuk memulai usahanya.
          </p>
        </div>

        <div className="space-y-4 md:col-span-7">
          {ABOUT_STEPS.map((step) => (
            <div
              key={step.id}
              className="flex items-start gap-4 rounded-[18px] border border-[#D5E3F5] bg-[#F7FAFE] p-5 shadow-suara-card"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF3FC]">
                <StepIcon icon={step.icon} />
              </div>
              <div>
                <h3 className="text-[18px] font-bold text-[#12233F] md:text-[20px]">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#3A4B66] md:text-base">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
