"use client";

import React, { useState } from "react";
import Link from "next/link";
import AuthModal from "./AuthModal";

export default function FeatureList() {
  const [authModalConfig, setAuthModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
  }>({
    isOpen: false,
    title: "",
    description: "",
  });

  const handleOpenAuth = (title: string, description: string) => {
    setAuthModalConfig({
      isOpen: true,
      title,
      description,
    });
  };

  const closeAuthModal = () => {
    setAuthModalConfig((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <section className="py-8 sm:py-12">
      <div className="flex flex-col gap-3">
        {/* Label */}
        <span className="text-xs font-bold uppercase tracking-widest text-[#013394]">
          Fitur Utama
        </span>

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-bold text-[#013394] leading-tight">
          Semua yang kamu perlukan untuk berbagi
        </h2>

        {/* Feature Cards List */}
        <div className="space-y-3.5 mt-2">
          {/* Feature 1: Jelajahi Campaign */}
          <Link
            href="/campaign"
            className="group block bg-white border border-[#D5E3F5] rounded-[22px] p-5 shadow-suara-card transition-all hover:border-[#3DABFA] hover:shadow-suara-sm active:scale-[0.99]"
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#3DABFA] text-[#12233F] flex items-center justify-center shrink-0 shadow-sm">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <div className="flex flex-col flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-base sm:text-lg font-bold text-[#12233F] group-hover:text-[#013394] transition-colors">
                    Jelajahi Campaign
                  </h3>
                  <svg
                    className="w-4 h-4 text-[#3A4B66] group-hover:text-[#013394] group-hover:translate-x-1 transition-all"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
                <p className="text-sm text-[#3A4B66] mt-1">
                  Cari usaha berdasarkan jenis dan wilayah.
                </p>
              </div>
            </div>
          </Link>

          {/* Feature 2: Donasi */}
          <button
            type="button"
            onClick={() =>
              handleOpenAuth(
                "Masuk dulu untuk berdonasi",
                "Pilih nominal donasi, setujui transparansi Siklus Dana 5/95, dan bayar aman dengan QRIS atau e-wallet."
              )
            }
            className="group w-full text-left bg-white border border-[#D5E3F5] rounded-[22px] p-5 shadow-suara-card transition-all hover:border-[#3DABFA] hover:shadow-suara-sm active:scale-[0.99]"
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#3DABFA] text-[#12233F] flex items-center justify-center shrink-0 shadow-sm">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                  />
                </svg>
              </div>
              <div className="flex flex-col flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-base sm:text-lg font-bold text-[#12233F] group-hover:text-[#013394] transition-colors">
                    Donasi
                  </h3>
                  <svg
                    className="w-4 h-4 text-[#3A4B66] group-hover:text-[#013394] group-hover:translate-x-1 transition-all"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
                <p className="text-sm text-[#3A4B66] mt-1">
                  Pilih nominal, setujui, bayar dengan QRIS atau e-wallet.
                </p>
              </div>
            </div>
          </button>

          {/* Feature 3: Impact Tracker */}
          <button
            type="button"
            onClick={() =>
              handleOpenAuth(
                "Pantau dengan Impact Tracker",
                "Masuk untuk memantau perjalanan usaha dari Terdampak hingga Pulih dengan bukti foto, nota, dan laporan di setiap tahap."
              )
            }
            className="group w-full text-left bg-white border border-[#D5E3F5] rounded-[22px] p-5 shadow-suara-card transition-all hover:border-[#3DABFA] hover:shadow-suara-sm active:scale-[0.99]"
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#3DABFA] text-[#12233F] flex items-center justify-center shrink-0 shadow-sm">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <div className="flex flex-col flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-base sm:text-lg font-bold text-[#12233F] group-hover:text-[#013394] transition-colors">
                    Impact Tracker
                  </h3>
                  <svg
                    className="w-4 h-4 text-[#3A4B66] group-hover:text-[#013394] group-hover:translate-x-1 transition-all"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
                <p className="text-sm text-[#3A4B66] mt-1">
                  Pantau enam tahap pemulihan, lengkap dengan bukti.
                </p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Guest Auth Sheet / Modal */}
      <AuthModal
        isOpen={authModalConfig.isOpen}
        onClose={closeAuthModal}
        title={authModalConfig.title}
        description={authModalConfig.description}
      />
    </section>
  );
}

