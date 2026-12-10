import React from "react";
import Link from "next/link";
import Image from "next/image";

/**
 * Footer resmi SUARA responsif untuk mobile dan desktop.
 */
export default function LandingFooter() {
  return (
    <footer id="faq" className="lp-footer">
      <div className="lp-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand-logo" aria-label="SUARA - Beranda">
              <Image
                src="/images/logo.png"
                alt="Logo SUARA"
                width={120}
                height={42}
                className="h-9 sm:h-10 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p>Bantu usaha bangkit, lanjutkan kebaikan.</p>
            <a
              href="mailto:official.suara2026@gmail.com"
              className="footer-contact-link"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>official.suara2026@gmail.com</span>
            </a>
            <p className="footer-disclaimer">
              Nama, foto, dan angka campaign adalah data ilustrasi.
            </p>
          </div>

          <div className="footer-col">
            <h4>Jelajahi</h4>
            <ul>
              <li>
                <a href="#tentang">Tentang SUARA</a>
              </li>
              <li>
                <Link href="/campaign">Campaign</Link>
              </li>
              <li>
                <Link href="/impact-tracker">Impact Tracker</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Transparansi</h4>
            <ul>
              <li>
                <a href="#transparansi">Laporan dana</a>
              </li>
              <li>
                <a href="#transparansi">Verifikasi</a>
              </li>
              <li>
                <a href="#transparansi">Izin PUB</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Akun &amp; Penerima</h4>
            <ul>
              <li>
                <Link href="/login">Masuk</Link>
              </li>
              <li>
                <Link href="/register">Daftar gratis</Link>
              </li>
              <li>
                <Link href="/penerima">Dashboard Penerima</Link>
              </li>
              <li>
                <Link href="/kyc">Verifikasi KYC</Link>
              </li>
              <li>
                <a href="mailto:official.suara2026@gmail.com">
                  Hubungi kami
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
