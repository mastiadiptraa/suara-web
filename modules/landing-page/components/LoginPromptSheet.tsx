"use client";

import React from "react";
import Link from "next/link";

interface LoginPromptSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onGoToLogin: () => void;
}

/**
 * Sheet/modal ajakan masuk ketika tamu mengetuk fitur Donasi atau Impact Tracker.
 */
export default function LoginPromptSheet({
  isOpen,
  onClose,
  onGoToLogin,
}: LoginPromptSheetProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0A1730]/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-prompt-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-h-[85dvh] overflow-y-auto rounded-t-[26px] border border-[#D5E3F5] bg-white p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-suara sm:max-w-md sm:rounded-[26px] sm:p-7"
      >
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[#D5E3F5] sm:hidden" />

        <h3
          id="login-prompt-title"
          className="text-xl font-bold text-[#013394]"
        >
          Masuk dulu untuk berdonasi
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#3A4B66]">
          Masuk ke akun SUARA supaya donasi, level kebaikan, dan pembaruan
          pemulihan usaha tercatat untukmu.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={onGoToLogin}
            className="inline-flex w-full items-center justify-center rounded-full bg-[#013394] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#01256E]"
          >
            Masuk ke akun
          </button>

          <Link
            href="/register"
            onClick={onClose}
            className="inline-flex w-full items-center justify-center rounded-full border border-[#013394] bg-white px-6 py-3 text-sm font-semibold text-[#013394] transition-colors hover:bg-[#EAF3FC]"
          >
            Daftar gratis
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex w-full items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium text-[#3A4B66] transition-colors hover:bg-[#F7FAFE]"
          >
            Nanti saja
          </button>
        </div>
      </div>
    </div>
  );
}
