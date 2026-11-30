import React from "react";
import { LANDING_CONTAINER_CLASS } from "../utils/formatters";

interface StatItem {
  value: string;
  label: string;
}

interface TrustItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const STATS: StatItem[] = [
  { value: "4", label: "campaign aktif" },
  { value: "4", label: "lapis verifikasi" },
  { value: "6", label: "tahap berbukti" },
  { value: "95%", label: "dana untuk penerima" },
];

const TRUST_ITEMS: TrustItem[] = [
  {
    title: "Dana terbuka",
    description: "5% operasional, 95% untuk penerima.",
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
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        />
      </svg>
    ),
  },
  {
    title: "Bukti tiap tahap",
    description: "Foto, nota, dan laporan di setiap perubahan status.",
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
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
  {
    title: "Izin PUB aktif",
    description: "Tayang setelah 4 lapis verifikasi lulus.",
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
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
];

export default function StatsAndTrustSection() {
  return (
    <section className="w-full">
      {/* Bagian Atas: Angka Ringkas (Latar Navy Penuh) */}
      <div className="w-full bg-[#013394] py-10 sm:py-14 text-white">
        <div className={LANDING_CONTAINER_CLASS}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/[0.08] border border-white/10 rounded-[18px] p-5 sm:p-6 flex flex-col justify-center"
              >
                <div className="text-[36px] sm:text-[40px] font-extrabold text-[#FEC028] leading-none tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-white/90 font-medium mt-2 leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bagian Bawah: Transparansi (3 Alasan Percaya) */}
      <div className="w-full bg-[#F7FAFE] py-12 sm:py-16">
        <div className={LANDING_CONTAINER_CLASS}>
          <span className="text-xs font-bold uppercase tracking-widest text-[#013394]">
            Transparansi
          </span>
          <h2 className="mt-2 text-[26px] sm:text-[36px] font-bold text-[#013394] leading-[1.2]">
            Kenapa kamu bisa percaya
          </h2>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
            {TRUST_ITEMS.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-[#D5E3F5] rounded-[18px] p-5 shadow-[0_4px_20px_-2px_rgba(1,51,148,0.04)] flex items-start gap-3.5 transition-colors hover:border-[#3DABFA]"
              >
                <div className="w-10 h-10 rounded-[12px] bg-[#013394] text-white flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div className="flex flex-col">
                  <h3 className="text-base font-bold text-[#013394]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#3A4B66] mt-1 leading-relaxed">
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
