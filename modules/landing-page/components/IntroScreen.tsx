"use client";

import React, { useCallback, useEffect, useState } from "react";

const INTRO_SESSION_KEY = "suara_intro_seen";

/**
 * Splash Screen / Intro Overlay layar penuh untuk halaman utama.
 * Muncul sekali per sesi tab (sessionStorage), menutup otomatis ~3 detik
 * dengan efek memudar, atau dapat dilewati langsung dengan klik di mana saja.
 */
export default function IntroScreen() {
  const [visible, setVisible] = useState<boolean>(false);
  const [fadingOut, setFadingOut] = useState<boolean>(false);

  const dismiss = useCallback(() => {
    setFadingOut(true);
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Abaikan jika sessionStorage tidak tersedia
    }
    window.setTimeout(() => {
      setVisible(false);
    }, 500);
  }, []);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    if (alreadySeen) return;

    const showTimer = window.setTimeout(() => {
      setVisible(true);
    }, 0);

    const autoCloseTimer = window.setTimeout(() => {
      dismiss();
    }, 2800);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(autoCloseTimer);
    };
  }, [dismiss]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Intro SUARA"
      onClick={dismiss}
      className={`fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center px-6 text-center transition-opacity duration-500 ${
        fadingOut ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(circle at 50% 45%, #0D3894 0%, #07215C 60%, #041438 100%)",
      }}
    >
      <div className="flex max-w-md flex-col items-center">
        {/* Judul Brand */}
        <h1
          className="text-4xl font-extrabold tracking-[0.2em] text-white md:text-5xl"
          style={{
            animation: "suaraIntroFadeScale 0.7s ease-out both",
          }}
        >
          SUARA
        </h1>

        {/* Garis pemisah aksen tipis */}
        <div
          aria-hidden="true"
          className="my-4 h-[2px] w-16 rounded-full bg-[#FEC028]/90"
          style={{
            animation: "suaraIntroFadeScale 0.7s ease-out 0.2s both",
          }}
        />

        {/* Tagline */}
        <p
          className="text-sm font-medium text-[#EAF2FF]/90 md:text-base"
          style={{
            animation: "suaraIntroFadeScale 0.7s ease-out 0.4s both",
          }}
        >
          Bantu usaha bangkit, lanjutkan kebaikan.
        </p>
      </div>

      {/* Petunjuk lewati di bagian bawah */}
      <p
        className="absolute bottom-8 text-xs font-medium text-white/60"
        style={{
          animation: "suaraIntroFadeScale 0.7s ease-out 0.4s both",
        }}
      >
        Ketuk di mana saja untuk melewati
      </p>

      <style jsx>{`
        @keyframes suaraIntroFadeScale {
          from {
            opacity: 0;
            transform: scale(0.94) translateY(8px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
