import React from "react";
import Link from "next/link";
import Image from "next/image";

/**
 * Footer resmi SUARA persis mengikuti mo1-landing-page.html.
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
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p>Bantu usaha bangkit, lanjutkan kebaikan.</p>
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
            <h4>Akun</h4>
            <ul>
              <li>
                <Link href="/login">Masuk</Link>
              </li>
              <li>
                <Link href="/register">Daftar gratis</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
