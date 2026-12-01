import React from "react";
import Link from "next/link";
import Image from "next/image";

interface LandingAppBarProps {
  isGuest: boolean;
  userName: string;
}

/**
 * Navigation Bar persis mengikuti mo1-landing-page.html
 * dengan logo SVG SUARA, 5 tautan menu (Tentang, Transparansi, Campaign, Fitur, FAQ),
 * dan tombol aksi Masuk + Buat akun.
 */
export default function LandingAppBar({
  isGuest,
  userName,
}: LandingAppBarProps) {
  return (
    <nav className="lp-navbar" aria-label="Navigasi utama">
      <div className="nav-left">
        <Link href="/" className="brand-logo" aria-label="SUARA - Beranda">
          <Image
            src="/images/logo.png"
            alt="Logo SUARA"
            width={120}
            height={42}
            className="h-9 w-auto object-contain brightness-0 invert"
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
            <a href="#faq">FAQ</a>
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
              Buat akun &rarr;
            </Link>
          </>
        ) : (
          <>
            <Link href="/campaign" className="lp-btn lp-btn-outline-white">
              Jelajahi
            </Link>
            <Link href="/profil" className="lp-btn lp-btn-yellow">
              {userName || "Profil"}
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
