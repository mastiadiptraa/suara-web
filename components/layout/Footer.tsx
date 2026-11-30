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

        {/* Illustration disclaimer as specified in wireframe */}
        <p className="text-xs text-slate-400/90 leading-relaxed pt-1">
          Nama, foto, dan angka campaign adalah data ilustrasi.
        </p>
      </div>
    </footer>
  );
}

