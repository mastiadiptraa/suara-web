"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function PaymentMethod({
  campaignId,
  amount,
}: {
  campaignId: string;
  amount: number;
}) {
  const router = useRouter();
  const { campaigns } = useApp();
  const campaign = campaigns.find((c) => c.id === campaignId) || campaigns[0];

  const [selectedMethod, setSelectedMethod] = useState<"QRIS" | "E-wallet" | "Virtual account" | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(3582); // ~59 mins
  const [isCopied, setIsCopied] = useState(false);

  const isExpired = secondsLeft <= 0;

  // Countdown timer
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const formatTimer = (sec: number) => {
    const hrs = String(Math.floor(sec / 3600)).padStart(2, "0");
    const mins = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
    const secs = String(sec % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handlePaid = () => {
    router.push(
      `/status-pembayaran/${campaign.id}?amount=${amount}&method=${selectedMethod || "QRIS"}`
    );
  };

  return (
    <div className="w-full max-w-md mx-auto min-h-screen bg-[#F7FAFE] pb-24 text-[#12233F]">
      {/* App Bar */}
      <div className="sticky top-0 z-30 bg-[#F7FAFE]/95 backdrop-blur-md px-4 py-3 border-b border-[#D5E3F5]/60 flex items-center gap-2">
        <Link
          href={`/donasi/${campaign.id}`}
          className="p-1 -ml-1 text-[#013394] hover:bg-[#EAF3FC] rounded-full"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <h1 className="text-base font-bold text-[#12233F]">Pembayaran</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Campaign & Nominal summary card */}
        <div className="bg-white p-3.5 rounded-2xl border border-[#D5E3F5] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-slate-100 shrink-0">
              <Image
                src={campaign.image}
                alt={campaign.title}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="text-[11px] text-slate-500 font-medium">Donasi untuk</div>
              <div className="text-xs font-bold text-[#12233F]">{campaign.title}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] text-slate-500 font-medium">Nominal</div>
            <div className="text-sm font-black text-[#013394]">
              Rp{amount.toLocaleString("id-ID")}
            </div>
          </div>
        </div>

        {/* 1. SELECT METHOD SCREEN (when no method chosen yet) */}
        {!selectedMethod && !isExpired && (
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#3A4B66]">
              Pilih metode pembayaran
            </h2>

            {/* QRIS */}
            <button
              onClick={() => setSelectedMethod("QRIS")}
              className="w-full bg-white p-4 rounded-2xl border border-[#D5E3F5] hover:border-[#013394] text-left flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#EAF3FC] text-[#013394] flex items-center justify-center font-bold text-xs">
                  QRIS
                </div>
                <div>
                  <div className="text-sm font-bold text-[#12233F] group-hover:text-[#013394]">
                    QRIS
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Scan dengan aplikasi apa pun
                  </div>
                </div>
              </div>
              <span className="text-slate-400 group-hover:text-[#013394]">→</span>
            </button>

            {/* E-wallet */}
            <button
              onClick={() => setSelectedMethod("E-wallet")}
              className="w-full bg-white p-4 rounded-2xl border border-[#D5E3F5] hover:border-[#013394] text-left flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold text-xs">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-bold text-[#12233F] group-hover:text-[#013394]">
                    E-wallet
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Bayar lewat aplikasi dompet digital
                  </div>
                </div>
              </div>
              <span className="text-slate-400 group-hover:text-[#013394]">→</span>
            </button>

            {/* Virtual Account */}
            <button
              onClick={() => setSelectedMethod("Virtual account")}
              className="w-full bg-white p-4 rounded-2xl border border-[#D5E3F5] hover:border-[#013394] text-left flex items-center justify-between group transition-all"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-xs">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-bold text-[#12233F] group-hover:text-[#013394]">
                    Virtual account
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Transfer ke nomor virtual account
                  </div>
                </div>
              </div>
              <span className="text-slate-400 group-hover:text-[#013394]">→</span>
            </button>
          </div>
        )}

        {/* 2. QRIS INSTRUCTION SCREEN */}
        {selectedMethod === "QRIS" && !isExpired && (
          <div className="space-y-4">
            {/* Timer banner */}
            <div className="flex items-center justify-center gap-2 py-2 px-4 bg-amber-50 border border-amber-200 rounded-full text-xs font-semibold text-amber-800">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Bayar dalam {formatTimer(secondsLeft)}</span>
            </div>

            {/* QR Code container */}
            <div className="bg-white p-6 rounded-2xl border border-[#D5E3F5] flex flex-col items-center justify-center space-y-3 shadow-sm">
              <div className="w-52 h-52 bg-slate-50 border-2 border-slate-900 rounded-xl p-3 flex flex-col items-center justify-between">
                {/* SVG Mock QR Code */}
                <svg viewBox="0 0 100 100" className="w-full h-full text-slate-900 fill-current">
                  <rect x="5" y="5" width="25" height="25" rx="3" fill="none" stroke="currentColor" strokeWidth="5" />
                  <rect x="12" y="12" width="11" height="11" />
                  <rect x="70" y="5" width="25" height="25" rx="3" fill="none" stroke="currentColor" strokeWidth="5" />
                  <rect x="77" y="12" width="11" height="11" />
                  <rect x="5" y="70" width="25" height="25" rx="3" fill="none" stroke="currentColor" strokeWidth="5" />
                  <rect x="12" y="77" width="11" height="11" />
                  {/* Pattern dots */}
                  <rect x="35" y="10" width="8" height="8" />
                  <rect x="50" y="15" width="8" height="8" />
                  <rect x="38" y="25" width="6" height="6" />
                  <rect x="10" y="40" width="8" height="8" />
                  <rect x="25" y="45" width="8" height="8" />
                  <rect x="42" y="42" width="16" height="16" />
                  <rect x="68" y="40" width="8" height="8" />
                  <rect x="80" y="45" width="8" height="8" />
                  <rect x="38" y="70" width="8" height="8" />
                  <rect x="52" y="75" width="8" height="8" />
                  <rect x="75" y="72" width="12" height="12" />
                </svg>
              </div>
              <div className="text-center">
                <div className="text-xs font-bold text-[#12233F]">NMID: ID102938475612</div>
                <div className="text-[11px] text-slate-400">SUARA Indonesia / Bank Indonesia</div>
              </div>
            </div>

            {/* Steps */}
            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-2 text-xs text-[#3A4B66]">
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#EAF3FC] text-[#013394] font-bold text-[11px] flex items-center justify-center shrink-0">1</span>
                <span>Buka aplikasi pembayaran yang mendukung QRIS.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#EAF3FC] text-[#013394] font-bold text-[11px] flex items-center justify-center shrink-0">2</span>
                <span>Pindai kode QR di atas.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#EAF3FC] text-[#013394] font-bold text-[11px] flex items-center justify-center shrink-0">3</span>
                <span>Periksa nominal lalu konfirmasi.</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2 pt-2">
              <button
                onClick={handlePaid}
                className="w-full py-3.5 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-sm shadow-md"
              >
                Saya sudah membayar
              </button>
              <button
                onClick={() => setSelectedMethod(null)}
                className="w-full py-2.5 border border-[#D5E3F5] text-slate-600 font-semibold rounded-full text-xs hover:bg-slate-50"
              >
                Ganti metode
              </button>
            </div>
          </div>
        )}

        {/* 3. E-WALLET INSTRUCTION SCREEN */}
        {selectedMethod === "E-wallet" && !isExpired && (
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2 py-2 px-4 bg-amber-50 border border-amber-200 rounded-full text-xs font-semibold text-amber-800">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Bayar dalam {formatTimer(secondsLeft)}</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-2">
              <div className="text-[11px] text-slate-500 font-medium">Tautan pembayaran</div>
              <div className="flex items-center justify-between p-3 bg-[#F7FAFE] rounded-xl border border-[#D5E3F5]">
                <span className="text-xs font-bold text-[#013394]">suara.id/bayar/EW-48201</span>
                <button
                  onClick={() => handleCopy("https://suara.id/bayar/EW-48201")}
                  className="p-1 text-slate-500 hover:text-[#013394]"
                  title="Salin tautan"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </button>
              </div>
              {isCopied && <div className="text-[11px] text-emerald-600 font-medium">Tautan disalin!</div>}
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-2 text-xs text-[#3A4B66]">
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#EAF3FC] text-[#013394] font-bold text-[11px] flex items-center justify-center shrink-0">1</span>
                <span>Ketuk Buka aplikasi e-wallet.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#EAF3FC] text-[#013394] font-bold text-[11px] flex items-center justify-center shrink-0">2</span>
                <span>Periksa nominal di aplikasi dompet digitalmu.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#EAF3FC] text-[#013394] font-bold text-[11px] flex items-center justify-center shrink-0">3</span>
                <span>Konfirmasi pembayaran.</span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={handlePaid}
                className="w-full py-3.5 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-sm shadow-md"
              >
                Buka aplikasi e-wallet
              </button>
              <button
                onClick={handlePaid}
                className="w-full py-2.5 border-2 border-[#013394] text-[#013394] font-bold rounded-full text-xs"
              >
                Saya sudah membayar
              </button>
              <button
                onClick={() => setSelectedMethod(null)}
                className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-slate-800"
              >
                Ganti metode
              </button>
            </div>
          </div>
        )}

        {/* 4. VIRTUAL ACCOUNT INSTRUCTION SCREEN */}
        {selectedMethod === "Virtual account" && !isExpired && (
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2 py-2 px-4 bg-amber-50 border border-amber-200 rounded-full text-xs font-semibold text-amber-800">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Bayar dalam {formatTimer(secondsLeft)}</span>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-2">
              <div className="text-[11px] text-slate-500 font-medium">Nomor virtual account</div>
              <div className="flex items-center justify-between p-3.5 bg-[#F7FAFE] rounded-xl border border-[#D5E3F5]">
                <span className="text-base font-black tracking-wider text-[#013394]">
                  8277 0812 3456 7890
                </span>
                <button
                  onClick={() => handleCopy("8277081234567890")}
                  className="p-1.5 text-slate-500 hover:text-[#013394] rounded-lg hover:bg-white"
                  title="Salin nomor"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </button>
              </div>
              {isCopied && <div className="text-[11px] text-emerald-600 font-medium">Nomor VA disalin!</div>}
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-2 text-xs text-[#3A4B66]">
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#EAF3FC] text-[#013394] font-bold text-[11px] flex items-center justify-center shrink-0">1</span>
                <span>Buka aplikasi bank atau ATM pilihanmu.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#EAF3FC] text-[#013394] font-bold text-[11px] flex items-center justify-center shrink-0">2</span>
                <span>Pilih transfer virtual account.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#EAF3FC] text-[#013394] font-bold text-[11px] flex items-center justify-center shrink-0">3</span>
                <span>Masukkan nomor di atas dan konfirmasi pembayaran.</span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={handlePaid}
                className="w-full py-3.5 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-sm shadow-md"
              >
                Saya sudah membayar
              </button>
              <button
                onClick={() => setSelectedMethod(null)}
                className="w-full py-2.5 border border-[#D5E3F5] text-slate-600 font-semibold rounded-full text-xs hover:bg-slate-50"
              >
                Ganti metode
              </button>
            </div>
          </div>
        )}

        {/* 5. EXPIRED SCREEN */}
        {isExpired && (
          <div className="py-12 flex flex-col items-center justify-center text-center px-4 space-y-3">
            <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-base font-bold text-[#12233F]">Waktu pembayaran habis</h2>
            <p className="text-xs text-[#3A4B66] max-w-xs leading-relaxed">
              Instruksi pembayaran tidak berlaku lagi. Pilih metode untuk membuat yang baru.
            </p>
            <button
              onClick={() => {
                setSecondsLeft(3600);
                setSelectedMethod(null);
              }}
              className="mt-3 w-full py-3 bg-[#013394] text-white font-bold rounded-full text-sm shadow-md"
            >
              Pilih metode lagi
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
