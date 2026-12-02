"use client";

import React, { useState } from "react";
import Link from "next/link";
import Logo from "../ui/Logo";
import { useApp } from "@/context/AppContext";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, getLevelInfo, loggedOutNotice, clearLoggedOutNotice } = useApp();
  const levelInfo = getLevelInfo(user.totalDonation);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#F7FAFE]/95 backdrop-blur-md border-b border-[#D5E3F5]/60 transition-all">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <Logo size="md" />

          {/* Desktop Navigation */}
          <div className="hidden sm:flex items-center gap-3 lg:gap-5">
            <Link
              href="/campaign"
              className="text-xs font-semibold text-[#3A4B66] hover:text-[#013394] px-2.5 py-1.5 rounded-full hover:bg-[#EAF3FC] transition-colors"
            >
              Jelajahi
            </Link>

            <Link
              href="/impact-tracker"
              className="text-xs font-semibold text-[#3A4B66] hover:text-[#013394] px-2.5 py-1.5 rounded-full hover:bg-[#EAF3FC] transition-colors"
            >
              Impact Tracker
            </Link>

            <Link
              href="/penerima"
              className="text-xs font-semibold text-[#3A4B66] hover:text-[#013394] px-2.5 py-1.5 rounded-full hover:bg-[#EAF3FC] transition-colors"
            >
              Penerima Manfaat
            </Link>

            <div className="h-4 w-[1px] bg-[#D5E3F5]" />

            {user.isLoggedIn ? (
              <Link
                href="/profil"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#D5E3F5] hover:border-[#013394] transition-all shadow-sm"
              >
                <div className="w-6 h-6 rounded-full bg-[#013394] text-white text-[11px] font-bold flex items-center justify-center">
                  {levelInfo.hasCrown ? "👑" : user.name.charAt(0)}
                </div>
                <div className="text-left">
                  <span className="text-xs font-bold text-[#12233F] block leading-none">
                    {user.name.split(" ")[0]}
                  </span>
                  <span className="text-[10px] text-[#013394] font-medium leading-none">
                    {levelInfo.levelName}
                  </span>
                </div>
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/masuk"
                  className="text-sm font-semibold text-[#013394] hover:text-[#012773] transition-colors py-1.5 px-2"
                >
                  Masuk
                </Link>
                <Link
                  href="/daftar"
                  className="inline-flex items-center justify-center text-sm font-semibold text-[#013394] border-2 border-[#013394] hover:bg-[#013394] hover:text-white transition-all px-4 py-1.5 rounded-full shadow-sm"
                >
                  Daftar
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex sm:hidden items-center gap-2">
            {user.isLoggedIn ? (
              <Link
                href="/profil"
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#D5E3F5] text-xs font-bold text-[#013394]"
              >
                <span>{levelInfo.hasCrown ? "👑" : "★"}</span>
                <span>{user.name.split(" ")[0]}</span>
              </Link>
            ) : (
              <>
                <Link href="/masuk" className="text-xs font-bold text-[#013394] py-1.5 px-2">
                  Masuk
                </Link>
                <Link
                  href="/daftar"
                  className="text-xs font-bold text-[#013394] border border-[#013394] px-3 py-1 rounded-full hover:bg-[#013394] hover:text-white"
                >
                  Daftar
                </Link>
              </>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-[#013394] rounded-lg hover:bg-[#EAF3FC]"
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden bg-white border-b border-[#D5E3F5] px-4 py-3 space-y-1.5 animate-in slide-in-from-top duration-200">
            <Link
              href="/campaign"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-xl text-sm font-semibold text-[#12233F] hover:bg-[#EAF3FC]"
            >
              <span>Jelajahi Campaign</span>
              <span className="text-xs text-[#013394] font-bold">Cari Usaha →</span>
            </Link>

            <Link
              href="/impact-tracker"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-xl text-sm font-semibold text-[#12233F] hover:bg-[#EAF3FC]"
            >
              <span>Impact Tracker</span>
              <span className="text-xs text-[#013394] font-bold">Pantau Dana →</span>
            </Link>

            <Link
              href="/profil"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-xl text-sm font-semibold text-[#12233F] hover:bg-[#EAF3FC]"
            >
              <span>Profil & Riwayat Donasi</span>
              <span className="text-xs text-[#013394] font-bold">Level & Badge →</span>
            </Link>

            <Link
              href="/voucher"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-xl text-sm font-semibold text-[#12233F] hover:bg-[#EAF3FC]"
            >
              <span>Voucher Mitra</span>
              <span className="text-xs text-[#013394] font-bold">Apresiasi →</span>
            </Link>

            <div className="h-[1px] bg-slate-100 my-1" />

            <div className="text-[11px] font-bold uppercase tracking-wider text-[#3A4B66] px-2 pt-1">
              Penerima Manfaat
            </div>

            <Link
              href="/penerima"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-xl text-sm font-semibold text-[#12233F] hover:bg-[#EAF3FC]"
            >
              <span>Dashboard & Update Usaha</span>
              <span className="text-xs text-[#013394] font-bold">Kelola →</span>
            </Link>

            <Link
              href="/kyc"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-xl text-sm font-semibold text-[#12233F] hover:bg-[#EAF3FC]"
            >
              <span>Verifikasi KYC Usaha</span>
              <span className="text-xs text-[#013394] font-bold">Verifikasi →</span>
            </Link>
          </div>
        )}
      </header>

      {/* Wireframe Banner: "Kamu sudah keluar dari akun." (Screen 3 in MO4 & Screen 5 in MO17) */}
      {loggedOutNotice && (
        <div className="bg-[#12233F] text-white px-4 py-2.5 text-xs flex items-center justify-between shadow-md animate-in slide-in-from-top">
          <div className="max-w-4xl mx-auto w-full flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-emerald-400">✓</span>
              <span>{loggedOutNotice}</span>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/campaign" className="font-bold underline text-blue-200 hover:text-white">
                Jelajahi Campaign
              </Link>
              <button
                onClick={clearLoggedOutNotice}
                className="text-slate-400 hover:text-white p-1"
                aria-label="Tutup"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
