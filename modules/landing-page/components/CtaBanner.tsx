import React from "react";
import Link from "next/link";

interface CtaBannerProps {
  isGuest: boolean;
}

/**
 * Banner ajakan penutup persis mengikuti mo1-landing-page.html (tampil untuk tamu).
 */
export default function CtaBanner({ isGuest }: CtaBannerProps) {
  if (!isGuest) {
    return null;
  }

  return (
    <div className="cta-section-wrapper">
      <div className="lp-container">
        <div className="cta-banner">
          <div className="cta-banner-text">
            <h2>
              Siap bantu usaha
              <br />
              bangkit?
            </h2>
            <p>Daftar gratis atau masuk untuk mulai berdonasi.</p>
          </div>
          <div className="cta-banner-actions">
            <Link href="/register" className="lp-btn lp-btn-yellow">
              Daftar gratis
            </Link>
            <Link href="/login" className="lp-btn lp-btn-outline-white">
              Masuk
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
