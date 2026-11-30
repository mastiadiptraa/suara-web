import React from "react";
import Link from "next/link";

interface SuaraLogoProps {
  variant?: "default" | "white";
  className?: string;
}

/**
 * Logo horizontal resmi SUARA (ikon hati-tangan-sinar + logotype).
 * Latar terang memakai warna merek; latar gelap memakai putih penuh.
 */
export default function SuaraLogo({
  variant = "default",
  className = "",
}: SuaraLogoProps) {
  const isWhite = variant === "white";
  const primaryColor = isWhite ? "#FFFFFF" : "#013394";
  const secondaryColor = isWhite ? "#FFFFFF" : "#3DABFA";
  const accentColor = isWhite ? "#FFFFFF" : "#FEC028";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 shrink-0 transition-opacity hover:opacity-90 ${className}`}
      aria-label="SUARA - Beranda"
    >
      {/* Heart + Hand + Rays Mark */}
      <svg
        width="32"
        height="30"
        viewBox="0 0 64 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-7 w-auto sm:h-8"
      >
        {/* Top three rays */}
        <path
          d="M21 12.5C19.8 10.2 19.6 7.8 21.3 6.8C23 5.8 24.8 7.5 25.7 9.9C26.4 11.7 25.3 13.5 23.7 13.8C22.4 14 21.5 13.4 21 12.5Z"
          fill={accentColor}
        />
        <path
          d="M32 11C30.3 11 29.4 9.5 29.4 6.6C29.4 3.7 30.4 2 32 2C33.6 2 34.6 3.7 34.6 6.6C34.6 9.5 33.7 11 32 11Z"
          fill={accentColor}
        />
        <path
          d="M43 12.5C42.5 13.4 41.6 14 40.3 13.8C38.7 13.5 37.6 11.7 38.3 9.9C39.2 7.5 41 5.8 42.7 6.8C44.4 7.8 44.2 10.2 43 12.5Z"
          fill={accentColor}
        />

        {/* Left wing of heart */}
        <path
          d="M15.8 41.3C10.4 35.6 8 30.1 8 24.5C8 17.5 13.3 12.6 19.7 12.6C24.6 12.6 28.4 15.2 31.2 19.6C32.4 21.5 31.4 24.1 29.3 24.8C27.5 25.4 25.8 24.6 24.7 22.8C23.4 20.7 21.7 19.5 19.6 19.5C16.7 19.5 14.7 21.7 14.7 24.7C14.7 28.6 16.5 32.3 20.5 36.2L15.8 41.3Z"
          fill={primaryColor}
        />

        {/* Right wing of heart */}
        <path
          d="M48.8 34.1C53.2 29.7 56 26.2 56 21.9C56 16.4 51.3 12.6 45.2 12.6C40.1 12.6 36.2 15.3 33.3 19.4C32.1 21.1 32.7 23.5 34.5 24.4C36.4 25.3 38.4 24.5 39.7 22.7C41 20.8 42.7 19.5 45.1 19.5C47.7 19.5 49.4 21.1 49.4 23.4C49.4 25.8 47.4 28.1 44.2 30.8L48.8 34.1Z"
          fill={secondaryColor}
        />

        {/* Cradling hand forming lower heart */}
        <path
          d="M19.1 44.8C17.4 43.2 18.6 40.3 20.8 40.3C22.4 40.3 24 40.9 25.7 41.4C29.4 42.5 32.9 41.3 35.8 38.9C37.2 37.8 38.2 36.7 38.8 35.8C39.8 34.3 38.3 32.7 36.6 33.4C34.2 34.3 32.1 35.6 29.4 36.7C27.9 37.3 26.6 35.9 27.6 34.6C30.4 30.8 34.9 27.8 40.5 27.2C43.1 26.9 45.7 28 47.3 29.9C49.1 28.4 51.5 28.7 52.8 30.5C54.6 33.1 53.7 37.4 49.7 42.3C44.9 48.1 37.6 53.4 33.2 55.6C32.4 56 31.5 56 30.7 55.6C26.9 53.6 22.3 48.1 19.1 44.8Z"
          fill={primaryColor}
        />
      </svg>

      {/* Wordmark */}
      <span className="inline-flex items-baseline font-extrabold tracking-tight text-[21px] sm:text-[23px] leading-none">
        <span style={{ color: primaryColor }}>SU</span>
        <span className="relative inline-block" style={{ color: primaryColor }}>
          A
          {!isWhite && (
            <svg
              width="18"
              height="9"
              viewBox="0 0 22 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="absolute -bottom-[1px] -left-[1px] w-[17px] h-auto pointer-events-none"
            >
              <path
                d="M2 8.5C6.5 3.5 13 1.5 20 2.5C14.5 4.2 9.5 6.3 5 9.2L2 8.5Z"
                fill={accentColor}
              />
            </svg>
          )}
        </span>
        <span style={{ color: primaryColor }}>RA</span>
      </span>
    </Link>
  );
}
