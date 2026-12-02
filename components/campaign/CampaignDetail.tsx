"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function CampaignDetail({ id }: { id: string }) {
  const router = useRouter();
  const { campaigns, user } = useApp();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const campaign = campaigns.find((c) => c.id === id) || campaigns[0];

  const isTargetReached = campaign.collectedAmount >= campaign.targetAmount;
  const isEnded = campaign.isEnded || false;
  const progress = Math.min(
    100,
    Math.round((campaign.collectedAmount / campaign.targetAmount) * 100)
  );

  const handleDonateClick = () => {
    if (!user.isLoggedIn) {
      setShowAuthModal(true);
      return;
    }
    router.push(`/donasi/${campaign.id}`);
  };

  return (
    <div className="w-full max-w-md md:max-w-4xl mx-auto min-h-dvh bg-[#F7FAFE] pb-28 md:pb-12 text-[#12233F]">
      {/* App Bar */}
      <div className="sticky top-0 z-30 bg-[#F7FAFE]/95 backdrop-blur-md px-4 py-3 border-b border-[#D5E3F5]/60 flex items-center justify-between">
        <Link
          href="/campaign"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#013394] hover:bg-[#EAF3FC] px-2.5 py-1.5 rounded-full transition-colors"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Detail Campaign
        </Link>
      </div>

      <div className="md:grid md:grid-cols-12 md:gap-6 md:px-4 md:pt-5 items-start">
        {/* Left column: Image + Story */}
        <div className="md:col-span-7 space-y-4">
          <div className="relative w-full h-56 sm:h-64 md:h-80 md:rounded-3xl overflow-hidden bg-slate-200">
            <Image
              src={campaign.image}
              alt={campaign.title}
              fill
              sizes="(max-width: 768px) 100vw, 560px"
              className="object-cover"
              loading="eager"
            />
          </div>

          <div className="px-4 md:px-0 space-y-4">
            {/* Mobile Title Header */}
            <div className="space-y-1.5 md:hidden">
              <div className="flex items-center flex-wrap gap-2">
                <span className="text-[11px] font-bold text-[#013394] bg-[#EAF3FC] px-2.5 py-0.5 rounded-full">
                  {campaign.category}
                </span>
                <span className="text-xs text-slate-500">
                  {campaign.location}
                </span>
              </div>
              <h1 className="text-xl font-black text-[#12233F] leading-tight">
                {campaign.title}
              </h1>

              {isTargetReached && (
                <span className="inline-block text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full mt-1">
                  Target tercapai
                </span>
              )}
              {isEnded && (
                <span className="inline-block text-xs font-bold text-rose-700 bg-rose-100 px-2.5 py-0.5 rounded-full mt-1">
                  Campaign berakhir
                </span>
              )}
            </div>

            {/* Condition & Needs */}
            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-3">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#013394]">
                  Kondisi Usaha
                </h2>
                <p className="text-xs sm:text-sm text-[#3A4B66] leading-relaxed mt-1">
                  {campaign.businessCondition}
                </p>
              </div>
              <div className="h-[1px] bg-slate-100" />
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#013394]">
                  Kebutuhan Dana
                </h2>
                <p className="text-xs sm:text-sm text-[#3A4B66] leading-relaxed mt-1">
                  {campaign.fundNeeds}
                </p>
              </div>
            </div>

            {/* Impact Tracker Teaser */}
            <Link
              href={`/impact-tracker/${campaign.id}`}
              className="p-3.5 bg-gradient-to-r from-[#EAF3FC] to-blue-50 border border-[#3DABFA]/40 rounded-2xl text-xs text-[#013394] font-semibold flex items-center justify-between gap-2 hover:shadow-sm transition-shadow"
            >
              <span className="flex items-center gap-2 min-w-0">
                <svg
                  className="w-4 h-4 text-[#013394] shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
                <span className="truncate">
                  Pantau Penyaluran Dana di Impact Tracker
                </span>
              </span>
              <span className="shrink-0">→</span>
            </Link>
          </div>
        </div>

        {/* Right column: Summary Card + Desktop CTA */}
        <div className="md:col-span-5 px-4 md:px-0 mt-4 md:mt-0 space-y-4 md:sticky md:top-20">
          {/* Desktop Title Header */}
          <div className="hidden md:block space-y-1.5">
            <div className="flex items-center flex-wrap gap-2">
              <span className="text-[11px] font-bold text-[#013394] bg-[#EAF3FC] px-2.5 py-0.5 rounded-full">
                {campaign.category}
              </span>
              <span className="text-xs text-slate-500">{campaign.location}</span>
            </div>
            <h1 className="text-2xl font-black text-[#12233F] leading-tight">
              {campaign.title}
            </h1>
            {isTargetReached && (
              <span className="inline-block text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                Target tercapai
              </span>
            )}
            {isEnded && (
              <span className="inline-block text-xs font-bold text-rose-700 bg-rose-100 px-2.5 py-0.5 rounded-full">
                Campaign berakhir
              </span>
            )}
          </div>

          {/* Funding Stats */}
          <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-2.5 shadow-sm">
            <div className="flex justify-between items-baseline gap-3 flex-wrap">
              <div>
                <div className="text-[11px] text-slate-500 font-medium">
                  Terkumpul
                </div>
                <div className="text-lg font-black text-[#013394]">
                  Rp{campaign.collectedAmount.toLocaleString("id-ID")}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-slate-500 font-medium">
                  Target
                </div>
                <div className="text-sm font-bold text-slate-700">
                  Rp{campaign.targetAmount.toLocaleString("id-ID")}
                </div>
              </div>
            </div>

            <div className="w-full bg-[#EAF3FC] h-2.5 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isTargetReached ? "bg-emerald-600" : "bg-[#013394]"
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex justify-between items-center text-xs text-slate-500 font-medium pt-0.5">
              <span>{progress}% tercapai</span>
              <span>{campaign.daysLeft} hari lagi</span>
            </div>

            {/* Desktop Donate CTA */}
            <div className="hidden md:block pt-2">
              {isTargetReached || isEnded ? (
                <div className="space-y-2">
                  <button
                    disabled
                    className="w-full py-3.5 bg-slate-200 text-slate-400 font-bold rounded-full text-sm cursor-not-allowed"
                  >
                    Donasi Ditutup
                  </button>
                  <Link
                    href="/campaign"
                    className="block text-center text-xs font-semibold text-[#013394] hover:underline"
                  >
                    Lihat campaign lain
                  </Link>
                </div>
              ) : (
                <button
                  onClick={handleDonateClick}
                  className="w-full py-3.5 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-sm shadow-lg shadow-blue-900/20 active:scale-[0.99] transition-all"
                >
                  Donasi Sekarang
                </button>
              )}
            </div>
          </div>

          {/* Beneficiary Profile Card */}
          <div className="bg-white p-3.5 rounded-2xl border border-[#D5E3F5] flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#EAF3FC] text-[#013394] flex items-center justify-center shrink-0">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-[#12233F] truncate">
                {campaign.ownerName}
              </div>
              <div className="text-[11px] text-slate-500">
                {campaign.ownerRole}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Mobile Bottom CTA Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#D5E3F5] pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] px-4">
        <div className="max-w-md mx-auto flex flex-col gap-2">
          {isTargetReached || isEnded ? (
            <div className="space-y-2">
              <button
                disabled
                className="w-full py-3.5 bg-slate-200 text-slate-400 font-bold rounded-full text-sm cursor-not-allowed"
              >
                Donasi Ditutup
              </button>
              <Link
                href="/campaign"
                className="block text-center text-xs font-semibold text-[#013394] hover:underline"
              >
                Lihat campaign lain
              </Link>
            </div>
          ) : (
            <button
              onClick={handleDonateClick}
              className="w-full py-3.5 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-sm shadow-lg shadow-blue-900/20 active:scale-[0.99] transition-all"
            >
              Donasi Sekarang
            </button>
          )}
        </div>
      </div>

      {/* Guest Auth Sheet */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-4 max-h-[85dvh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-[#EAF3FC] text-[#013394] mx-auto flex items-center justify-center">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-[#12233F]">
                Masuk untuk berdonasi
              </h2>
              <p className="text-xs text-[#3A4B66] leading-relaxed">
                Masuk atau daftar agar donasi dan dampaknya tercatat di akunmu.
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              <Link
                href="/masuk?from=donasi"
                className="w-full block py-3 bg-[#013394] text-white text-center font-bold rounded-full text-sm shadow-md"
              >
                Masuk
              </Link>
              <Link
                href="/daftar?from=donasi"
                className="w-full block py-3 border-2 border-[#013394] text-[#013394] text-center font-bold rounded-full text-sm"
              >
                Daftar
              </Link>
              <button
                onClick={() => setShowAuthModal(false)}
                className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-slate-800"
              >
                Nanti saja
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
