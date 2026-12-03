"use client";

import React from "react";
import "@/modules/landing-page/styles/landing.css";
import { useApp } from "@/context/AppContext";
import LandingAppBar from "@/modules/landing-page/components/LandingAppBar";
import LandingFooter from "@/modules/landing-page/components/LandingFooter";

interface PublicPageShellProps {
  children: React.ReactNode;
}

/**
 * Wrapper halaman publik (/tentang-kami, /cara-kerja, /faq) agar navbar
 * dan footer SUARA tetap tampil konsisten di semua halaman tersebut.
 */
export default function PublicPageShell({ children }: PublicPageShellProps) {
  const { user } = useApp();
  const isGuest = !user.isLoggedIn;

  return (
    <div className="suara-landing-root flex min-h-screen flex-col">
      <header className="bg-[#07215C] text-white">
        <div className="lp-container">
          <LandingAppBar isGuest={isGuest} userName={user.name} />
        </div>
      </header>

      <main className="flex-1 bg-[#F7FAFE]">{children}</main>

      <LandingFooter />
    </div>
  );
}
