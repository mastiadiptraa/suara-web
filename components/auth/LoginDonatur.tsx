"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import OtpInput from "./OtpInput";
import { useApp } from "@/context/AppContext";

type LoginStep = "form" | "otp" | "rate_limited" | "not_registered" | "success";

export default function LoginDonatur() {
  const router = useRouter();
  const { loginDonatur } = useApp();
  const searchParams = useSearchParams();
  const fromDonasi = searchParams.get("from") === "donasi";
  const initialIdent = searchParams.get("ident") || "";

  const [step, setStep] = useState<LoginStep>("form");
  const [identifier, setIdentifier] = useState(initialIdent);
  const [error, setError] = useState<string | null>(null);

  // OTP state
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(45);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [failAttempts, setFailAttempts] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Countdown timer for OTP
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === "otp" && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  // Rate limit countdown (5 minutes)
  const [lockoutTime, setLockoutTime] = useState(300);
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === "rate_limited" && lockoutTime > 0) {
      interval = setInterval(() => {
        setLockoutTime((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, lockoutTime]);

  const formatLockout = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `0${m}:${s < 10 ? `0${s}` : s}`;
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = identifier.trim();
    if (!trimmed) {
      setError("Email atau nomor ponsel wajib diisi");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^(\+62|62|08)[0-9]{8,13}$/;
    if (!emailRegex.test(trimmed) && !phoneRegex.test(trimmed)) {
      setError("Format email atau nomor ponsel tidak valid");
      return;
    }

    setError(null);
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      // Demo: trigger 'not_registered' if identifier contains 'baru' or 'belum'
      if (trimmed.toLowerCase().includes("baru") || trimmed.toLowerCase().includes("belum")) {
        setStep("not_registered");
      } else {
        setStep("otp");
        setTimer(45);
        setOtp(["", "", "", "", "", ""]);
        setOtpError(null);
      }
    }, 400);
  };

  const handleVerifyOtp = () => {
    const fullOtp = otp.join("");
    if (fullOtp.length < 6) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      // Demo: 482917 or 000000 triggers wrong OTP error
      if (fullOtp === "482917" || fullOtp === "000000") {
        const nextAttempts = failAttempts + 1;
        setFailAttempts(nextAttempts);

        if (nextAttempts >= 3) {
          setStep("rate_limited");
          setLockoutTime(300);
        } else {
          setOtpError("Kode OTP salah atau sudah kedaluwarsa.");
        }
      } else {
        setOtpError(null);
        loginDonatur({ email: identifier.trim() });
        setStep("success");
      }
    }, 400);
  };

  const handleResendOtp = () => {
    setTimer(45);
    setOtp(["", "", "", "", "", ""]);
    setOtpError(null);
  };

  return (
    <div className="min-h-screen bg-[#F7FAFE] flex flex-col justify-between py-6 px-4 sm:px-6">
      <div className="w-full max-w-md mx-auto bg-white border border-[#D5E3F5] rounded-[28px] shadow-suara-card p-6 sm:p-8 my-auto">
        {/* ================= SCREEN 1: FORM MASUK ================= */}
        {step === "form" && (
          <div>
            {/* AppBar */}
            <div className="flex items-center gap-3 mb-6 pb-2 border-b border-[#D5E3F5]/60">
              <button
                type="button"
                onClick={() => router.back()}
                className="w-9 h-9 rounded-full bg-[#EAF3FC] hover:bg-[#D5E3F5] text-[#013394] flex items-center justify-center transition-colors"
                aria-label="Kembali"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h1 className="text-lg font-bold text-[#12233F]">Masuk</h1>
            </div>

            {/* Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold text-[#013394] tracking-tight">
                Masuk ke SUARA
              </h2>
              <p className="text-sm text-[#3A4B66] mt-1.5 leading-relaxed">
                Masuk dengan email atau nomor ponsel yang sudah terdaftar.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1.5">
                  Email atau nomor ponsel
                </label>
                <input
                  type="text"
                  placeholder="nama@email.com atau 081234567890"
                  value={identifier}
                  onChange={(e) => {
                    setIdentifier(e.target.value);
                    if (error) setError(null);
                  }}
                  className={`w-full px-4 py-3 rounded-[16px] text-sm border-2 outline-none transition-all ${
                    error
                      ? "border-[#C5221F] bg-red-50/30 focus:border-[#C5221F]"
                      : "border-[#D5E3F5] hover:border-[#3DABFA] focus:border-[#013394] focus:ring-2 focus:ring-[#013394]/15"
                  }`}
                />
                {error ? (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1 flex items-center gap-1">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C5221F]" />
                    {error}
                  </p>
                ) : (
                  <p className="text-xs text-[#3A4B66]/80 mt-1">
                    Kami akan mengirim kode OTP ke email atau nomor ini.
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-4 bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all disabled:opacity-50 active:scale-[0.99]"
              >
                {isSubmitting ? "Memproses…" : "Kirim kode OTP"}
              </button>
            </form>

            {/* Links */}
            <div className="mt-6 text-center text-sm text-[#3A4B66] space-y-2">
              <p>
                Belum punya akun?{" "}
                <Link
                  href={fromDonasi ? "/daftar?from=donasi" : "/daftar"}
                  className="font-bold text-[#013394] hover:underline"
                >
                  Daftar
                </Link>
              </p>
              <div className="pt-3 border-t border-[#D5E3F5]/60">
                <Link
                  href="/daftar-penerima"
                  className="text-xs font-semibold text-[#3A4B66] hover:text-[#013394] transition-colors"
                >
                  Pemilik usaha?{" "}
                  <span className="text-[#013394] underline">
                    Masuk / Daftar sebagai Penerima Manfaat
                  </span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ================= SCREEN 2: OTP VERIFICATION ================= */}
        {step === "otp" && (
          <div>
            {/* AppBar */}
            <div className="flex items-center gap-3 mb-6 pb-2 border-b border-[#D5E3F5]/60">
              <button
                type="button"
                onClick={() => setStep("form")}
                className="w-9 h-9 rounded-full bg-[#EAF3FC] hover:bg-[#D5E3F5] text-[#013394] flex items-center justify-center transition-colors"
                aria-label="Kembali"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h1 className="text-lg font-bold text-[#12233F]">Verifikasi</h1>
            </div>

            {/* Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold text-[#013394] tracking-tight">
                Masukkan kode OTP
              </h2>
              <p className="text-sm text-[#3A4B66] mt-1.5 leading-relaxed">
                Kami mengirim kode 6 digit ke{" "}
                <span className="font-bold text-[#12233F]">{identifier}</span>. Kode berlaku 5 menit.
              </p>
            </div>

            {/* OTP Input */}
            <div className="my-6">
              <OtpInput
                value={otp}
                onChange={(val) => {
                  setOtp(val);
                  if (otpError) setOtpError(null);
                }}
                hasError={Boolean(otpError)}
                disabled={isSubmitting}
              />
              {otpError && (
                <p className="text-xs text-[#C5221F] font-semibold mt-2 text-center">
                  {otpError}
                </p>
              )}
            </div>

            {/* Timer / Resend */}
            <div className="text-center text-xs text-[#3A4B66] mb-6">
              {timer > 0 ? (
                <p>
                  Kirim ulang kode dalam{" "}
                  <span className="font-bold text-[#013394]">
                    00:{timer < 10 ? `0${timer}` : timer}
                  </span>
                </p>
              ) : (
                <button
                  type="button"
                  onClick={handleResendOtp}
                  className="font-bold text-[#013394] hover:underline"
                >
                  Kirim ulang OTP
                </button>
              )}
            </div>

            {/* Verify CTA */}
            <button
              type="button"
              onClick={handleVerifyOtp}
              disabled={otp.join("").length < 6 || isSubmitting}
              className="w-full bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all disabled:opacity-40 active:scale-[0.99]"
            >
              {isSubmitting ? "Memeriksa…" : "Verifikasi"}
            </button>

            {/* Back to form link */}
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setStep("form")}
                className="text-xs font-semibold text-[#013394] hover:underline"
              >
                Ubah email atau nomor
              </button>
            </div>
          </div>
        )}

        {/* ================= SCREEN 3: DIBATASI SEMENTARA ================= */}
        {step === "rate_limited" && (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#EAF3FC] text-[#013394] flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-extrabold text-[#12233F] tracking-tight">
              Terlalu banyak percobaan
            </h2>
            <p className="text-sm text-[#3A4B66] mt-2 max-w-xs mx-auto leading-relaxed">
              Demi keamanan, kamu bisa mencoba lagi dalam{" "}
              <span className="font-bold text-[#013394]">{formatLockout(lockoutTime)}</span>.
            </p>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                disabled={lockoutTime > 0}
                onClick={() => {
                  setStep("form");
                  setFailAttempts(0);
                }}
                className="block w-full bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all disabled:opacity-40"
              >
                Coba lagi dalam {formatLockout(lockoutTime)}
              </button>
              <button
                type="button"
                onClick={() => setStep("form")}
                className="text-xs font-semibold text-[#013394] hover:underline block mx-auto"
              >
                Kembali ke Masuk
              </button>
            </div>
          </div>
        )}

        {/* ================= SCREEN 4: BELUM TERDAFTAR ================= */}
        {step === "not_registered" && (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#EAF3FC] text-[#013394] flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-extrabold text-[#12233F] tracking-tight">
              Email ini belum terdaftar
            </h2>
            <p className="text-sm text-[#3A4B66] mt-2 max-w-xs mx-auto leading-relaxed">
              <span className="font-semibold text-[#12233F]">{identifier}</span> belum punya akun SUARA. Daftar untuk melanjutkan.
            </p>

            <div className="mt-8 space-y-3">
              <Link
                href={`/daftar?ident=${encodeURIComponent(identifier)}`}
                className="block w-full bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all"
              >
                Daftar
              </Link>
              <button
                type="button"
                onClick={() => setStep("form")}
                className="w-full border-2 border-[#013394] text-[#013394] hover:bg-[#EAF3FC] font-bold py-3.5 px-6 rounded-full transition-all"
              >
                Ubah data
              </button>
            </div>
          </div>
        )}

        {/* ================= SCREEN 5: LOGIN SUCCESS ================= */}
        {step === "success" && (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#DDF5EA] text-[#0C7A53] flex items-center justify-center mx-auto mb-4 shadow-sm">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-extrabold text-[#12233F] tracking-tight">
              Berhasil Masuk
            </h2>
            <p className="text-sm text-[#3A4B66] mt-2 max-w-xs mx-auto leading-relaxed">
              Sesi login aktif. Selamat datang kembali di SUARA.
            </p>

            <div className="mt-8 space-y-3">
              <Link
                href={fromDonasi ? "/campaign" : "/"}
                className="block w-full bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all"
              >
                {fromDonasi ? "Lanjut ke donasi" : "Ke Beranda"}
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
