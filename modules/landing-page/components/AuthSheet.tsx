"use client";

import React, { useEffect } from "react";
import Link from "next/link";

interface AuthSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
}

export default function AuthSheet({
  isOpen,
  onClose,
  title = "Masuk dulu untuk berdonasi",
  description = "Masuk atau daftar gratis agar setiap donasi tercatat dan progres pemulihan usaha bisa kamu pantau lewat Impact Tracker.",
}: AuthSheetProps) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="landing-auth-sheet-title"
    >
      <div
        className="fixed inset-0 bg-[#0A1730]/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md bg-white rounded-t-[28px] sm:rounded-[28px] p-6 sm:p-8 shadow-2xl z-10 border border-[#D5E3F5]">
        <div className="w-12 h-1.5 bg-[#D5E3F5] rounded-full mx-auto mb-5 sm:hidden" />

        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#EAF3FC] hover:bg-[#D5E3F5] flex items-center justify-center text-[#013394] transition-colors"
          aria-label="Tutup"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="w-12 h-12 rounded-[14px] bg-[#EAF3FC] text-[#013394] flex items-center justify-center mb-4">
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

        <h3
          id="landing-auth-sheet-title"
          className="text-xl font-bold text-[#013394] mb-1.5"
        >
          {title}
        </h3>
        <p className="text-sm text-[#3A4B66] leading-relaxed mb-6">
          {description}
        </p>

        <div className="flex flex-col gap-2.5">
          <Link
            href="/login?from=donasi"
            onClick={onClose}
            className="w-full text-center bg-[#013394] hover:bg-[#012773] text-white font-semibold py-3.5 px-6 rounded-full shadow-suara transition-all"
          >
            Masuk
          </Link>
          <Link
            href="/register?from=donasi"
            onClick={onClose}
            className="w-full text-center border-[1.5px] border-[#013394] text-[#013394] hover:bg-[#EAF3FC] font-semibold py-3.5 px-6 rounded-full transition-all"
          >
            Daftar gratis
          </Link>
        </div>
      </div>
    </div>
  );
}
