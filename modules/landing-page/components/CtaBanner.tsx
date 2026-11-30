import React from "react";
import Link from "next/link";

interface CtaBannerProps {
  isGuest: boolean;
}

/**
 * Banner ajakan penutup (hanya tampil untuk tamu) dengan aksen kuning (#FEC028)
 * untuk tombol Daftar gratis dan tombol sekunder Masuk.
 */
export default function CtaBanner({ isGuest }: CtaBannerProps) {
  if (!isGuest) {
    return null;
  }

  return (
    <section className="bg-white py-10 md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        <div className="rounded-[28px] bg-[#013394] p-7 text-white shadow-suara md:flex md:items-center md:justify-between md:gap-8 md:p-12">
          <div className="max-w-xl">
            <h2 className="text-[26px] leading-[1.2] font-bold text-white md:text-[36px]">
              Siap bantu usaha bangkit?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#EAF2FF] md:text-lg">
              Daftar gratis atau masuk untuk mulai berdonasi.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row md:mt-0 md:shrink-0">
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-full bg-[#FEC028] px-7 py-3.5 text-base font-semibold text-[#013394] transition-opacity hover:opacity-95"
            >
              Daftar gratis
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-full border border-white/70 bg-transparent px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              Masuk
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
