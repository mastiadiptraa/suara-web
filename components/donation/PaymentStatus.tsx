"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function PaymentStatus({
  campaignId,
  amount,
  method,
}: {
  campaignId: string;
  amount: number;
  method: "QRIS" | "E-wallet" | "Virtual account";
}) {
  const router = useRouter();
  const { campaigns, addDonation } = useApp();
  const campaign = campaigns.find((c) => c.id === campaignId) || campaigns[0];

  type StatusType = "memeriksa" | "menunggu" | "berhasil" | "gagal" | "kedaluwarsa";
  const [status, setStatus] = useState<StatusType>("memeriksa");
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [timerSeconds] = useState(2478); // 41:18
  const [createdTxId, setCreatedTxId] = useState<string>("");
  const hasRecordedRef = useRef(false);

  useEffect(() => {
    // Simulate payment check transition safely once per payment flow
    if (status === "memeriksa") {
      const t = setTimeout(() => {
        if (!hasRecordedRef.current) {
          hasRecordedRef.current = true;
          const tx = addDonation(campaign.id, amount, method);
          setCreatedTxId(tx.id);
        }
        setStatus("berhasil");
      }, 1500);
      return () => clearTimeout(t);
    }
  }, [status, campaign.id, amount, method, addDonation]);

  const formatTimer = (sec: number) => {
    const mins = String(Math.floor(sec / 60)).padStart(2, "0");
    const secs = String(sec % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  };

  return (
    <div className="w-full max-w-md md:max-w-lg mx-auto min-h-dvh bg-[#F7FAFE] pb-24 text-[#12233F]">
      {/* App Bar */}
      <div className="sticky top-0 z-30 bg-[#F7FAFE]/95 backdrop-blur-md px-4 py-3 border-b border-[#D5E3F5]/60 flex items-center gap-2">
        <Link
          href={`/pembayaran/${campaign.id}?amount=${amount}`}
          className="p-1 -ml-1 text-[#013394] hover:bg-[#EAF3FC] rounded-full shrink-0"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <h1 className="text-base font-bold text-[#12233F] truncate">Status Pembayaran</h1>
      </div>

      <div className="p-4 space-y-6">
        {/* Testing Switcher (wraps cleanly on narrow mobile) */}
        <div className="p-2.5 bg-white rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
          <span className="font-semibold text-slate-500 shrink-0">Demo State:</span>
          <div className="flex flex-wrap gap-1">
            {(["memeriksa", "menunggu", "berhasil", "gagal", "kedaluwarsa"] as StatusType[]).map((st) => (
              <button
                key={st}
                onClick={() => setStatus(st)}
                className={`px-2 py-1 rounded-md capitalize ${
                  status === st ? "bg-[#013394] text-white font-bold" : "bg-slate-100 text-slate-600"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* 1. MEMERIKSA PEMBAYARAN */}
        {status === "memeriksa" && (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#EAF3FC] text-[#013394] flex items-center justify-center animate-spin">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#12233F]">Memeriksa pembayaran</h2>
              <p className="text-xs text-[#3A4B66] max-w-xs leading-relaxed">
                Mohon tunggu sebentar. Kami sedang memeriksa pembayaranmu ke penyedia pembayaran.
              </p>
            </div>

            {/* Campaign mini card */}
            <div className="w-full bg-white p-3 rounded-2xl border border-[#D5E3F5] flex items-center justify-between gap-3 text-left mt-4">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                  <Image src={campaign.image} alt={campaign.title} fill className="object-cover" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-400">Donasi untuk</div>
                  <div className="text-xs font-bold text-[#12233F] truncate">{campaign.title}</div>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[11px] text-slate-400">Nominal</div>
                <div className="text-xs font-bold text-[#013394]">Rp{amount.toLocaleString("id-ID")}</div>
              </div>
            </div>
          </div>
        )}

        {/* 2. MENUNGGU PEMBAYARAN */}
        {status === "menunggu" && (
          <div className="py-8 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#12233F]">Menunggu pembayaran</h2>
              <p className="text-xs text-[#3A4B66] max-w-xs leading-relaxed">
                Kami belum menerima konfirmasi dari penyedia pembayaran. Status diperbarui otomatis.
              </p>
            </div>

            <div className="py-1.5 px-4 bg-amber-50 border border-amber-200 rounded-full text-xs font-semibold text-amber-800">
              Batas bayar {formatTimer(timerSeconds)}
            </div>

            {/* Actions */}
            <div className="w-full space-y-2 pt-4">
              <button
                onClick={() => setStatus("memeriksa")}
                className="w-full py-3 bg-[#013394] text-white font-bold rounded-full text-sm shadow-md"
              >
                Periksa lagi
              </button>
              <Link
                href={`/pembayaran/${campaign.id}?amount=${amount}`}
                className="block w-full py-2.5 border border-[#D5E3F5] text-slate-600 font-semibold rounded-full text-xs text-center"
              >
                Ganti metode
              </Link>
            </div>
          </div>
        )}

        {/* 3. PEMBAYARAN BERHASIL */}
        {status === "berhasil" && (
          <div className="py-8 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-sm">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-black text-[#12233F]">Pembayaran berhasil</h2>
              <p className="text-xs text-[#3A4B66] max-w-xs leading-relaxed">
                Donasimu sudah kami terima. Tanda terima ada di halaman berikutnya.
              </p>
            </div>

            {/* Campaign card */}
            <div className="w-full bg-white p-3.5 rounded-2xl border border-[#D5E3F5] flex items-center justify-between gap-3 text-left shadow-sm">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                  <Image src={campaign.image} alt={campaign.title} fill className="object-cover" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-400">Donasi untuk</div>
                  <div className="text-xs font-bold text-[#12233F] truncate">{campaign.title}</div>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[11px] text-slate-400">Nominal</div>
                <div className="text-xs font-bold text-[#013394]">Rp{amount.toLocaleString("id-ID")}</div>
              </div>
            </div>

            <div className="w-full pt-4">
              <button
                onClick={() =>
                  router.push(
                    `/konfirmasi-donasi/${campaign.id}?tx=${createdTxId || "SUARA-20261105-0048"}&amount=${amount}&method=${method}`
                  )
                }
                className="w-full py-3.5 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-sm shadow-md transition-all"
              >
                Lihat konfirmasi
              </button>
            </div>
          </div>
        )}

        {/* 4. PEMBAYARAN GAGAL */}
        {status === "gagal" && (
          <div className="py-8 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-[#12233F]">Pembayaran gagal</h2>
              <p className="text-xs text-[#3A4B66] max-w-xs leading-relaxed">
                Pembayaranmu tidak berhasil diproses. Kamu bisa mencoba metode lain.
              </p>
            </div>

            <div className="p-3 bg-slate-100 text-slate-500 rounded-xl text-xs flex items-center gap-2 text-left">
              <span className="text-slate-400">ⓘ</span>
              <span>Donasi yang gagal tidak dihitung ke level dan progres campaign.</span>
            </div>

            <div className="w-full space-y-2 pt-4">
              <Link
                href={`/pembayaran/${campaign.id}?amount=${amount}`}
                className="block w-full py-3 bg-[#013394] text-white font-bold rounded-full text-sm shadow-md text-center"
              >
                Coba metode lain
              </Link>
              <button
                onClick={() => setShowCancelDialog(true)}
                className="w-full py-2.5 border border-[#D5E3F5] text-slate-600 font-semibold rounded-full text-xs hover:bg-slate-50"
              >
                Batalkan
              </button>
            </div>
          </div>
        )}

        {/* 5. PEMBAYARAN KEDALUWARSA */}
        {status === "kedaluwarsa" && (
          <div className="py-8 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-[#12233F]">Pembayaran kedaluwarsa</h2>
              <p className="text-xs text-[#3A4B66] max-w-xs leading-relaxed">
                Batas waktu pembayaran sudah lewat dan instruksi tidak berlaku lagi.
              </p>
            </div>

            <div className="p-3 bg-slate-100 text-slate-500 rounded-xl text-xs flex items-center gap-2 text-left">
              <span className="text-slate-400">ⓘ</span>
              <span>Donasi yang kedaluwarsa tidak dihitung ke level dan progres campaign.</span>
            </div>

            <div className="w-full space-y-2 pt-4">
              <Link
                href={`/pembayaran/${campaign.id}?amount=${amount}`}
                className="block w-full py-3 bg-[#013394] text-white font-bold rounded-full text-sm shadow-md text-center"
              >
                Coba metode lain
              </Link>
              <button
                onClick={() => setShowCancelDialog(true)}
                className="w-full py-2.5 border border-[#D5E3F5] text-slate-600 font-semibold rounded-full text-xs hover:bg-slate-50"
              >
                Batalkan
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 6. DIALOG KONFIRMASI BATAL */}
      {showCancelDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-xs bg-white rounded-3xl p-5 space-y-4 text-center shadow-xl animate-in zoom-in-95">
            <h3 className="text-base font-bold text-[#12233F]">Batalkan donasi?</h3>
            <p className="text-xs text-[#3A4B66] leading-relaxed">
              Donasi ini tidak akan dilanjutkan dan kamu kembali ke halaman campaign.
            </p>
            <div className="space-y-2 pt-1">
              <button
                onClick={() => router.push(`/campaign/${campaign.id}`)}
                className="w-full py-2.5 bg-[#013394] text-white font-bold rounded-full text-xs shadow-md"
              >
                Ya, batalkan
              </button>
              <button
                onClick={() => setShowCancelDialog(false)}
                className="w-full py-2 border border-[#D5E3F5] text-slate-600 font-semibold rounded-full text-xs hover:bg-slate-50"
              >
                Tidak
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
