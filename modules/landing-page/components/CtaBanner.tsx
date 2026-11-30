"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { LANDING_CONTAINER_CLASS } from "../utils/formatters";

export default function CtaBanner() {
  const { user } = useApp();

  // CtaBanner hanya tampil untuk tamu sesuai spesifikasi wireframe US-01
  if (user.isLoggedIn) {
    return null;
  }

  return (
    <section className="w-full bg-[#F7FAFE] pt-2 pb-14 sm:pb-20">
      <div className={LANDING_CONTAINER_CLASS}>
        <div className="bg-[#013394] rounded-[24px] p-7 sm:p-10 lg:p-12 text-white shadow-suara flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
          <div className="max-w-lg">
            <h2 className="text-[24px] sm:text-[32px] font-bold leading-[1.2] text-white">
              Siap bantu usaha bangkit?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-white/85 leading-relaxed">
              Daftar gratis atau masuk untuk mulai berdonasi.
            </p>
          </div>

          <div className="flex flex-col gap-3 w-full lg:w-[320px] shrink-0">
            <Link
              href="/register"
              className="w-full text-center bg-[#FEC028] hover:bg-[#f2b41d] text-[#013394] font-bold text-base py-3.5 px-6 rounded-full transition-colors"
            >
              Daftar gratis
            </Link>
            <Link
              href="/login"
              className="w-full text-center border-[1.5px] border-white hover:bg-white/10 text-white font-bold text-base py-3.5 px-6 rounded-full transition-colors"
            >
              Masuk
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
