"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useApp } from "@/context/AppContext";
import { LANDING_CONTAINER_CLASS } from "../utils/formatters";

export default function HeroSection() {
  const { user } = useApp();

  return (
    <section className="w-full bg-[#F7FAFE] pt-7 pb-12 sm:pt-10 sm:pb-16 lg:py-16">
      <div
        className={`${LANDING_CONTAINER_CLASS} grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center`}
      >
        {/* Kolom Kiri: Teks dan CTA */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-[#D5E3F5]/90 text-[#013394] text-xs font-semibold shadow-[0_2px_10px_-4px_rgba(1,51,148,0.12)]">
            Crowdfunding pemulihan usaha korban bencana
          </div>

          <h1 className="mt-4 text-[38px] sm:text-[48px] lg:text-[56px] xl:text-[62px] font-extrabold text-[#013394] leading-[1.08] tracking-tight">
            Bantu usaha bangkit,{" "}
            <span className="inline bg-[#FFE45C] text-[#013394] px-2.5 py-0.5 rounded-[10px] box-decoration-clone">
              lanjutkan kebaikan
            </span>
          </h1>

          <p className="mt-4 text-[16px] sm:text-[18px] text-[#3A4B66] leading-[1.65] max-w-xl">
            SUARA menghubungkan donatur dengan pelaku usaha kecil terdampak
            bencana yang butuh modal untuk pulih. Hibah modal, bukan pinjaman.
          </p>

          <div className="mt-6 w-full sm:w-auto flex flex-col sm:flex-row gap-3">
            <Link
              href="/campaign"
              className="w-full sm:w-auto text-center bg-[#013394] hover:bg-[#012773] text-white font-semibold text-base py-3.5 px-7 rounded-full shadow-suara transition-all active:scale-[0.99]"
            >
              Jelajahi campaign
            </Link>
            {!user.isLoggedIn && (
              <Link
                href="/register"
                className="w-full sm:w-auto text-center bg-white border-[1.5px] border-[#013394] text-[#013394] hover:bg-[#EAF3FC] font-semibold text-base py-3.5 px-7 rounded-full transition-all active:scale-[0.99]"
              >
                Daftar gratis
              </Link>
            )}
          </div>
        </div>

        {/* Kolom Kanan (Desktop) / Bawah (Mobile): Foto Campaign Terverifikasi */}
        <div className="lg:col-span-6 w-full">
          <div className="relative rounded-[22px] overflow-hidden shadow-suara bg-[#EAF3FC] aspect-[16/10] lg:aspect-[5/4] w-full">
            <Image
              src="/images/bu-siti.jpg"
              alt="Warung Sembako Bu Siti - Penerima manfaat SUARA terverifikasi"
              fill
              priority
              className="object-cover object-center scale-[1.04]"
              sizes="(max-width: 1024px) 100vw, 560px"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />

            <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
              <div className="bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 sm:py-2.5 shadow-md text-xs sm:text-[13px] text-[#3A4B66] truncate">
                <span className="font-bold text-[#013394]">Terverifikasi</span>
                <span className="mx-1.5 text-[#3A4B66]/50">·</span>
                <span className="text-[#12233F] font-medium">
                  Warung Sembako Bu Siti
                </span>
                <span className="mx-1.5 text-[#3A4B66]/50">·</span>
                <span className="font-semibold text-[#12233F]">63%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
