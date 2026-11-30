"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type KycView =
  | "intro"
  | "step1"
  | "step2"
  | "step3"
  | "step4"
  | "status_waiting"
  | "status_verified"
  | "status_revision"
  | "status_rejected";

export default function KycPenerima() {
  const router = useRouter();
  const [view, setView] = useState<KycView>("intro");

  // Step 1: Data Diri
  const [fullName, setFullName] = useState("Siti Aminah");
  const [nik, setNik] = useState("3201123456789012");
  const [ktpFile, setKtpFile] = useState<string | null>("ktp_siti_aminah.jpg");
  const [selfieFile, setSelfieFile] = useState<string | null>("selfie_ktp_siti.jpg");

  // Step 2: Data Usaha
  const [businessName, setBusinessName] = useState("Warung Sembako Bu Siti");
  const [businessType, setBusinessType] = useState("Kuliner / Warung Sembako");
  const [businessAddress, setBusinessAddress] = useState("Jl. Merdeka No. 14, Aceh Tamiang");
  const [businessCondition, setBusinessCondition] = useState(
    "Etalase dan stok barang dagangan terendam banjir lumpur, membutuhkan modal belanja persediaan kembali."
  );
  const [businessPhoto, setBusinessPhoto] = useState<string | null>("foto_warung.jpg");
  const [nib, setNib] = useState("");

  // Step 3: Data Rekening
  const [bank, setBank] = useState("Bank Syariah Indonesia (BSI)");
  const [accountNumber, setAccountNumber] = useState("7123456789");
  const [accountHolder, setAccountHolder] = useState("Siti Aminah");

  // Step 4: Persetujuan
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreeDocumentation, setAgreeDocumentation] = useState(false);

  // Errors per step
  const [stepErrors, setStepErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation handlers
  const handleNextStep1 = () => {
    const errors: Record<string, string> = {};
    if (!fullName.trim()) errors.fullName = "Nama lengkap sesuai KTP wajib diisi";
    if (!nik.trim()) {
      errors.nik = "NIK wajib diisi";
    } else if (!/^\d{16}$/.test(nik.trim())) {
      errors.nik = "NIK harus 16 digit angka";
    }
    if (!ktpFile) errors.ktpFile = "Foto e-KTP wajib diunggah";
    if (!selfieFile) errors.selfieFile = "Foto selfie sambil memegang KTP wajib diunggah";

    if (Object.keys(errors).length > 0) {
      setStepErrors(errors);
      return;
    }
    setStepErrors({});
    setView("step2");
  };

  const handleNextStep2 = () => {
    const errors: Record<string, string> = {};
    if (!businessName.trim()) errors.businessName = "Nama usaha wajib diisi";
    if (!businessType) errors.businessType = "Pilih jenis usaha";
    if (!businessAddress.trim()) errors.businessAddress = "Alamat dan wilayah wajib diisi";
    if (!businessCondition.trim()) errors.businessCondition = "Deskripsi kondisi usaha wajib diisi";
    if (!businessPhoto) errors.businessPhoto = "Foto usaha wajib diunggah";

    if (Object.keys(errors).length > 0) {
      setStepErrors(errors);
      return;
    }
    setStepErrors({});
    setView("step3");
  };

  const handleNextStep3 = () => {
    const errors: Record<string, string> = {};
    if (!bank) errors.bank = "Pilih bank penerima";
    if (!accountNumber.trim()) errors.accountNumber = "Nomor rekening wajib diisi";
    if (!accountHolder.trim()) {
      errors.accountHolder = "Nama pemilik rekening wajib diisi";
    } else if (accountHolder.trim().toLowerCase() !== fullName.trim().toLowerCase()) {
      errors.accountHolder = "Nama pemilik rekening harus sesuai dengan nama di KTP";
    }

    if (Object.keys(errors).length > 0) {
      setStepErrors(errors);
      return;
    }
    setStepErrors({});
    setView("step4");
  };

  const handleSubmitKyc = () => {
    const errors: Record<string, string> = {};
    if (!agreeTerms) errors.agreeTerms = "Setujui syarat dan kebijakan privasi untuk melanjutkan";
    if (!agreeDocumentation) errors.agreeDocumentation = "Setujui dokumentasi foto untuk laporan dampak";

    if (Object.keys(errors).length > 0) {
      setStepErrors(errors);
      return;
    }

    setStepErrors({});
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setView("status_waiting");
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#F7FAFE] flex flex-col justify-between py-6 px-4 sm:px-6">
      <div className="w-full max-w-md mx-auto bg-white border border-[#D5E3F5] rounded-[28px] shadow-suara-card p-6 sm:p-8 my-auto">
        {/* ================= VIEW: INTRO MULAI KYC ================= */}
        {view === "intro" && (
          <div>
            {/* AppBar */}
            <div className="flex items-center gap-3 mb-5 pb-2 border-b border-[#D5E3F5]/60">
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
              <h1 className="text-lg font-bold text-[#12233F]">Verifikasi KYC</h1>
            </div>

            {/* Chip Status */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] text-xs font-bold mb-3 border border-[#FDE68A]">
              <span className="w-2 h-2 rounded-full bg-[#D97706]" />
              Status KYC: Belum diajukan
            </div>

            {/* Title & Desc */}
            <h2 className="text-2xl font-extrabold text-[#013394] tracking-tight leading-tight">
              Verifikasi identitas dan usahamu
            </h2>
            <p className="text-sm text-[#3A4B66] mt-2 leading-relaxed">
              Selesaikan KYC agar kamu bisa mengajukan campaign dan donasi tersalurkan dengan aman.
            </p>

            {/* 4 Steps Card List */}
            <div className="my-6 space-y-3">
              {[
                {
                  step: 1,
                  title: "Data diri",
                  desc: "Nama sesuai KTP, NIK, foto e-KTP, selfie",
                },
                {
                  step: 2,
                  title: "Data usaha",
                  desc: "Nama, jenis, alamat, kondisi, foto usaha",
                },
                {
                  step: 3,
                  title: "Rekening bank",
                  desc: "Nama pemilik sesuai KTP",
                },
                {
                  step: 4,
                  title: "Persetujuan",
                  desc: "Syarat, privasi, foto dokumentasi",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-3.5 p-3.5 rounded-[18px] bg-[#F7FAFE] border border-[#D5E3F5]"
                >
                  <div className="w-7 h-7 rounded-full bg-[#EAF3FC] text-[#013394] font-bold text-xs flex items-center justify-center shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#12233F]">{item.title}</h3>
                    <p className="text-xs text-[#3A4B66] mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#3A4B66]/80 text-center mb-6">
              Progres tersimpan sebagai draf. Kamu bisa melanjutkan nanti.
            </p>

            {/* Start KYC Button */}
            <button
              type="button"
              onClick={() => setView("step1")}
              className="w-full bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all active:scale-[0.99]"
            >
              Mulai verifikasi
            </button>
          </div>
        )}

        {/* ================= STEP 1: DATA DIRI ================= */}
        {view === "step1" && (
          <div>
            <div className="flex items-center gap-3 mb-4 pb-2 border-b border-[#D5E3F5]/60">
              <button
                type="button"
                onClick={() => setView("intro")}
                className="w-9 h-9 rounded-full bg-[#EAF3FC] hover:bg-[#D5E3F5] text-[#013394] flex items-center justify-center transition-colors"
                aria-label="Kembali"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h1 className="text-lg font-bold text-[#12233F]">Data diri</h1>
            </div>

            {/* Progress Stepper 1 of 4 */}
            <div className="mb-5">
              <div className="flex justify-between items-center text-xs font-semibold text-[#013394] mb-1.5">
                <span>Langkah 1 dari 4</span>
                <span className="text-[#3A4B66]">Data diri</span>
              </div>
              <div className="w-full h-2 bg-[#EAF3FC] rounded-full overflow-hidden">
                <div className="w-1/4 h-full bg-[#013394] rounded-full" />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Nama lengkap (sesuai KTP)
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Contoh: Siti Aminah"
                  className="w-full px-4 py-3 rounded-[16px] text-sm border-2 border-[#D5E3F5] focus:border-[#013394] outline-none"
                />
                {stepErrors.fullName && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1">{stepErrors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  NIK (16 digit)
                </label>
                <input
                  type="text"
                  maxLength={16}
                  value={nik}
                  onChange={(e) => setNik(e.target.value.replace(/\D/g, ""))}
                  placeholder="16 digit angka"
                  className="w-full px-4 py-3 rounded-[16px] text-sm border-2 border-[#D5E3F5] focus:border-[#013394] outline-none font-mono"
                />
                <p className="text-xs text-[#3A4B66]/80 mt-1">Sesuai e-KTP, 16 digit.</p>
                {stepErrors.nik && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1">{stepErrors.nik}</p>
                )}
              </div>

              {/* Upload Foto e-KTP */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Foto e-KTP
                </label>
                <div 
                  onClick={() => setKtpFile(ktpFile ? null : "ktp_siti_aminah.jpg")}
                  className="border-2 border-dashed border-[#D5E3F5] hover:border-[#013394] rounded-[18px] p-4 text-center bg-[#F7FAFE] transition-colors cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-full bg-[#EAF3FC] text-[#013394] flex items-center justify-center mx-auto mb-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                    </svg>
                  </div>
                  <p className="text-xs font-bold text-[#013394]">
                    {ktpFile ? `✓ ${ktpFile}` : "Unggah foto e-KTP"}
                  </p>
                  <p className="text-[11px] text-[#3A4B66] mt-0.5">Foto jelas, tidak buram</p>
                </div>
                {stepErrors.ktpFile && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1">{stepErrors.ktpFile}</p>
                )}
              </div>

              {/* Upload Selfie dengan KTP */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Foto selfie sambil memegang KTP
                </label>
                <div 
                  onClick={() => setSelfieFile(selfieFile ? null : "selfie_ktp_siti.jpg")}
                  className="border-2 border-dashed border-[#D5E3F5] hover:border-[#013394] rounded-[18px] p-4 text-center bg-[#F7FAFE] transition-colors cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-full bg-[#EAF3FC] text-[#013394] flex items-center justify-center mx-auto mb-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    </svg>
                  </div>
                  <p className="text-xs font-bold text-[#013394]">
                    {selfieFile ? `✓ ${selfieFile}` : "Unggah selfie"}
                  </p>
                  <p className="text-[11px] text-[#3A4B66] mt-0.5">Wajah dan KTP terlihat jelas</p>
                </div>
                {stepErrors.selfieFile && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1">{stepErrors.selfieFile}</p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleNextStep1}
              className="w-full mt-6 bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all"
            >
              Lanjut
            </button>
          </div>
        )}

        {/* ================= STEP 2: DATA USAHA ================= */}
        {view === "step2" && (
          <div>
            <div className="flex items-center gap-3 mb-4 pb-2 border-b border-[#D5E3F5]/60">
              <button
                type="button"
                onClick={() => setView("step1")}
                className="w-9 h-9 rounded-full bg-[#EAF3FC] hover:bg-[#D5E3F5] text-[#013394] flex items-center justify-center transition-colors"
                aria-label="Kembali"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h1 className="text-lg font-bold text-[#12233F]">Data usaha</h1>
            </div>

            {/* Progress Stepper 2 of 4 */}
            <div className="mb-5">
              <div className="flex justify-between items-center text-xs font-semibold text-[#013394] mb-1.5">
                <span>Langkah 2 dari 4</span>
                <span className="text-[#3A4B66]">Data usaha</span>
              </div>
              <div className="w-full h-2 bg-[#EAF3FC] rounded-full overflow-hidden">
                <div className="w-2/4 h-full bg-[#013394] rounded-full" />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Nama usaha
                </label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Contoh: Warung Bu Siti"
                  className="w-full px-4 py-3 rounded-[16px] text-sm border-2 border-[#D5E3F5] focus:border-[#013394] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Jenis usaha
                </label>
                <select
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="w-full px-4 py-3 rounded-[16px] text-sm border-2 border-[#D5E3F5] focus:border-[#013394] outline-none bg-white"
                >
                  <option value="Kuliner / Warung Sembako">Kuliner / Warung Sembako</option>
                  <option value="Pertanian / Perkebunan">Pertanian / Perkebunan</option>
                  <option value="Perbengkelan / Jasa">Perbengkelan / Jasa</option>
                  <option value="Perikanan / Kelautan">Perikanan / Kelautan</option>
                  <option value="Kerajinan / Konveksi">Kerajinan / Konveksi</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Alamat dan wilayah
                </label>
                <input
                  type="text"
                  value={businessAddress}
                  onChange={(e) => setBusinessAddress(e.target.value)}
                  placeholder="Jalan, kelurahan, kecamatan, kota"
                  className="w-full px-4 py-3 rounded-[16px] text-sm border-2 border-[#D5E3F5] focus:border-[#013394] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Deskripsi kondisi usaha
                </label>
                <textarea
                  rows={3}
                  value={businessCondition}
                  onChange={(e) => setBusinessCondition(e.target.value)}
                  placeholder="Ceritakan kondisi usahamu setelah bencana"
                  className="w-full px-4 py-2.5 rounded-[16px] text-sm border-2 border-[#D5E3F5] focus:border-[#013394] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Foto usaha
                </label>
                <div 
                  onClick={() => setBusinessPhoto(businessPhoto ? null : "foto_warung.jpg")}
                  className="border-2 border-dashed border-[#D5E3F5] hover:border-[#013394] rounded-[18px] p-3 text-center bg-[#F7FAFE] cursor-pointer"
                >
                  <p className="text-xs font-bold text-[#013394]">
                    {businessPhoto ? `✓ ${businessPhoto}` : "Unggah foto usaha"}
                  </p>
                  <p className="text-[11px] text-[#3A4B66]">Foto kondisi usaha saat ini</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Izin usaha (NIB) <span className="font-normal text-slate-400 lowercase">(opsional)</span>
                </label>
                <input
                  type="text"
                  value={nib}
                  onChange={(e) => setNib(e.target.value)}
                  placeholder="Nomor NIB"
                  className="w-full px-4 py-3 rounded-[16px] text-sm border-2 border-[#D5E3F5] focus:border-[#013394] outline-none"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleNextStep2}
              className="w-full mt-6 bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all"
            >
              Lanjut
            </button>
          </div>
        )}

        {/* ================= STEP 3: REKENING BANK ================= */}
        {view === "step3" && (
          <div>
            <div className="flex items-center gap-3 mb-4 pb-2 border-b border-[#D5E3F5]/60">
              <button
                type="button"
                onClick={() => setView("step2")}
                className="w-9 h-9 rounded-full bg-[#EAF3FC] hover:bg-[#D5E3F5] text-[#013394] flex items-center justify-center transition-colors"
                aria-label="Kembali"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h1 className="text-lg font-bold text-[#12233F]">Data rekening</h1>
            </div>

            {/* Stepper 3 of 4 */}
            <div className="mb-5">
              <div className="flex justify-between items-center text-xs font-semibold text-[#013394] mb-1.5">
                <span>Langkah 3 dari 4</span>
                <span className="text-[#3A4B66]">Rekening bank</span>
              </div>
              <div className="w-full h-2 bg-[#EAF3FC] rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-[#013394] rounded-full" />
              </div>
            </div>

            {/* Callout Notice */}
            <div className="flex items-start gap-3 p-3.5 rounded-[16px] bg-[#EAF3FC] border border-[#D5E3F5] mb-4">
              <svg className="w-5 h-5 text-[#013394] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-xs text-[#12233F] leading-relaxed">
                Nama pemilik rekening harus sama dengan nama di KTP. Rekening atas nama orang lain tidak dapat dipakai.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Bank
                </label>
                <select
                  value={bank}
                  onChange={(e) => setBank(e.target.value)}
                  className="w-full px-4 py-3 rounded-[16px] text-sm border-2 border-[#D5E3F5] focus:border-[#013394] outline-none bg-white"
                >
                  <option value="Bank Syariah Indonesia (BSI)">Bank Syariah Indonesia (BSI)</option>
                  <option value="Bank BRI">Bank BRI</option>
                  <option value="Bank Mandiri">Bank Mandiri</option>
                  <option value="Bank BNI">Bank BNI</option>
                  <option value="Bank BCA">Bank BCA</option>
                  <option value="Bank Aceh">Bank Aceh</option>
                  <option value="Bank Nagari">Bank Nagari</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Nomor rekening
                </label>
                <input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ""))}
                  placeholder="Hanya angka"
                  className="w-full px-4 py-3 rounded-[16px] text-sm border-2 border-[#D5E3F5] focus:border-[#013394] outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Nama pemilik rekening
                </label>
                <input
                  type="text"
                  value={accountHolder}
                  onChange={(e) => setAccountHolder(e.target.value)}
                  placeholder="Sesuai nama di KTP"
                  className="w-full px-4 py-3 rounded-[16px] text-sm border-2 border-[#D5E3F5] focus:border-[#013394] outline-none"
                />
                {stepErrors.accountHolder && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1">{stepErrors.accountHolder}</p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleNextStep3}
              className="w-full mt-6 bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all"
            >
              Lanjut
            </button>
          </div>
        )}

        {/* ================= STEP 4: PERSETUJUAN ================= */}
        {view === "step4" && (
          <div>
            <div className="flex items-center gap-3 mb-4 pb-2 border-b border-[#D5E3F5]/60">
              <button
                type="button"
                onClick={() => setView("step3")}
                className="w-9 h-9 rounded-full bg-[#EAF3FC] hover:bg-[#D5E3F5] text-[#013394] flex items-center justify-center transition-colors"
                aria-label="Kembali"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h1 className="text-lg font-bold text-[#12233F]">Persetujuan</h1>
            </div>

            {/* Stepper 4 of 4 */}
            <div className="mb-5">
              <div className="flex justify-between items-center text-xs font-semibold text-[#013394] mb-1.5">
                <span>Langkah 4 dari 4</span>
                <span className="text-[#3A4B66]">Persetujuan</span>
              </div>
              <div className="w-full h-2 bg-[#EAF3FC] rounded-full overflow-hidden">
                <div className="w-full h-full bg-[#013394] rounded-full" />
              </div>
            </div>

            {/* Completion summary list */}
            <div className="bg-[#DDF5EA]/60 border border-[#A7E3C9] rounded-[18px] p-4 space-y-2 mb-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0C7A53]">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Data diri lengkap ({fullName}, NIK {nik.slice(0, 4)}***)
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#0C7A53]">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Data usaha lengkap ({businessName})
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#0C7A53]">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Data rekening lengkap ({bank})
              </div>
            </div>

            {/* Checkboxes */}
            <div className="space-y-3 pt-1">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded text-[#013394] border-[#D5E3F5] focus:ring-[#013394]"
                />
                <span className="text-xs text-[#3A4B66] leading-relaxed">
                  Saya menyetujui{" "}
                  <span className="font-semibold text-[#013394] underline">Syarat dan Ketentuan</span> serta{" "}
                  <span className="font-semibold text-[#013394] underline">Kebijakan Perlindungan Data Pribadi</span> SUARA.
                </span>
              </label>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeDocumentation}
                  onChange={(e) => setAgreeDocumentation(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded text-[#013394] border-[#D5E3F5] focus:ring-[#013394]"
                />
                <span className="text-xs text-[#3A4B66] leading-relaxed">
                  Saya menyetujui pengambilan dan penayangan foto dokumentasi usaha untuk laporan dampak (Impact Tracker).
                </span>
              </label>

              {Object.keys(stepErrors).length > 0 && (
                <p className="text-xs text-[#C5221F] font-semibold">
                  Centang kedua persetujuan di atas untuk melanjutkan.
                </p>
              )}
            </div>

            {/* Privacy notice */}
            <p className="text-[11px] text-[#3A4B66]/80 bg-[#F7FAFE] border border-[#D5E3F5] rounded-[14px] p-3 mt-4 leading-relaxed">
              Data KYC disimpan terenkripsi, hanya dapat diakses admin berwenang, dan tidak ditampilkan ke publik atau donatur.
            </p>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleSubmitKyc}
              className="w-full mt-5 bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all disabled:opacity-50"
            >
              {isSubmitting ? "Mengirim pengajuan…" : "Kirim pengajuan"}
            </button>
          </div>
        )}

        {/* ================= STATUS 1: MENUNGGU VERIFIKASI ================= */}
        {view === "status_waiting" && (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#EAF3FC] text-[#013394] flex items-center justify-center mx-auto mb-3">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-extrabold text-[#12233F] tracking-tight">
              Pengajuan diterima
            </h2>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EAF3FC] text-[#013394] text-xs font-bold mt-2 mb-3 border border-[#D5E3F5]">
              <span className="w-2 h-2 rounded-full bg-[#3DABFA]" />
              Status KYC: Menunggu verifikasi
            </div>

            <p className="text-sm text-[#3A4B66] mt-1 max-w-xs mx-auto leading-relaxed">
              Admin SUARA sedang memeriksa dokumen dan datamu. Kamu akan mendapat notifikasi untuk setiap hasil.
            </p>

            {/* Timeline */}
            <div className="bg-[#F7FAFE] border border-[#D5E3F5] rounded-[20px] p-4 my-6 text-left space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#0C7A53] text-white flex items-center justify-center text-xs font-bold shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#12233F]">Pengajuan diterima</h4>
                  <p className="text-[11px] text-[#3A4B66]">Data sudah masuk ke sistem</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#013394] text-white flex items-center justify-center text-xs font-bold shrink-0">
                  2
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#12233F]">Diperiksa admin</h4>
                  <p className="text-[11px] text-[#3A4B66]">Sedang berlangsung (SLA 3-5 hari kerja)</p>
                </div>
              </div>
              <div className="flex items-start gap-3 opacity-60">
                <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold shrink-0">
                  3
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#12233F]">Hasil verifikasi</h4>
                  <p className="text-[11px] text-[#3A4B66]">Kamu akan diberi tahu melalui notifikasi</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Link
                href="/"
                className="block w-full bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all"
              >
                Ke Beranda
              </Link>
              <button
                type="button"
                onClick={() => setView("status_verified")}
                className="text-xs font-semibold text-[#013394] hover:underline block mx-auto pt-1"
              >
                [Demo] Pratinjau status Terverifikasi
              </button>
            </div>
          </div>
        )}

        {/* ================= STATUS 2: TERVERIFIKASI ================= */}
        {view === "status_verified" && (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#DDF5EA] text-[#0C7A53] flex items-center justify-center mx-auto mb-3 shadow-sm">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-extrabold text-[#12233F] tracking-tight">
              KYC terverifikasi
            </h2>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#DDF5EA] text-[#0C7A53] text-xs font-bold mt-2 mb-3 border border-[#A7E3C9]">
              <span className="w-2 h-2 rounded-full bg-[#0C7A53]" />
              Status KYC: Terverifikasi
            </div>

            <p className="text-sm text-[#3A4B66] mt-1 max-w-xs mx-auto leading-relaxed">
              Identitas dan usahamu sudah diverifikasi. Kini kamu bisa mengajukan campaign pemulihan usaha.
            </p>

            <div className="mt-8 space-y-3">
              <Link
                href="/"
                className="block w-full bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all"
              >
                Ke Dashboard Penerima
              </Link>
              <button
                type="button"
                onClick={() => setView("status_revision")}
                className="text-xs font-semibold text-[#013394] hover:underline block mx-auto pt-1"
              >
                [Demo] Pratinjau status Perlu Perbaikan
              </button>
            </div>
          </div>
        )}

        {/* ================= STATUS 3: PERLU PERBAIKAN ================= */}
        {view === "status_revision" && (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#FEF3C7] text-[#D97706] flex items-center justify-center mx-auto mb-3">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 className="text-2xl font-extrabold text-[#12233F] tracking-tight">
              Perlu perbaikan
            </h2>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FEF3C7] text-[#92400E] text-xs font-bold mt-2 mb-3 border border-[#FDE68A]">
              <span className="w-2 h-2 rounded-full bg-[#D97706]" />
              Status KYC: Perlu perbaikan
            </div>

            <p className="text-sm text-[#3A4B66] mt-1 max-w-xs mx-auto leading-relaxed">
              Perbaiki data yang ditandai di bawah, lalu ajukan ulang.
            </p>

            {/* Revision reasons card */}
            <div className="bg-[#FFFBEB] border border-[#FCD34D] rounded-[20px] p-4 my-5 text-left space-y-3">
              <div>
                <h4 className="text-xs font-bold text-[#92400E] uppercase tracking-wide">
                  1. Foto e-KTP
                </h4>
                <p className="text-xs text-[#78350F] mt-0.5">
                  Foto buram dan NIK tidak terbaca jelas. Mohon unggah ulang foto e-KTP dengan pencahayaan terang.
                </p>
              </div>
              <div className="pt-2 border-t border-[#FCD34D]/60">
                <h4 className="text-xs font-bold text-[#92400E] uppercase tracking-wide">
                  2. Nama pemilik rekening
                </h4>
                <p className="text-xs text-[#78350F] mt-0.5">
                  Nama pada buku tabungan berbeda dengan nama di KTP. Rekening harus atas nama pribadi sesuai KTP.
                </p>
              </div>
            </div>

            <p className="text-[11px] text-[#3A4B66] mb-6">
              Kesempatan mengajukan ulang terbatas. Pastikan data benar sebelum mengirim.
            </p>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setView("step1")}
                className="w-full bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all"
              >
                Perbaiki data
              </button>
              <button
                type="button"
                onClick={() => setView("status_rejected")}
                className="text-xs font-semibold text-[#013394] hover:underline block mx-auto pt-1"
              >
                [Demo] Pratinjau status Ditolak
              </button>
            </div>
          </div>
        )}

        {/* ================= STATUS 4: DITOLAK ================= */}
        {view === "status_rejected" && (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-red-100 text-[#C5221F] flex items-center justify-center mx-auto mb-3">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h2 className="text-2xl font-extrabold text-[#12233F] tracking-tight">
              Pengajuan belum bisa dilanjutkan
            </h2>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-100 text-[#C5221F] text-xs font-bold mt-2 mb-3 border border-red-200">
              <span className="w-2 h-2 rounded-full bg-[#C5221F]" />
              Status KYC: Ditolak
            </div>

            <p className="text-sm text-[#3A4B66] mt-1 max-w-xs mx-auto leading-relaxed">
              Hubungi admin SUARA untuk bantuan lebih lanjut terkait pengajuan usahamu.
            </p>

            <div className="bg-red-50/70 border border-red-200 rounded-[20px] p-4 my-5 text-left">
              <h4 className="text-xs font-bold text-[#C5221F] uppercase tracking-wide">
                Alasan dari admin
              </h4>
              <p className="text-xs text-[#7A1020] mt-1 leading-relaxed">
                Data usaha belum memenuhi syarat kriteria UMKM terdampak bencana di wilayah pilot SUARA.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="mailto:bantuan@suara.id"
                className="block w-full bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all"
              >
                Hubungi admin SUARA
              </a>
              <button
                type="button"
                onClick={() => setView("intro")}
                className="text-xs font-semibold text-[#013394] hover:underline block mx-auto pt-1"
              >
                Kembali ke awal
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
