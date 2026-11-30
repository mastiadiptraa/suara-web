"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import OtpInput from "./OtpInput";

type PenerimaRegisterStep = "form" | "otp" | "success" | "already_registered";

export default function RegisterPenerima() {
  const router = useRouter();

  const [step, setStep] = useState<PenerimaRegisterStep>("form");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);

  // Errors
  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    email?: string;
    agreed?: string;
    otp?: string;
  }>({});

  // OTP state
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(45);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === "otp" && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const validateForm = () => {
    const newErrors: typeof errors = {};
    if (!name.trim()) {
      newErrors.name = "Nama lengkap wajib diisi";
    }

    const trimmedPhone = phone.trim();
    const phoneRegex = /^(\+62|62|08)[0-9]{8,13}$/;
    if (!trimmedPhone) {
      newErrors.phone = "Nomor ponsel aktif wajib diisi";
    } else if (!phoneRegex.test(trimmedPhone)) {
      newErrors.phone = "Nomor ponsel tidak valid. Contoh: 081234567890";
    }

    const trimmedEmail = email.trim();
    if (trimmedEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmedEmail)) {
        newErrors.email = "Format email tidak valid. Contoh: nama@email.com";
      }
    }

    if (!agreed) {
      newErrors.agreed = "Setujui syarat dan ketentuan untuk melanjutkan";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      // Demo: phone containing '7890' triggers already registered
      if (phone.endsWith("7890") || phone.toLowerCase().includes("terdaftar")) {
        setStep("already_registered");
      } else {
        setStep("otp");
        setTimer(45);
        setOtp(["", "", "", "", "", ""]);
        setErrors({});
      }
    }, 400);
  };

  const handleVerifyOtp = () => {
    const fullOtp = otp.join("");
    if (fullOtp.length < 6) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      if (fullOtp === "482917" || fullOtp === "000000") {
        setErrors({ otp: "Kode OTP salah atau sudah kedaluwarsa." });
      } else {
        setErrors({});
        setStep("success");
      }
    }, 400);
  };

  const handleResendOtp = () => {
    setTimer(45);
    setOtp(["", "", "", "", "", ""]);
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-[#F7FAFE] flex flex-col justify-between py-6 px-4 sm:px-6">
      <div className="w-full max-w-md mx-auto bg-white border border-[#D5E3F5] rounded-[28px] shadow-suara-card p-6 sm:p-8 my-auto">
        {/* ================= STEP 1: FORM REGISTER PENERIMA ================= */}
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
              <h1 className="text-lg font-bold text-[#12233F]">Daftar Penerima Manfaat</h1>
            </div>

            {/* Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold text-[#013394] tracking-tight">
                Buat akun penerima manfaat
              </h2>
              <p className="text-sm text-[#3A4B66] mt-1.5 leading-relaxed">
                Akun ini untuk mengikuti verifikasi dan mengajukan campaign agar usahamu bisa bangkit.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleFormSubmit} className="space-y-4">
              {/* Nama Lengkap */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1.5">
                  Nama lengkap
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Siti Aminah"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  className={`w-full px-4 py-3 rounded-[16px] text-sm border-2 outline-none transition-all ${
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

              {/* Nomor ponsel aktif */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1.5">
                  Nomor ponsel aktif
                </label>
                <input
                  type="tel"
                  placeholder="081234567890"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                  }}
                  className={`w-full px-4 py-3 rounded-[16px] text-sm border-2 outline-none transition-all ${
                    errors.phone
                      ? "border-[#C5221F] bg-red-50/30 focus:border-[#C5221F]"
                      : "border-[#D5E3F5] hover:border-[#3DABFA] focus:border-[#013394] focus:ring-2 focus:ring-[#013394]/15"
                  }`}
                />
                {errors.phone ? (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1 flex items-center gap-1">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C5221F]" />
                    {errors.phone}
                  </p>
                ) : (
                  <p className="text-xs text-[#3A4B66]/80 mt-1">
                    Kode OTP akan dikirim ke nomor ini.
                  </p>
                )}
              </div>

              {/* Email (opsional) */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1.5">
                  Email <span className="font-normal text-slate-400 lowercase">(opsional)</span>
                </label>
                <input
                  type="email"
                  placeholder="nama@email.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  className={`w-full px-4 py-3 rounded-[16px] text-sm border-2 outline-none transition-all ${
                    errors.email
                      ? "border-[#C5221F] bg-red-50/30 focus:border-[#C5221F]"
                      : "border-[#D5E3F5] hover:border-[#3DABFA] focus:border-[#013394] focus:ring-2 focus:ring-[#013394]/15"
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1 flex items-center gap-1">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C5221F]" />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Checkbox Persetujuan */}
              <div className="pt-1">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => {
                      setAgreed(e.target.checked);
                      if (errors.agreed) setErrors({ ...errors, agreed: undefined });
                    }}
                    className="mt-0.5 w-4 h-4 rounded text-[#013394] border-[#D5E3F5] focus:ring-[#013394]"
                  />
                  <span className="text-xs text-[#3A4B66] leading-relaxed">
                    Saya menyetujui{" "}
                    <span className="font-semibold text-[#013394] underline">
                      Syarat dan Ketentuan
                    </span>{" "}
                    serta{" "}
                    <span className="font-semibold text-[#013394] underline">
                      Kebijakan Privasi
                    </span>{" "}
                    SUARA.
                  </span>
                </label>
                {errors.agreed && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1 flex items-center gap-1">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C5221F]" />
                    {errors.agreed}
                  </p>
                )}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-4 bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all disabled:opacity-50 active:scale-[0.99]"
              >
                {isSubmitting ? "Memproses…" : "Daftar"}
              </button>
            </form>

            {/* Bottom Links */}
            <div className="mt-6 text-center text-sm text-[#3A4B66] space-y-2">
              <p>
                Sudah punya akun?{" "}
                <Link href="/masuk" className="font-bold text-[#013394] hover:underline">
                  Masuk
                </Link>
              </p>
              <div className="pt-3 border-t border-[#D5E3F5]/60">
                <Link
                  href="/daftar"
                  className="text-xs font-semibold text-[#3A4B66] hover:text-[#013394] transition-colors"
                >
                  Ingin berdonasi?{" "}
                  <span className="text-[#013394] underline">Daftar sebagai Donatur</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 2: OTP VERIFICATION ================= */}
        {step === "otp" && (
          <div>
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
              <h1 className="text-lg font-bold text-[#12233F]">Verifikasi nomor</h1>
            </div>

            <div className="mb-6">
              <h2 className="text-2xl font-extrabold text-[#013394] tracking-tight">
                Masukkan kode OTP
              </h2>
              <p className="text-sm text-[#3A4B66] mt-1.5 leading-relaxed">
                Kami mengirim kode 6 digit ke{" "}
                <span className="font-bold text-[#12233F]">{phone}</span>. Kode berlaku 5 menit.
              </p>
            </div>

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
            </div>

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

            <button
              type="button"
              onClick={handleVerifyOtp}
              disabled={otp.join("").length < 6 || isSubmitting}
              className="w-full bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all disabled:opacity-40 active:scale-[0.99]"
            >
              {isSubmitting ? "Memeriksa…" : "Verifikasi"}
            </button>

            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setStep("form")}
                className="text-xs font-semibold text-[#013394] hover:underline"
              >
                Ubah nomor
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 3: AKUN AKTIF & KYC BELUM DIAJUKAN ================= */}
        {step === "success" && (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#DDF5EA] text-[#0C7A53] flex items-center justify-center mx-auto mb-3 shadow-sm">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-extrabold text-[#12233F] tracking-tight">
              Akun aktif
            </h2>

            {/* Chip status KYC */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FEF3C7] text-[#92400E] text-xs font-bold mt-3 mb-2 border border-[#FDE68A]">
              <span className="w-2 h-2 rounded-full bg-[#D97706]" />
              Status KYC: Belum diajukan
            </div>

            <p className="text-sm text-[#3A4B66] mt-2 max-w-xs mx-auto leading-relaxed">
              Lengkapi KYC untuk dapat mengajukan campaign. Campaign baru bisa diajukan setelah KYC Terverifikasi.
            </p>

            <div className="mt-8 space-y-3">
              <Link
                href="/kyc"
                className="block w-full bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all active:scale-[0.99]"
              >
                Lengkapi KYC
              </Link>
              <Link
                href="/"
                className="block w-full border-2 border-[#013394] text-[#013394] hover:bg-[#EAF3FC] font-bold py-3.5 px-6 rounded-full transition-all"
              >
                Ke Beranda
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
              Nomor ini sudah terdaftar
            </h2>
            <p className="text-sm text-[#3A4B66] mt-2 max-w-xs mx-auto leading-relaxed">
              Nomor <span className="font-semibold text-[#12233F]">{phone}</span> sudah dipakai untuk akun SUARA. Masuk untuk melanjutkan.
            </p>

            <div className="mt-8 space-y-3">
              <Link
                href={`/masuk?ident=${encodeURIComponent(phone)}`}
                className="block w-full bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all"
              >
                Masuk
              </Link>
              <button
                type="button"
                onClick={() => setStep("form")}
                className="w-full border-2 border-[#013394] text-[#013394] hover:bg-[#EAF3FC] font-bold py-3.5 px-6 rounded-full transition-all"
              >
                Ubah nomor
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
