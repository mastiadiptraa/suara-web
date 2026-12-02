import React from "react";
import Logo from "../ui/Logo";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0A1730] text-white pt-10 pb-12 mt-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-start gap-3">
        {/* White brand logo */}
        <Logo variant="white" size="md" />

        {/* Brand Tagline */}
        <p className="text-sm text-slate-300 font-medium">
          Bantu usaha bangkit, lanjutkan kebaikan.
        </p>

        {/* Official Contact Email */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-200">
          <span className="text-slate-400">Kontak resmi:</span>
          <a
            href="mailto:official.suara2026@gmail.com"
            className="inline-flex items-center gap-1.5 font-semibold text-[#FEC028] hover:underline break-all"
          >
            <svg
              className="w-3.5 h-3.5 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" strokeWidth="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" strokeWidth="2" />
            </svg>
            <span>official.suara2026@gmail.com</span>
          </a>
        </div>

        {/* Illustration disclaimer as specified in wireframe */}
        <p className="text-xs text-slate-400/90 leading-relaxed pt-1">
          Nama, foto, dan angka campaign adalah data ilustrasi.
        </p>
      </div>
    </footer>
  );
}

