"use client";

import React, { useEffect } from "react";
import Link from "next/link";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
}

export default function AuthModal({
  isOpen,
  onClose,
  title = "Masuk dulu untuk berdonasi",
  description = "Untuk melakukan donasi dan memantau pembaruan Impact Tracker secara lengkap, silakan masuk ke akun donatur Anda.",
}: AuthModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0A1730]/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Sheet / Dialog content */}
      <div className="relative w-full max-w-md bg-white rounded-t-[28px] sm:rounded-[28px] p-6 sm:p-8 shadow-2xl z-10 border border-[#D5E3F5] animate-in slide-in-from-bottom duration-300">
        {/* Mobile handle indicator */}
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6 sm:hidden" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
          aria-label="Tutup"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Icon */}
        <div className="w-12 h-12 rounded-full bg-[#EAF3FC] text-[#013394] flex items-center justify-center mb-4">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </div>

        {/* Text */}
        <h3 className="text-xl font-bold text-[#12233F] mb-1.5">{title}</h3>
        <p className="text-sm text-[#3A4B66] leading-relaxed mb-6">
          {description}
        </p>

        {/* Actions for Donatur */}
        <div className="flex flex-col gap-2.5">
          <Link
            href="/masuk?from=donasi"
            onClick={onClose}
            className="w-full text-center bg-[#013394] hover:bg-[#012773] text-white font-semibold py-3.5 px-6 rounded-full shadow-suara transition-all active:scale-[0.99]"
          >
            Masuk sebagai Donatur
          </Link>
          <Link
            href="/daftar?from=donasi"
            onClick={onClose}
            className="w-full text-center border-2 border-[#013394] text-[#013394] hover:bg-[#EAF3FC] font-semibold py-3.5 px-6 rounded-full transition-all"
          >
            Daftar Akun Donatur
          </Link>
        </div>

        {/* Penerima Manfaat separator & link */}
        <div className="mt-5 pt-4 border-t border-[#D5E3F5]/80 text-center">
          <p className="text-xs text-[#3A4B66]">
            Pemilik usaha terdampak bencana?{" "}
            <Link
              href="/daftar-penerima"
              onClick={onClose}
              className="font-bold text-[#013394] underline hover:text-[#012773]"
            >
              Daftar Penerima Manfaat
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
