import React from "react";
import Link from "next/link";
import Image from "next/image";

interface LandingAppBarProps {
  isGuest: boolean;
  userName: string;
}

/**
 * Bilah navigasi atas untuk Landing Page.
 * Menampilkan tautan Masuk & Daftar khusus untuk tamu,
 * atau akses langsung ke Jelajahi & Profil bagi pengguna yang sudah masuk.
 */
export default function LandingAppBar({
  isGuest,
  userName,
}: LandingAppBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#D5E3F5] bg-[#F7FAFE]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:h-20 md:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 transition-opacity hover:opacity-90"
          aria-label="SUARA - Beranda"
        >
          <Image
            src="/images/LOGO.png"
            alt="Logo SUARA"
            width={130}
            height={42}
            className="h-8 w-auto object-contain md:h-9"
            priority
          />
        </Link>

        <nav className="flex items-center gap-3 md:gap-5" aria-label="Navigasi utama">
          {isGuest ? (
            <>
              <Link
                href="/login"
                className="px-3 py-2 text-sm font-semibold text-[#12233F] transition-colors hover:text-[#013394]"
              >
                Masuk
              </Link>
              <Link
                href="/register"
                className="rounded-full border border-[#013394] bg-white px-5 py-2 text-sm font-semibold text-[#013394] transition-colors hover:bg-[#EAF3FC]"
              >
                Daftar
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/campaign"
                className="px-3 py-2 text-sm font-semibold text-[#12233F] transition-colors hover:text-[#013394]"
              >
                Jelajahi
              </Link>
              <Link
                href="/profil"
                className="rounded-full bg-[#013394] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#01256E]"
              >
                {userName || "Profil"}
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
