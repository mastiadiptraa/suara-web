import React from "react";
import { LANDING_CONTAINER_CLASS } from "../utils/formatters";

interface StepItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const STEPS: StepItem[] = [
  {
    title: "Donate",
    description: "Pilih usaha yang ingin kamu dukung, lalu berdonasi.",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
  },
  {
    title: "Recover",
    description: "Dana dipakai untuk modal dan kebutuhan pemulihan.",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 10l1.5-4.5A2 2 0 016.4 4h11.2a2 2 0 011.9 1.5L21 10M4 10h16v9a1 1 0 01-1 1H5a1 1 0 01-1-1v-9zm5 5h6"
        />
      </svg>
    ),
  },
  {
    title: "Continue",
    description: "Usaha berjalan lagi dan kebaikan terus berlanjut.",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
        />
      </svg>
    ),
  },
];

export default function AboutSection() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 lg:py-20">
      <div
        className={`${LANDING_CONTAINER_CLASS} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center`}
      >
        {/* Kiri: Penjelasan Tentang SUARA */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <span className="text-xs font-bold uppercase tracking-widest text-[#013394]">
            Tentang SUARA
          </span>
          <h2 className="mt-2 text-[26px] sm:text-[36px] font-bold text-[#013394] leading-[1.2]">
            Bukan hanya rumah yang hilang
          </h2>
          <p className="mt-3 text-[16px] sm:text-[17px] text-[#3A4B66] leading-[1.7]">
            Bagi pelaku usaha kecil, bencana juga berarti hilangnya sumber
            penghasilan. SUARA hadir supaya mereka mendapat kembali modal dan
            sarana untuk memulai usahanya.
          </p>
        </div>

        {/* Kanan: 3 Kartu Langkah (Donate, Recover, Continue) */}
        <div className="lg:col-span-7 flex flex-col gap-3.5">
          {STEPS.map((step) => (
            <div
              key={step.title}
              className="bg-[#F7FAFE] border border-[#D5E3F5] rounded-[18px] p-4 sm:p-5 flex items-start gap-4 transition-colors hover:border-[#3DABFA]"
            >
              <div className="w-11 h-11 rounded-[14px] bg-[#013394] text-white flex items-center justify-center shrink-0">
                {step.icon}
              </div>
              <div className="flex flex-col">
                <h3 className="text-base sm:text-lg font-bold text-[#013394]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#3A4B66] mt-0.5 leading-relaxed">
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
