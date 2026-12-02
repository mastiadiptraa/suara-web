"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function DonationConfirmation({
  campaignId,
  txId,
  amount,
  method,
}: {
  campaignId: string;
  txId?: string;
  amount?: number;
  method?: string;
}) {
  const router = useRouter();
  const { campaigns, donations, user, getLevelInfo } = useApp();
  const campaign = campaigns.find((c) => c.id === campaignId) || campaigns[0];

  const donation =
    donations.find((d) => d.id === txId) ||
    donations[0] || {
      id: txId || "SUARA-20261105-0048",
      campaignId: campaign.id,
      campaignTitle: campaign.title,
      campaignImage: campaign.image,
      amount: amount || 50000,
      method: (method as "QRIS" | "E-wallet" | "Virtual account") || "QRIS",
      date: "Hari ini, baru saja",
      status: "Berhasil" as const,
    };

  const [activeTab, setActiveTab] = useState<"konfirmasi" | "progres" | "tandaTerima">("konfirmasi");
  const [showLevelUpModal, setShowLevelUpModal] = useState(false);

  const levelInfo = getLevelInfo(user.totalDonation);
  const progress = Math.min(100, Math.round((campaign.collectedAmount / campaign.targetAmount) * 100));

  return (
    <div className="w-full max-w-md md:max-w-lg mx-auto min-h-dvh bg-[#F7FAFE] pb-24 text-[#12233F]">
      {/* App Bar */}
      <div className="sticky top-0 z-30 bg-[#F7FAFE]/95 backdrop-blur-md px-4 py-3 border-b border-[#D5E3F5]/60 flex items-center justify-between">
        <h1 className="text-base font-bold text-[#12233F]">
          {activeTab === "tandaTerima" ? "Tanda terima donasi" : "Konfirmasi Donasi"}
        </h1>
        {activeTab === "tandaTerima" && (
          <button
            onClick={() => setActiveTab("konfirmasi")}
            className="text-xs font-semibold text-[#013394]"
          >
            Kembali
          </button>
        )}
      </div>

      <div className="p-4 space-y-4">
        {/* Toggle subviews for wireframe testing */}
        <div className="flex bg-slate-200/60 p-1 rounded-xl text-xs font-semibold">
          <button
            onClick={() => setActiveTab("konfirmasi")}
            className={`flex-1 py-1.5 rounded-lg transition-all ${
              activeTab === "konfirmasi" ? "bg-white text-[#013394] shadow-sm" : "text-slate-600"
            }`}
          >
            Konfirmasi
          </button>
          <button
            onClick={() => setActiveTab("progres")}
            className={`flex-1 py-1.5 rounded-lg transition-all ${
              activeTab === "progres" ? "bg-white text-[#013394] shadow-sm" : "text-slate-600"
            }`}
          >
            Progres
          </button>
          <button
            onClick={() => setActiveTab("tandaTerima")}
            className={`flex-1 py-1.5 rounded-lg transition-all ${
              activeTab === "tandaTerima" ? "bg-white text-[#013394] shadow-sm" : "text-slate-600"
            }`}
          >
            Tanda Terima
          </button>
        </div>

        {/* 1. VIEW: KONFIRMASI UTAMA */}
        {activeTab === "konfirmasi" && (
          <div className="space-y-4">
            <div className="text-center py-2 space-y-1">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-xl font-black text-[#12233F]">Donasimu tercatat</h2>
              <p className="text-xs text-[#3A4B66]">
                Terima kasih sudah membantu {campaign.title} bangkit.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-3 shadow-sm text-xs">
              <div className="flex justify-between items-center gap-3 py-1 border-b border-slate-100">
                <span className="text-slate-400 shrink-0">ID transaksi</span>
                <span className="font-mono font-bold text-[#12233F] text-right break-all">{donation.id}</span>
              </div>
              <div className="flex justify-between items-center gap-3 py-1 border-b border-slate-100">
                <span className="text-slate-400 shrink-0">Campaign</span>
                <span className="font-bold text-[#12233F] text-right min-w-0 truncate">
                  {donation.campaignTitle}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-100">
                <span className="text-slate-400">Nominal</span>
                <span className="font-black text-[#013394] text-sm">
                  Rp{donation.amount.toLocaleString("id-ID")}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-100">
                <span className="text-slate-400">Metode</span>
                <span className="font-medium text-[#12233F]">{donation.method}</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-100">
                <span className="text-slate-400">Waktu</span>
                <span className="font-medium text-[#12233F]">{donation.date}</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-400">Status</span>
                <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {donation.status}
                </span>
              </div>
            </div>

            {/* Level Up Teaser */}
            <div className="p-3.5 bg-gradient-to-r from-blue-50 to-[#EAF3FC] border border-[#3DABFA]/40 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#013394] text-white flex items-center justify-center font-bold text-xs">
                  ★
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 font-medium">Donor Level</div>
                  <div className="text-xs font-bold text-[#013394]">{levelInfo.levelName}</div>
                </div>
              </div>
              <button
                onClick={() => setShowLevelUpModal(true)}
                className="text-xs font-bold text-[#013394] hover:underline"
              >
                Cek Badge →
              </button>
            </div>

            {/* Actions */}
            <div className="space-y-2 pt-2">
              <Link
                href="/profil"
                className="block w-full py-3.5 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-sm text-center shadow-md"
              >
                Lihat riwayat donasi
              </Link>
              <Link
                href={`/campaign/${campaign.id}`}
                className="block w-full py-2.5 border border-[#D5E3F5] text-slate-700 font-semibold rounded-full text-xs text-center hover:bg-slate-50"
              >
                Kembali ke campaign
              </Link>
            </div>
          </div>
        )}

        {/* 2. VIEW: PROGRES CAMPAIGN DIPERBARUI */}
        {activeTab === "progres" && (
          <div className="space-y-4">
            <h2 className="text-base font-bold text-[#12233F]">Progres campaign diperbarui</h2>

            <div className="bg-white rounded-2xl border border-[#D5E3F5] overflow-hidden shadow-sm">
              <div className="relative w-full h-44 bg-slate-100">
                <Image src={campaign.image} alt={campaign.title} fill className="object-cover" />
                <div className="absolute top-3 left-3 bg-[#013394]/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
                  {campaign.category}
                </div>
                <div className="absolute top-3 right-3 bg-white/90 text-[#12233F] text-[11px] font-semibold px-2 py-0.5 rounded-full">
                  {campaign.daysLeft} hari lagi
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div>
                  <h3 className="font-bold text-base text-[#12233F]">{campaign.title}</h3>
                  <p className="text-xs text-slate-500">{campaign.location}</p>
                </div>

                <div className="space-y-1">
                  <div className="w-full bg-[#EAF3FC] h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-[#013394] h-full rounded-full transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-[#013394]">
                      Rp{campaign.collectedAmount.toLocaleString("id-ID")}
                    </span>
                    <span className="text-slate-500 font-medium">{progress}%</span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Target Rp{campaign.targetAmount.toLocaleString("id-ID")}
                  </div>
                </div>

                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-medium flex items-center gap-2">
                  <span>✓</span>
                  <span>
                    Donasimu sebesar Rp{donation.amount.toLocaleString("id-ID")} sudah masuk ke progres
                    campaign ini.
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/profil"
                className="block w-full py-3.5 bg-[#013394] text-white font-bold rounded-full text-sm text-center shadow-md"
              >
                Lihat riwayat donasi
              </Link>
            </div>
          </div>
        )}

        {/* 3. VIEW: TANDA TERIMA */}
        {activeTab === "tandaTerima" && (
          <div className="space-y-4">
            <div className="bg-white p-5 rounded-2xl border border-[#D5E3F5] space-y-4 shadow-sm text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="font-black text-sm text-[#013394]">SUARA</span>
                <span className="text-[11px] text-slate-400">Tanda Terima Sah</span>
              </div>

              <div className="space-y-2.5">
                <div className="flex justify-between gap-3">
                  <span className="text-slate-400 shrink-0">ID transaksi</span>
                  <span className="font-mono font-bold text-[#12233F] text-right break-all">{donation.id}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-slate-400 shrink-0">Campaign</span>
                  <span className="font-bold text-[#12233F] text-right min-w-0 truncate">{donation.campaignTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Nominal</span>
                  <span className="font-black text-[#013394] text-sm">
                    Rp{donation.amount.toLocaleString("id-ID")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Metode</span>
                  <span className="font-medium text-[#12233F]">{donation.method}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Waktu</span>
                  <span className="font-medium text-[#12233F]">{donation.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Status</span>
                  <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    {donation.status}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 text-slate-500 rounded-xl text-[11px] leading-relaxed">
                ⓘ Tanda terima ini sama dengan yang tampil saat donasi dikonfirmasi dan tersimpan permanen di riwayat akunmu.
              </div>
            </div>

            <button
              onClick={() => router.push("/profil")}
              className="w-full py-3 bg-[#013394] text-white font-bold rounded-full text-sm shadow-md"
            >
              Kembali ke riwayat
            </button>
          </div>
        )}
      </div>

      {/* NAIK LEVEL MODAL (Screen 3) */}
      {showLevelUpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-xs bg-white rounded-3xl p-6 space-y-4 text-center shadow-2xl animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-[#013394] text-[#FEC028] mx-auto flex items-center justify-center text-3xl shadow-lg">
              ★
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-black text-[#12233F]">Kamu naik level!</h3>
              <p className="text-xs text-[#3A4B66] leading-relaxed">
                Levelmu sekarang <span className="font-bold text-[#013394]">{levelInfo.levelName}</span>. Terima kasih atas kontribusimu.
              </p>
            </div>
            <div className="space-y-2 pt-2">
              <button
                onClick={() => router.push("/donor-level")}
                className="w-full py-2.5 bg-[#013394] text-white font-bold rounded-full text-xs shadow-md"
              >
                Lihat profil & badge
              </button>
              <button
                onClick={() => setShowLevelUpModal(false)}
                className="w-full py-2 border border-[#D5E3F5] text-slate-600 font-semibold rounded-full text-xs hover:bg-slate-50"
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
