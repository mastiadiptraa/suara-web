"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { LANDING_CONTAINER_CLASS } from "../utils/formatters";
import AuthSheet from "./AuthSheet";

export default function FeatureList() {
  const router = useRouter();
  const { user } = useApp();
  const [sheetOpen, setSheetOpen] = useState(false);

  const handleProtectedFeature = (targetPath: string) => {
    if (user.isLoggedIn) {
      router.push(targetPath);
      return;
    }
    setSheetOpen(true);
  };

  return (
    <section className="w-full bg-[#F7FAFE] py-12 sm:py-16">
      <div className={LANDING_CONTAINER_CLASS}>
        <span className="text-xs font-bold uppercase tracking-widest text-[#013394]">
          Fitur Utama
        </span>
        <h2 className="mt-2 text-[26px] sm:text-[36px] font-bold text-[#013394] leading-[1.2] max-w-xl">
          Semua yang kamu perlukan untuk berbagi
        </h2>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* 1. Jelajahi Campaign */}
          <Link
            href="/campaign"
            className="bg-white border border-[#D5E3F5] rounded-[18px] p-5 shadow-[0_4px_20px_-2px_rgba(1,51,148,0.04)] hover:border-[#3DABFA] transition-colors flex items-start gap-3.5 text-left"
          >
            <div className="w-11 h-11 rounded-[14px] bg-[#3DABFA] text-[#12233F] flex items-center justify-center shrink-0">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <h3 className="text-base font-bold text-[#013394]">
                Jelajahi Campaign
              </h3>
              <p className="text-sm text-[#3A4B66] mt-1 leading-relaxed">
                Cari usaha berdasarkan jenis dan wilayah.
              </p>
            </div>
          </Link>

          {/* 2. Donasi */}
          <button
            type="button"
            onClick={() => handleProtectedFeature("/campaign")}
            className="w-full bg-white border border-[#D5E3F5] rounded-[18px] p-5 shadow-[0_4px_20px_-2px_rgba(1,51,148,0.04)] hover:border-[#3DABFA] transition-colors flex items-start gap-3.5 text-left cursor-pointer"
          >
            <div className="w-11 h-11 rounded-[14px] bg-[#3DABFA] text-[#12233F] flex items-center justify-center shrink-0">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <h3 className="text-base font-bold text-[#013394]">Donasi</h3>
              <p className="text-sm text-[#3A4B66] mt-1 leading-relaxed">
                Pilih nominal, setujui, bayar dengan QRIS atau e-wallet.
              </p>
            </div>
          </button>

          {/* 3. Impact Tracker */}
          <button
            type="button"
            onClick={() => handleProtectedFeature("/impact-tracker")}
            className="w-full bg-white border border-[#D5E3F5] rounded-[18px] p-5 shadow-[0_4px_20px_-2px_rgba(1,51,148,0.04)] hover:border-[#3DABFA] transition-colors flex items-start gap-3.5 text-left cursor-pointer"
          >
            <div className="w-11 h-11 rounded-[14px] bg-[#3DABFA] text-[#12233F] flex items-center justify-center shrink-0">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <h3 className="text-base font-bold text-[#013394]">
                Impact Tracker
              </h3>
              <p className="text-sm text-[#3A4B66] mt-1 leading-relaxed">
                Pantau enam tahap pemulihan, lengkap dengan bukti.
              </p>
            </div>
          </button>
        </div>
      </div>

      <AuthSheet isOpen={sheetOpen} onClose={() => setSheetOpen(false)} />
    </section>
  );
}
