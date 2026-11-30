import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="pt-6 pb-12 sm:pt-10 sm:pb-16">
      <div className="flex flex-col items-start gap-4">
        {/* Chip Category */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EAF3FC] text-[#013394] text-xs font-semibold tracking-wide">
          <span className="w-2 h-2 rounded-full bg-[#013394]" />
          Crowdfunding pemulihan usaha korban bencana
        </div>

        {/* H1 Title with Highlight */}
        <h1 className="text-[34px] sm:text-[46px] lg:text-[56px] font-extrabold text-[#013394] leading-[1.12] tracking-tight">
          Bantu usaha bangkit,{" "}
          <span className="relative inline-block mt-1">
            <span className="bg-[#FFE45C] text-[#12233F] px-2 py-0.5 rounded-lg shadow-sm">
              lanjutkan kebaikan
            </span>
          </span>
        </h1>

        {/* Lead Paragraph */}
        <p className="text-base sm:text-lg text-[#3A4B66] leading-relaxed max-w-2xl mt-1">
          SUARA menghubungkan donatur dengan pelaku usaha kecil terdampak bencana
          yang butuh modal untuk pulih. Hibah modal, bukan pinjaman.
        </p>

        {/* Primary & Secondary Action Buttons */}
        <div className="w-full flex flex-col sm:flex-row gap-3 pt-2">
          <Link
            href="/campaign"
            className="w-full sm:w-auto text-center bg-[#013394] hover:bg-[#012773] text-white font-semibold py-3.5 px-8 rounded-full shadow-suara transition-all transform active:scale-[0.99]"
          >
            Jelajahi campaign
          </Link>
          <Link
            href="/daftar"
            className="w-full sm:w-auto text-center border-2 border-[#013394] text-[#013394] hover:bg-[#EAF3FC] font-semibold py-3.5 px-8 rounded-full transition-all active:scale-[0.99]"
          >
            Daftar gratis
          </Link>
        </div>

        {/* Penerima Manfaat prompt link */}
        <div className="pt-1">
          <Link
            href="/daftar-penerima"
            className="text-xs font-semibold text-[#3A4B66] hover:text-[#013394] transition-colors inline-flex items-center gap-1"
          >
            <span>Pemilik usaha terdampak bencana?</span>
            <span className="text-[#013394] font-bold underline">Daftar sebagai Penerima Manfaat →</span>
          </Link>
        </div>

        {/* Verified Campaign Photo Card */}
        <div className="w-full mt-4 relative rounded-[22px] overflow-hidden shadow-suara bg-slate-100 group">
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full">
            <Image
              src="/images/bu-siti.jpg"
              alt="Warung Sembako Bu Siti - Penerima Manfaat SUARA"
              fill
              priority
              className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 896px"
            />
            {/* Gradient overlay at bottom for badge contrast */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />

            {/* Bottom floating verified badge */}
            <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4">
              <div className="bg-white/95 backdrop-blur-md text-[#013394] text-xs sm:text-sm font-semibold px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full shadow-lg flex items-center gap-2">
                <span className="flex items-center gap-1 text-[#0C7A53] font-bold">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Terverifikasi
                </span>
                <span className="text-[#3A4B66]/40">·</span>
                <span className="text-[#12233F]">Warung Sembako Bu Siti</span>
                <span className="text-[#3A4B66]/40">·</span>
                <span className="text-[#013394] font-bold">63%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
