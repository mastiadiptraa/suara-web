import React from "react";
import Link from "next/link";
import Image from "next/image";

/**
 * Footer resmi SUARA pada Landing Page dengan logo versi putih,
 * tagline resmi, dan catatan data ilustrasi.
 */
export default function LandingFooter() {
  return (
    <footer className="bg-[#0A1730] py-10 text-[#EAF2FF]">
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        <Link
          href="/"
          className="inline-flex items-center transition-opacity hover:opacity-90"
          aria-label="SUARA - Beranda"
        >
          <Image
            src="/images/LOGO.png"
            alt="Logo SUARA"
            width={130}
            height={42}
            className="h-8 w-auto object-contain brightness-0 invert"
          />
        </Link>

        <p className="mt-4 text-sm font-medium text-white md:text-base">
          Bantu usaha bangkit, lanjutkan kebaikan.
        </p>

        <p className="mt-2 text-xs text-[#EAF2FF]/75 md:text-sm">
          Nama, foto, dan angka campaign adalah data ilustrasi.
        </p>
      </div>
    </footer>
  );
}
