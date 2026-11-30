import React from "react";
import Link from "next/link";

export default function CtaBanner() {
  return (
    <section className="py-8 sm:py-12">
      <div className="bg-[#013394] rounded-[28px] p-6 sm:p-10 text-white shadow-suara flex flex-col items-stretch gap-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
            Siap bantu usaha bangkit?
          </h2>
          <p className="text-sm sm:text-base text-blue-100/90 mt-2">
            Daftar gratis atau masuk untuk mulai berdonasi.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/daftar"
            className="w-full sm:w-auto flex-1 text-center bg-[#FEC028] hover:bg-[#f5b721] text-[#12233F] font-bold py-3.5 px-6 rounded-full shadow-md transition-all active:scale-[0.99]"
          >
            Daftar gratis
          </Link>
          <Link
            href="/masuk"
            className="w-full sm:w-auto flex-1 text-center border-2 border-white hover:bg-white/10 text-white font-bold py-3.5 px-6 rounded-full transition-all active:scale-[0.99]"
          >
            Masuk
          </Link>
        </div>

        <div className="pt-2 border-t border-white/15 text-center sm:text-left">
          <p className="text-xs text-blue-100/80">
            Punya usaha yang terdampak bencana?{" "}
            <Link
              href="/daftar-penerima"
              className="text-[#FEC028] hover:underline font-bold"
            >
              Daftar sebagai Penerima Manfaat →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
