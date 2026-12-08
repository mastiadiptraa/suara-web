"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import OtpInput from "./OtpInput";
import LegalDocumentModal, {
  type LegalDocType,
} from "@/shared/components/LegalDocumentModal";
import { useApp } from "@/context/AppContext";

type RegisterStep = "form" | "otp" | "success" | "already_registered";

export default function RegisterDonatur() {
  const router = useRouter();
  const { loginDonatur, refreshBootstrap } = useApp();
  const searchParams = useSearchParams();
  const fromDonasi = searchParams.get("from") === "donasi";

  const [step, setStep] = useState<RegisterStep>("form");
  const [name, setName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [legalModalDoc, setLegalModalDoc] = useState<LegalDocType | null>(null);

  // Errors
  const [errors, setErrors] = useState<{
    name?: string;
    identifier?: string;
    agreed?: string;
    otp?: string;
  }>({});

  // OTP state
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(45);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Timer countdown for OTP
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === "otp" && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  // Validation
  const validateForm = () => {
    const newErrors: typeof errors = {};
    if (!name.trim()) {
      newErrors.name = "Nama wajib diisi";
    }

    const trimmedIdent = identifier.trim();
    if (!trimmedIdent) {
      newErrors.identifier = "Email atau nomor ponsel wajib diisi";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^(\+62|62|08)[0-9]{8,13}$/;
      if (!emailRegex.test(trimmedIdent) && !phoneRegex.test(trimmedIdent)) {
        newErrors.identifier = "Format email atau nomor ponsel tidak valid";
      }
    }

    if (!agreed) {
      newErrors.agreed = "Setujui syarat dan ketentuan untuk melanjutkan";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/auth/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: identifier.trim(),
          purpose: "register_donatur",
          name: name.trim(),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        code?: string;
        error?: string;
      };

      if (res.status === 409 || data.code === "ALREADY_REGISTERED") {
        setStep("already_registered");
      } else if (!res.ok) {
        setErrors({
          identifier: data.error || "Gagal memproses pendaftaran.",
        });
      } else {
        setStep("otp");
        setTimer(45);
        setOtp(["", "", "", "", "", ""]);
        setErrors({});
      }
    } catch {
      setErrors({ identifier: "Koneksi bermasalah. Coba lagi." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async () => {
    const fullOtp = otp.join("");
    if (fullOtp.length < 6) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: identifier.trim(),
          code: fullOtp,
          purpose: "register_donatur",
          name: name.trim(),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        user?: {
          name: string;
          email: string;
          role: "donatur" | "penerima";
          totalDonation: number;
        };
      };

      if (!res.ok || !data.user) {
        setErrors({
          otp: data.error || "Kode OTP salah atau sudah kedaluwarsa.",
        });
      } else {
        setErrors({});
        loginDonatur({
          name: data.user.name,
          email: data.user.email,
          role: data.user.role,
          totalDonation: data.user.totalDonation,
          skipRemoteDemoLogin: true,
        });
        await refreshBootstrap();
        setStep("success");
      }
    } catch {
      setErrors({ otp: "Gagal memverifikasi OTP. Periksa koneksi Anda." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendOtp = () => {
    setTimer(45);
    setOtp(["", "", "", "", "", ""]);
    setErrors({});
  };

  return (
    <div className="min-h-dvh bg-[#F7FAFE] flex flex-col justify-center py-4 sm:py-6 px-3 sm:px-6">
      <div className="w-full max-w-md mx-auto bg-white border border-[#D5E3F5] rounded-[24px] sm:rounded-[28px] shadow-suara-card p-5 sm:p-8">
        {/* ================= STEP 1: FORM REGISTER ================= */}
        {step === "form" && (
          <div>
            {/* AppBar Navigation */}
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
              <h1 className="text-lg font-bold text-[#12233F]">Daftar</h1>
            </div>

            {/* Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold text-[#013394] tracking-tight">
                Buat akun donatur
              </h2>
              <p className="text-sm text-[#3A4B66] mt-1.5 leading-relaxed">
                Daftar agar donasi, level, dan pembaruan dampakmu tercatat.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleFormSubmit} className="space-y-4">
              {/* Nama */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1.5">
                  Nama
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Budi Santoso"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  className={`w-full px-4 py-3 rounded-[16px] text-base sm:text-sm border-2 outline-none transition-all ${
                    errors.name
                      ? "border-[#C5221F] bg-red-50/30 focus:border-[#C5221F]"
                      : "border-[#D5E3F5] hover:border-[#3DABFA] focus:border-[#013394] focus:ring-2 focus:ring-[#013394]/15"
                  }`}
                />
                {errors.name && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1 flex items-center gap-1">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C5221F]" />
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email atau nomor ponsel */}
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
                    if (errors.identifier) setErrors({ ...errors, identifier: undefined });
                  }}
                  className={`w-full px-4 py-3 rounded-[16px] text-base sm:text-sm border-2 outline-none transition-all ${
                    errors.identifier
                      ? "border-[#C5221F] bg-red-50/30 focus:border-[#C5221F]"
                      : "border-[#D5E3F5] hover:border-[#3DABFA] focus:border-[#013394] focus:ring-2 focus:ring-[#013394]/15"
                  }`}
                />
                {errors.identifier ? (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1 flex items-center gap-1">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C5221F]" />
                    {errors.identifier}
                  </p>
                ) : (
                  <p className="text-xs text-[#3A4B66]/80 mt-1">
                    Kode OTP akan dikirim ke email atau nomor ini.
                  </p>
                )}
              </div>

              {/* Checkbox Syarat & Ketentuan */}
              <div className="pt-1">
                <div className="flex items-start gap-3">
                  <input
                    id="register-donatur-agreed"
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => {
                      setAgreed(e.target.checked);
                      if (errors.agreed) setErrors({ ...errors, agreed: undefined });
                    }}
                    className="mt-0.5 w-4 h-4 rounded text-[#013394] border-[#D5E3F5] focus:ring-[#013394] cursor-pointer"
                  />
                  <div className="text-xs text-[#3A4B66] leading-relaxed">
                    <label
                      htmlFor="register-donatur-agreed"
                      className="cursor-pointer"
                    >
                      Saya telah membaca dan menyetujui{" "}
                    </label>
                    <button
                      type="button"
                      onClick={() => setLegalModalDoc("syarat-ketentuan")}
                      className="font-semibold text-[#013394] underline hover:text-[#3DABFA] cursor-pointer"
                    >
                      Syarat &amp; Ketentuan
                    </button>{" "}
                    <span>serta </span>
                    <button
                      type="button"
                      onClick={() => setLegalModalDoc("kebijakan-privasi")}
                      className="font-semibold text-[#013394] underline hover:text-[#3DABFA] cursor-pointer"
                    >
                      Kebijakan Privasi
                    </button>{" "}
                    <label
                      htmlFor="register-donatur-agreed"
                      className="cursor-pointer"
                    >
                      yang berlaku.
                    </label>
                  </div>
                </div>
                {errors.agreed && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1 flex items-center gap-1">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C5221F]" />
                    {errors.agreed}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-4 bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all disabled:opacity-50 active:scale-[0.99]"
              >
                {isSubmitting ? "Memproses…" : "Daftar"}
              </button>
            </form>

            {/* Bottom links */}
            <div className="mt-6 text-center text-sm text-[#3A4B66] space-y-2">
              <p>
                Sudah punya akun?{" "}
                <Link
                  href={fromDonasi ? "/masuk?from=donasi" : "/masuk"}
                  className="font-bold text-[#013394] hover:underline"
                >
                  Masuk
                </Link>
              </p>
              <div className="pt-3 border-t border-[#D5E3F5]/60">
                <Link
                  href="/daftar-penerima"
                  className="text-xs font-semibold text-[#3A4B66] hover:text-[#013394] transition-colors"
                >
                  Pemilik usaha terdampak?{" "}
                  <span className="text-[#013394] underline">
                    Daftar sebagai Penerima Manfaat
                  </span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 2: OTP VERIFICATION ================= */}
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

            {/* OTP 6-box input */}
            <div className="my-6">
              <OtpInput
                value={otp}
                onChange={(val) => {
                  setOtp(val);
                  if (errors.otp) setErrors({ ...errors, otp: undefined });
                }}
                hasError={Boolean(errors.otp)}
                disabled={isSubmitting}
              />
              {errors.otp && (
                <p className="text-xs text-[#C5221F] font-semibold mt-2 text-center">
                  {errors.otp}
                </p>
              )}
              <p className="text-[11px] text-[#3A4B66]/85 mt-2.5 text-center bg-[#F7FAFE] border border-[#D5E3F5] rounded-xl px-3 py-2">
                Mode prototipe: ketik 6 angka bebas (contoh{" "}
                <span className="font-mono font-bold text-[#013394]">123456</span>
                ), selain <span className="font-mono">482917</span> /{" "}
                <span className="font-mono">000000</span>.
              </p>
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

        {/* ================= STEP 3: AKUN AKTIF (SUCCESS) ================= */}
        {step === "success" && (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#DDF5EA] text-[#0C7A53] flex items-center justify-center mx-auto mb-4 shadow-sm">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-extrabold text-[#12233F] tracking-tight">
              Akun aktif
            </h2>
            <p className="text-sm text-[#3A4B66] mt-2 max-w-xs mx-auto leading-relaxed">
              Kamu sudah masuk. Donasi, level, dan pembaruan dampakmu akan tercatat di akunmu.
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

        {/* ================= STEP 4: SUDAH TERDAFTAR ================= */}
        {step === "already_registered" && (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#EAF3FC] text-[#013394] flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-extrabold text-[#12233F] tracking-tight">
              Email ini sudah terdaftar
            </h2>
            <p className="text-sm text-[#3A4B66] mt-2 max-w-xs mx-auto leading-relaxed">
              <span className="font-semibold text-[#12233F]">{identifier}</span> sudah dipakai untuk akun SUARA. Masuk untuk melanjutkan.
            </p>

            <div className="mt-8 space-y-3">
              <Link
                href={`/masuk?ident=${encodeURIComponent(identifier)}`}
                className="block w-full bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all"
              >
                Masuk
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
      </div>
      <LegalDocumentModal
        docType={legalModalDoc}
        onClose={() => setLegalModalDoc(null)}
        onAgree={() => {
          setAgreed(true);
          if (errors.agreed) setErrors({ ...errors, agreed: undefined });
        }}
      />
    </div>
  );
}
