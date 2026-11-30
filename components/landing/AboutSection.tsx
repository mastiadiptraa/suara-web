import React from "react";

export default function AboutSection() {
  const steps = [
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
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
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

  return (
    <section className="py-10 sm:py-14">
      <div className="flex flex-col gap-3">
        {/* Section Label */}
        <span className="text-xs font-bold uppercase tracking-widest text-[#013394]">
          Tentang SUARA
        </span>

        {/* Section Title */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#013394] leading-tight">
          Bukan hanya rumah yang hilang
        </h2>

        {/* Section Description */}
        <p className="text-base sm:text-lg text-[#3A4B66] leading-relaxed max-w-2xl mt-1 mb-4">
          Bagi pelaku usaha kecil, bencana juga berarti hilangnya sumber
          penghasilan. SUARA hadir supaya mereka mendapat kembali modal dan
          sarana untuk memulai usahanya.
        </p>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map((step) => (
            <div
              key={step.title}
              className="bg-white border border-[#D5E3F5] rounded-[22px] p-5 shadow-suara-card flex items-start gap-4 transition-all hover:border-[#3DABFA] hover:shadow-suara-sm"
            >
              <div className="w-10 h-10 rounded-full bg-[#013394] text-white flex items-center justify-center shrink-0">
                {step.icon}
              </div>
              <div className="flex flex-col">
                <h3 className="text-lg font-bold text-[#12233F]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#3A4B66] mt-1 leading-snug">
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

