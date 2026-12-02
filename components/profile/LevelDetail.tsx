"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";

export default function LevelDetail() {
  const { user, getLevelInfo } = useApp();
  const levelInfo = getLevelInfo(user.totalDonation);
  const [viewPublicProfile, setViewPublicProfile] = useState(false);

  const levels = [
    {
      name: "First Voice",
      range: "Rp1 – Rp100.000",
      min: 1,
      max: 100000,
      description: "Langkah pertama menyuarakan harapan.",
    },
    {
      name: "Kind Voice",
      range: "Rp100.001 – Rp350.000",
      min: 100001,
      max: 350000,
      description: "Kebaikan yang konsisten memulihkan usaha.",
    },
    {
      name: "Impact Voice",
      range: "Rp350.001 – Rp1.000.000",
      min: 350001,
      max: 1000000,
      description: "Dampak nyata yang terlihat langsung pada usaha penerima.",
    },
    {
      name: "Change Maker",
      range: "Rp1.000.001 – Rp5.000.000",
      min: 1000001,
      max: 5000000,
      description: "Penggerak perubahan besar bagi kebangkitan UMKM.",
      hasVoucher: true,
    },
    {
      name: "Impact Champion",
      range: "Rp5.000.001 – Rp9.999.999",
      min: 5000001,
      max: 9999999,
      description: "Juara kebaikan dengan komitmen berkelanjutan.",
      hasVoucher: true,
    },
    {
      name: "SUARA Legend",
      range: "≥ Rp10.000.000",
      min: 10000000,
      max: Infinity,
      description: "Pilar utama kepedulian. Mendapat mahkota profil & sertifikat digital.",
      hasCrown: true,
      hasVoucher: true,
    },
  ];

  return (
    <div className="w-full max-w-md md:max-w-4xl mx-auto min-h-dvh bg-[#F7FAFE] pb-28 text-[#12233F]">
      {/* App Bar */}
      <div className="sticky top-0 md:static z-30 bg-[#F7FAFE]/95 backdrop-blur-md px-4 py-3 border-b border-[#D5E3F5]/60 flex items-center justify-between">
        <Link
          href="/profil"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#013394] hover:bg-[#EAF3FC] px-2 py-1 rounded-full transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
          Kembali
        </Link>
        <h1 className="text-base font-bold text-[#12233F]">Level SUARA</h1>
        <button
          onClick={() => setViewPublicProfile(!viewPublicProfile)}
          className="text-xs font-semibold text-[#013394]"
        >
          {viewPublicProfile ? "Detail" : "Publik"}
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* VIEW 1: PREVIEW PROFIL PUBLIK (Screen 7 di MO11) */}
        {viewPublicProfile ? (
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-[#D5E3F5] text-center space-y-3 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-[#013394] text-white flex items-center justify-center mx-auto text-xl font-bold shadow-md">
                ★
              </div>
              <div>
                <h2 className="text-base font-bold text-[#12233F]">Sari W.</h2>
                <div className="inline-block mt-1 px-3 py-1 bg-sky-50 text-[#013394] font-bold text-xs rounded-full border border-sky-200">
                  {levelInfo.levelName}
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-500 leading-relaxed flex items-start gap-2">
              <span className="text-[#013394] text-base leading-none">ⓘ</span>
              <span>
                Yang tampil ke publik hanya level. Nominal donasi dan peringkat kamu tidak pernah
                ditampilkan untuk menjaga privasi donatur.
              </span>
            </div>
          </div>
        ) : (
          /* VIEW 2: DAFTAR LEVEL & DETAIL */
          <div className="space-y-4">
            {/* Current Level Card */}
            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-2 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-slate-400 font-medium">Level Kamu Saat Ini</div>
                  <div className="text-base font-black text-[#013394]">{levelInfo.levelName}</div>
                </div>
                <div className="w-9 h-9 rounded-full bg-[#013394] text-[#FEC028] flex items-center justify-center font-bold">
                  ★
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Levelmu naik otomatis dari total donasi yang sudah berhasil.
              </p>
            </div>

            {/* All Levels List */}
            <div className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#3A4B66] px-1">
                Tingkatan Level
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {levels.map((lvl) => {
                const isCurrent = levelInfo.levelName === lvl.name;
                return (
                  <div
                    key={lvl.name}
                    className={`bg-white p-4 rounded-2xl border transition-all ${
                      isCurrent
                        ? "border-[#013394] ring-2 ring-blue-100 shadow-sm"
                        : "border-[#D5E3F5]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                            isCurrent
                              ? "bg-[#013394] text-white"
                              : "bg-slate-100 text-slate-400"
                          }`}
                        >
                          {lvl.hasCrown ? "👑" : "★"}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-[#12233F]">{lvl.name}</div>
                          <div className="text-xs text-slate-500">{lvl.range}</div>
                        </div>
                      </div>

                      {isCurrent && (
                        <span className="text-[10px] font-black bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                          Levelmu
                        </span>
                      )}
                    </div>

                    <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                      {lvl.description}
                    </p>

                    {lvl.hasVoucher && (
                      <div className="mt-2 text-[10px] font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md inline-block">
                        🎁 Berhak mendapat Voucher Mitra
                      </div>
                    )}
                  </div>
                );
              })}
              </div>
            </div>

            {/* Refund & Level Calculation Note */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-500 leading-relaxed space-y-1">
              <div className="font-semibold text-slate-700 flex items-center gap-1.5">
                <span>ⓘ</span>
                <span>Ketentuan Perhitungan Level</span>
              </div>
              <p>
                Level dihitung dari total donasi berhasil, dikurangi donasi yang direfund. Jika terjadi
                refund, level akan otomatis disesuaikan dengan total donasi bersih.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
