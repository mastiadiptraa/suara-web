"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp, Voucher } from "@/context/AppContext";

export default function VoucherView() {
  const { vouchers, acceptVoucher, rejectVoucher, user, getLevelInfo } = useApp();
  const [activeTab, setActiveTab] = useState<"Tersedia" | "Dipakai" | "Kedaluwarsa">("Tersedia");
  const [selectedVoucher, setSelectedVoucher] = useState<Voucher | null>(null);
  const [rejectDialogVoucher, setRejectDialogVoucher] = useState<Voucher | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const levelInfo = getLevelInfo(user.totalDonation);
  const isEligible = user.totalDonation >= 1000000; // Change Maker or above

  const offeredVouchers = vouchers.filter((v) => v.status === "Ditawarkan");
  const tabVouchers = vouchers.filter((v) => v.status === activeTab);

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="w-full max-w-md md:max-w-4xl mx-auto min-h-dvh bg-[#F7FAFE] pb-28 text-[#12233F]">
      {/* App Bar */}
      <div className="sticky top-0 md:static z-30 bg-[#F7FAFE]/95 backdrop-blur-md px-4 py-3 border-b border-[#D5E3F5]/60 flex items-center justify-between">
        <Link
          href="/profil"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#013394]"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
          Kembali
        </Link>
        <h1 className="text-base font-bold text-[#12233F]">Voucher Mitra</h1>
        <div className="w-12" />
      </div>

      <div className="p-4 space-y-4">
        {/* Level Qualification Banner */}
        <div className="p-3.5 bg-gradient-to-r from-[#EAF3FC] to-sky-50 border border-[#3DABFA]/40 rounded-2xl flex items-center justify-between">
          <div>
            <div className="text-[11px] text-slate-500 font-medium">Level Donatur Kamu</div>
            <div className="text-xs font-bold text-[#013394]">{levelInfo.levelName}</div>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-[#013394] border border-[#3DABFA]">
            {isEligible ? "Memenuhi Syarat" : "Min. Change Maker"}
          </span>
        </div>

        {/* 1. TAWARAN VOUCHER (Screen 1 & 2 in MO14) */}
        {offeredVouchers.length > 0 && (
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#3A4B66] px-1">
              Tawaran Voucher Baru
            </h2>
            {offeredVouchers.map((v) => (
              <div
                key={v.id}
                className="bg-white p-4 rounded-2xl border-2 border-[#3DABFA] space-y-3 shadow-sm animate-in fade-in"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-100 text-[#013394] flex items-center justify-center text-lg shrink-0">
                    🎟️
                  </div>
                  <div>
                    <span className="text-[10px] font-bold bg-sky-100 text-[#013394] px-2 py-0.5 rounded-full">
                      Ditawarkan
                    </span>
                    <h3 className="text-sm font-bold text-[#12233F] mt-1">{v.title}</h3>
                    <p className="text-xs text-slate-500">{v.partnerName} · Berlaku s/d {v.validUntil}</p>
                  </div>
                </div>

                <div className="p-2.5 bg-slate-50 rounded-xl text-[11px] text-slate-500">
                  ⓘ Voucher dibiayai penuh oleh mitra. Dana donasimu tetap seluruhnya untuk usaha.
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => acceptVoucher(v.id)}
                    className="py-2.5 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-xs shadow-md transition-all"
                  >
                    Terima voucher
                  </button>
                  <button
                    onClick={() => setRejectDialogVoucher(v)}
                    className="py-2.5 border border-slate-300 text-slate-600 font-semibold rounded-full text-xs hover:bg-slate-50"
                  >
                    Tolak
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 2. VOUCHER SAYA (Screen 3) */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#3A4B66] px-1">
            Voucher Saya
          </h2>

          {/* Tabs */}
          <div className="flex bg-slate-200/60 p-1 rounded-xl text-xs font-semibold">
            {(["Tersedia", "Dipakai", "Kedaluwarsa"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  activeTab === tab ? "bg-white text-[#013394] shadow-sm" : "text-slate-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Voucher List */}
          {tabVouchers.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl border border-[#D5E3F5] text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center text-xl">
                🎟️
              </div>
              <h4 className="text-sm font-bold text-[#12233F]">Belum ada voucher</h4>
              <p className="text-xs text-slate-400">
                Voucher mitra pada kategori {activeTab.toLowerCase()} belum tersedia.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {tabVouchers.map((v) => (
                <div
                  key={v.id}
                  onClick={() => setSelectedVoucher(v)}
                  className="bg-white p-3.5 rounded-2xl border border-[#D5E3F5] flex items-center justify-between gap-3 hover:border-[#013394] transition-all cursor-pointer shadow-sm"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF3FC] text-[#013394] flex items-center justify-center text-lg shrink-0">
                      🎟️
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-[#12233F] truncate">{v.title}</h4>
                      <p className="text-[11px] text-slate-400 truncate">
                        {v.partnerName} · s/d {v.validUntil}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      v.status === "Tersedia"
                        ? "bg-emerald-50 text-emerald-700"
                        : v.status === "Dipakai"
                        ? "bg-slate-100 text-slate-600"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {v.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* DETAIL VOUCHER MODAL (Screen 4) */}
      {selectedVoucher && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-sm bg-white rounded-3xl p-6 space-y-4 shadow-2xl max-h-[85dvh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h4 className="text-sm font-bold text-[#12233F]">Detail Voucher</h4>
              <button onClick={() => setSelectedVoucher(null)} className="text-slate-400 p-1">
                ✕
              </button>
            </div>

            <div className="space-y-1">
              <h3 className="text-base font-bold text-[#12233F]">{selectedVoucher.title}</h3>
              <p className="text-xs text-slate-500">{selectedVoucher.partnerName}</p>
            </div>

            {/* Code Box */}
            <div className="p-3.5 bg-[#F7FAFE] border border-[#D5E3F5] rounded-2xl text-center space-y-1">
              <div className="text-[10px] text-slate-400 font-medium">KODE VOUCHER</div>
              <div className="text-lg font-black tracking-widest text-[#013394] font-mono">
                {selectedVoucher.code}
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Status</span>
                <span className="font-bold text-emerald-700">{selectedVoucher.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Berlaku sampai</span>
                <span className="font-bold text-[#12233F]">{selectedVoucher.validUntil}</span>
              </div>
            </div>

            <div className="space-y-1 pt-1">
              <div className="text-xs font-bold text-[#12233F]">Syarat penggunaan</div>
              <p className="text-[11px] text-slate-500 leading-relaxed">{selectedVoucher.terms}</p>
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={() => handleCopy(selectedVoucher.code)}
                className="w-full py-2.5 bg-[#013394] text-white font-bold rounded-full text-xs shadow-md"
              >
                {copiedCode ? "Kode Disalin! ✓" : "Salin Kode"}
              </button>
              <button
                onClick={() => setSelectedVoucher(null)}
                className="w-full py-2 border border-slate-200 text-slate-600 font-semibold rounded-full text-xs"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* KONFIRMASI TOLAK VOUCHER DIALOG (Screen 5) */}
      {rejectDialogVoucher && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-xs bg-white rounded-3xl p-5 space-y-3 text-center shadow-2xl max-h-[85dvh] overflow-y-auto">
            <h4 className="text-base font-bold text-[#12233F]">Tolak voucher?</h4>
            <p className="text-xs text-[#3A4B66] leading-relaxed">
              Voucher ini akan berstatus Ditolak. Level dan badgemu tidak berubah.
            </p>
            <div className="space-y-2 pt-1">
              <button
                onClick={() => {
                  rejectVoucher(rejectDialogVoucher.id);
                  setRejectDialogVoucher(null);
                }}
                className="w-full py-2 bg-rose-600 text-white font-bold rounded-full text-xs shadow-md"
              >
                Ya, tolak
              </button>
              <button
                onClick={() => setRejectDialogVoucher(null)}
                className="w-full py-2 border border-slate-300 text-slate-600 font-semibold rounded-full text-xs"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
