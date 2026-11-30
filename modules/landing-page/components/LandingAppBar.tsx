"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { LANDING_CONTAINER_CLASS } from "../utils/formatters";
import SuaraLogo from "./SuaraLogo";

export default function LandingAppBar() {
  const { user, getLevelInfo, loggedOutNotice, clearLoggedOutNotice } =
    useApp();
  const levelInfo = getLevelInfo(user.totalDonation);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#D5E3F5]/60">
        <div
          className={`${LANDING_CONTAINER_CLASS} h-16 flex items-center justify-between gap-4`}
        >
          <SuaraLogo variant="default" />

          {user.isLoggedIn ? (
            <div className="flex items-center gap-3">
              <Link
                href="/campaign"
                className="hidden sm:inline-flex text-xs font-semibold text-[#013394] hover:underline px-2 py-1"
              >
                Jelajahi campaign
              </Link>
              <Link
                href="/profil"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F7FAFE] border border-[#D5E3F5] hover:border-[#013394] transition-colors"
              >
                <span className="w-6 h-6 rounded-full bg-[#013394] text-white text-[11px] font-bold flex items-center justify-center">
                  {levelInfo.hasCrown ? "★" : user.name.charAt(0)}
                </span>
                <span className="text-xs font-bold text-[#12233F]">
                  {user.name.split(" ")[0]}
                </span>
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-3 sm:gap-4">
              <Link
                href="/login"
                className="text-sm font-semibold text-[#013394] hover:text-[#012773] px-2 py-1.5 transition-colors"
              >
                Masuk
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center justify-center text-sm font-semibold text-[#013394] border-[1.5px] border-[#013394] bg-white hover:bg-[#013394] hover:text-white px-5 py-1.5 rounded-full transition-colors"
              >
                Daftar
              </Link>
            </div>
          )}
        </div>
      </header>

      {loggedOutNotice && (
        <div className="bg-[#12233F] text-white py-2.5 text-xs shadow-md">
          <div
            className={`${LANDING_CONTAINER_CLASS} flex items-center justify-between gap-3`}
          >
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 font-bold">✓</span>
              <span>{loggedOutNotice}</span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/campaign"
                className="font-semibold underline text-[#3DABFA] hover:text-white"
              >
                Jelajahi Campaign
              </Link>
              <button
                type="button"
                onClick={clearLoggedOutNotice}
                className="text-slate-300 hover:text-white p-1"
                aria-label="Tutup pemberitahuan"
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
