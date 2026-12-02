"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface LandingAppBarProps {
  isGuest: boolean;
  userName: string;
}

/**
 * Navigation Bar responsif untuk Landing Page (desktop + drawer menu mobile HP).
 */
export default function LandingAppBar({
  isGuest,
  userName,
}: LandingAppBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="relative">
      <nav className="lp-navbar" aria-label="Navigasi utama">
        <div className="nav-left">
          <Link href="/" className="brand-logo" aria-label="SUARA - Beranda">
            <Image
              src="/images/LOGO.png"
              alt="Logo SUARA"
              width={120}
              height={42}
              className="h-7 sm:h-9 w-auto object-contain brightness-0 invert"
              priority
            />
          </Link>

          <ul className="nav-links">
            <li>
              <a href="#tentang">Tentang</a>
            </li>
            <li>
              <a href="#transparansi">Transparansi</a>
            </li>
            <li>
              <a href="#campaign">Campaign</a>
            </li>
            <li>
              <a href="#fitur">Fitur</a>
            </li>
            <li>
              <Link href="/penerima">Penerima</Link>
            </li>
          </ul>
        </div>

        <div className="nav-actions">
          {isGuest ? (
            <>
              <Link href="/login" className="lp-btn lp-btn-outline-white">
                Masuk
              </Link>
              <Link href="/register" className="lp-btn lp-btn-yellow">
                <span className="hidden sm:inline">Buat akun &rarr;</span>
                <span className="sm:hidden">Daftar</span>
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/campaign"
                className="lp-btn lp-btn-outline-white hidden sm:inline-flex"
              >
                Jelajahi
              </Link>
              <Link
                href="/profil"
                className="lp-btn lp-btn-yellow max-w-[120px] sm:max-w-none truncate"
              >
                <span className="truncate">
                  {userName ? userName.split(" ")[0] : "Profil"}
                </span>
              </Link>
            </>
          )}

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lp-mobile-toggle"
            aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileMenuOpen}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lp-mobile-drawer">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-white/15 text-xs font-semibold">
            <a
              href="#tentang"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl bg-white/10 px-3 py-2.5 text-white hover:bg-white/20"
            >
              Tentang SUARA
            </a>
            <a
              href="#transparansi"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl bg-white/10 px-3 py-2.5 text-white hover:bg-white/20"
            >
              Transparansi
            </a>
            <a
              href="#campaign"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl bg-white/10 px-3 py-2.5 text-white hover:bg-white/20"
            >
              Campaign Terkini
            </a>
            <a
              href="#fitur"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl bg-white/10 px-3 py-2.5 text-white hover:bg-white/20"
            >
              Fitur Utama
            </a>
          </div>

          <div className="pt-3 space-y-2 text-xs font-semibold">
            <Link
              href="/campaign"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-[#0D3894] font-bold"
            >
              <span>Jelajahi Semua Campaign</span>
              <span>&rarr;</span>
            </Link>
            <Link
              href="/impact-tracker"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-xl bg-white/10 px-3.5 py-2.5 text-white"
            >
              <span>Impact Tracker</span>
              <span>&rarr;</span>
            </Link>
            <Link
              href="/penerima"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-xl bg-white/10 px-3.5 py-2.5 text-white"
            >
              <span>Portal Penerima &amp; Upload Foto</span>
              <span>&rarr;</span>
            </Link>
            <Link
              href="/kyc"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-xl bg-white/10 px-3.5 py-2.5 text-white"
            >
              <span>Verifikasi KYC Penerima</span>
              <span>&rarr;</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
