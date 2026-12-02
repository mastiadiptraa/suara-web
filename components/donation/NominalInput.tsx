"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function NominalInput({ campaignId }: { campaignId: string }) {
  const router = useRouter();
  const { campaigns } = useApp();
  const campaign = campaigns.find((c) => c.id === campaignId) || campaigns[0];

  const [rawAmount, setRawAmount] = useState<number | "">("");
  const [agreed, setAgreed] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const quickAmounts = [10000, 25000, 50000, 100000];

  const handleSelectQuick = (val: number) => {
    setRawAmount(val);
    setErrorMsg(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "");
    if (!val) {
      setRawAmount("");
      setErrorMsg(null);
      return;
    }
    const num = parseInt(val, 10);
    setRawAmount(num);
    setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (rawAmount === "" || rawAmount === 0) {
      setErrorMsg("Nominal wajib diisi");
      return;
    }
    if (typeof rawAmount !== "number" || isNaN(rawAmount)) {
      setErrorMsg("Nominal harus berupa angka");
      return;
    }
    if (rawAmount < 10000) {
      setErrorMsg("Minimal donasi Rp10.000");
      return;
    }
    if (!agreed) {
      setErrorMsg("Centang persetujuan untuk melanjutkan");
      return;
    }

    router.push(`/pembayaran/${campaign.id}?amount=${rawAmount}`);
  };

  return (
    <div className="w-full max-w-md md:max-w-lg mx-auto min-h-dvh bg-[#F7FAFE] pb-24 text-[#12233F]">
      {/* App Bar */}
      <div className="sticky top-0 z-30 bg-[#F7FAFE]/95 backdrop-blur-md px-4 py-3 border-b border-[#D5E3F5]/60 flex items-center gap-2">
        <Link
          href={`/campaign/${campaign.id}`}
          className="p-1 -ml-1 text-[#013394] hover:bg-[#EAF3FC] rounded-full shrink-0"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <h1 className="text-base font-bold text-[#12233F] truncate">Nominal Donasi</h1>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        {/* Campaign mini card */}
        <div className="bg-white p-3.5 rounded-2xl border border-[#D5E3F5] flex items-center gap-3">
          <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-slate-100 shrink-0">
            <Image
              src={campaign.image}
              alt={campaign.title}
              fill
              className="object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[11px] text-slate-500 font-medium">Kamu akan membantu</div>
            <div className="text-sm font-bold text-[#12233F] truncate">{campaign.title}</div>
            <div className="text-[11px] text-slate-500 truncate">{campaign.location}</div>
          </div>
        </div>

        {/* Nominal input card */}
        <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#3A4B66]">
            Nominal donasi
          </label>
          <div
            className={`flex items-center px-4 py-3 rounded-xl border transition-colors ${
              errorMsg && (errorMsg.includes("Nominal") || errorMsg.includes("Minimal"))
                ? "border-rose-500 bg-rose-50/20"
                : "border-[#D5E3F5] focus-within:border-[#013394] focus-within:ring-1 focus-within:ring-[#013394]"
            }`}
          >
            <span className="text-lg font-bold text-[#12233F] mr-2">Rp</span>
            <input
              type="text"
              inputMode="numeric"
              value={rawAmount === "" ? "" : rawAmount.toLocaleString("id-ID")}
              onChange={handleInputChange}
              placeholder="0"
              className="w-full min-w-0 text-xl font-black text-[#12233F] bg-transparent focus:outline-none"
            />
          </div>

          <div className="text-[11px] text-slate-400">Minimal donasi Rp10.000</div>

          {/* Quick amount chips */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            {quickAmounts.map((amt) => {
              const isSelected = rawAmount === amt;
              return (
                <button
                  type="button"
                  key={amt}
                  onClick={() => handleSelectQuick(amt)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                    isSelected
                      ? "bg-[#013394] text-white border-[#013394] shadow-sm"
                      : "bg-[#F7FAFE] text-[#12233F] border-[#D5E3F5] hover:border-[#013394]"
                  }`}
                >
                  Rp{amt.toLocaleString("id-ID")}
                </button>
              );
            })}
          </div>
        </div>

        {/* Agreement checkbox */}
        <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5]">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                if (errorMsg === "Centang persetujuan untuk melanjutkan") setErrorMsg(null);
              }}
              className="mt-0.5 w-4 h-4 rounded text-[#013394] focus:ring-[#013394] border-slate-300"
            />
            <span className="text-xs text-[#3A4B66] leading-relaxed">
              Saya menyetujui{" "}
              <span className="text-[#013394] font-semibold underline">
                Syarat dan Ketentuan
              </span>{" "}
              donasi SUARA.
            </span>
          </label>
        </div>

        {/* Error message banner */}
        {errorMsg && (
          <div className="flex items-center gap-2 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-600 font-medium animate-in fade-in">
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Submit button */}
        <button
          type="submit"
          className="w-full py-3.5 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-sm shadow-md transition-all active:scale-[0.99]"
        >
          Lanjut
        </button>
      </form>
    </div>
  );
}
