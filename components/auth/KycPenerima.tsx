"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ImageUploadField from "@/shared/components/ImageUploadField";
import type { UploadedPhoto } from "@/shared/utils/imageUpload";
import LegalDocumentModal, {
  type LegalDocType,
} from "@/shared/components/LegalDocumentModal";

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

interface KycDraftData {
  view: KycView;
  fullName: string;
  nik: string;
  ktpFile: UploadedPhoto | null;
  selfieFile: UploadedPhoto | null;
  disasterLetterUrl?: string | null;
  businessName: string;
  businessType: string;
  businessAddress: string;
  businessCondition: string;
  businessPhoto: UploadedPhoto | null;
  nib: string;
  bank: string;
  accountNumber: string;
  accountHolder: string;
}

const KYC_DRAFT_STORAGE_KEY = "suara_kyc_draft";

export default function KycPenerima() {
  const router = useRouter();
  const [view, setView] = useState<KycView>("intro");

  // Step 1: Data Diri
  const [fullName, setFullName] = useState("Siti Aminah");
  const [nik, setNik] = useState("3201123456789012");
  const [ktpFile, setKtpFile] = useState<UploadedPhoto | null>(null);
  const [selfieFile, setSelfieFile] = useState<UploadedPhoto | null>(null);
  const [disasterLetterFile, setDisasterLetterFile] = useState<UploadedPhoto | null>(null);
  const [disasterLetterUrl, setDisasterLetterUrl] = useState<string | null>(null);

  // Step 2: Data Usaha
  const [businessName, setBusinessName] = useState("Warung Sembako Bu Siti");
  const [businessType, setBusinessType] = useState("Kuliner / Warung Sembako");
  const [businessAddress, setBusinessAddress] = useState(
    "Jl. Merdeka No. 14, Aceh Tamiang"
  );
  const [businessCondition, setBusinessCondition] = useState(
    "Etalase dan stok barang dagangan terendam banjir lumpur, membutuhkan modal belanja persediaan kembali."
  );
  const [businessPhoto, setBusinessPhoto] = useState<UploadedPhoto | null>(
    null
  );
  const [nib, setNib] = useState("");

  // Step 3: Data Rekening
  const [bank, setBank] = useState("Bank Syariah Indonesia (BSI)");
  const [accountNumber, setAccountNumber] = useState("7123456789");
  const [accountHolder, setAccountHolder] = useState("Siti Aminah");

  // Step 4: Persetujuan
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [legalModalDoc, setLegalModalDoc] = useState<LegalDocType | null>(null);
  const [agreeDocumentation, setAgreeDocumentation] = useState(false);

  // Errors & submit state
  const [stepErrors, setStepErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasRestoredDraft, setHasRestoredDraft] = useState(false);

  // Restore saved draft from server DB (with localStorage fallback) on client mount
  useEffect(() => {
    let active = true;

    const applyDraft = (parsed: Partial<KycDraftData>) => {
      if (parsed.fullName !== undefined) setFullName(parsed.fullName);
      if (parsed.nik !== undefined) setNik(parsed.nik);
      if (parsed.ktpFile !== undefined) setKtpFile(parsed.ktpFile);
      if (parsed.selfieFile !== undefined) setSelfieFile(parsed.selfieFile);
      if (parsed.disasterLetterUrl) {
        setDisasterLetterUrl(parsed.disasterLetterUrl);
        setDisasterLetterFile({
          id: "disaster-letter",
          name: "surat-keterangan-bencana",
          size: 0,
          type: "application/pdf",
          dataUrl: parsed.disasterLetterUrl,
        });
      }
      if (parsed.businessName !== undefined)
        setBusinessName(parsed.businessName);
      if (parsed.businessType !== undefined)
        setBusinessType(parsed.businessType);
      if (parsed.businessAddress !== undefined)
        setBusinessAddress(parsed.businessAddress);
      if (parsed.businessCondition !== undefined)
        setBusinessCondition(parsed.businessCondition);
      if (parsed.businessPhoto !== undefined)
        setBusinessPhoto(parsed.businessPhoto);
      if (parsed.nib !== undefined) setNib(parsed.nib);
      if (parsed.bank !== undefined) setBank(parsed.bank);
      if (parsed.accountNumber !== undefined)
        setAccountNumber(parsed.accountNumber);
      if (parsed.accountHolder !== undefined)
        setAccountHolder(parsed.accountHolder);
      if (parsed.view) setView(parsed.view);
    };

    const hydrate = async () => {
      try {
        let loadedFromDb = false;
        try {
          const res = await fetch("/api/kyc", { cache: "no-store" });
          if (res.ok && active) {
            const data = (await res.json()) as {
              dbConnected?: boolean;
              kyc?: (Partial<KycDraftData> & {
                agreeTerms?: boolean;
                agreeDocumentation?: boolean;
              }) | null;
            };
            if (data.dbConnected && data.kyc) {
              applyDraft(data.kyc);
              if (data.kyc.agreeTerms !== undefined) {
                setAgreeTerms(data.kyc.agreeTerms);
              }
              if (data.kyc.agreeDocumentation !== undefined) {
                setAgreeDocumentation(data.kyc.agreeDocumentation);
              }
              loadedFromDb = true;
            }
          }
        } catch {
          // Fallback to localStorage below
        }

        if (!loadedFromDb) {
          try {
            const saved = localStorage.getItem(KYC_DRAFT_STORAGE_KEY);
            if (saved && active) {
              applyDraft(JSON.parse(saved) as Partial<KycDraftData>);
            }
          } catch {
            // Ignore corrupt draft
          }
        }
      } finally {
        if (active) setHasRestoredDraft(true);
      }
    };

    const timer = setTimeout(() => {
      void hydrate();
    }, 0);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  // Auto-save draft changes locally and sync to PostgreSQL API (debounced)
  useEffect(() => {
    if (!hasRestoredDraft) return;
    const payload: KycDraftData = {
      view,
      fullName,
      nik,
      ktpFile,
      selfieFile,
      disasterLetterUrl,
      businessName,
      businessType,
      businessAddress,
      businessCondition,
      businessPhoto,
      nib,
      bank,
      accountNumber,
      accountHolder,
    };

    try {
      localStorage.setItem(KYC_DRAFT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore localStorage quota overflow
    }

    const syncTimer = setTimeout(() => {
      void fetch("/api/kyc", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          agreeTerms,
          agreeDocumentation,
        }),
      }).catch(() => { });
    }, 700);

    return () => clearTimeout(syncTimer);
  }, [
    hasRestoredDraft,
    view,
    fullName,
    nik,
    ktpFile,
    selfieFile,
    disasterLetterUrl,
    businessName,
    businessType,
    businessAddress,
    businessCondition,
    businessPhoto,
    nib,
    bank,
    accountNumber,
    accountHolder,
    agreeTerms,
    agreeDocumentation,
  ]);

  const clearError = (key: string) => {
    if (stepErrors[key]) {
      setStepErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleNextStep1 = () => {
    const errors: Record<string, string> = {};
    if (!fullName.trim()) {
      errors.fullName = "Nama lengkap sesuai KTP wajib diisi";
    }
    if (!nik.trim()) {
      errors.nik = "NIK wajib diisi";
    } else if (!/^\d{16}$/.test(nik.trim())) {
      errors.nik = "NIK harus 16 digit angka";
    }
    if (!ktpFile) {
      errors.ktpFile = "Foto e-KTP wajib diunggah";
    }
    if (!selfieFile) {
      errors.selfieFile = "Foto selfie sambil memegang KTP wajib diunggah";
    }
    if (!disasterLetterUrl) {
      errors.disasterLetterUrl = "Surat keterangan bencana wajib diunggah";
    }

    if (Object.keys(errors).length > 0) {
      setStepErrors(errors);
      return;
    }
    setStepErrors({});
    setView("step2");
  };

  const handleNextStep2 = () => {
    const errors: Record<string, string> = {};
    if (!businessName.trim()) {
      errors.businessName = "Nama usaha wajib diisi";
    }
    if (!businessType) {
      errors.businessType = "Pilih jenis usaha";
    }
    if (!businessAddress.trim()) {
      errors.businessAddress = "Alamat dan wilayah wajib diisi";
    }
    if (!businessCondition.trim()) {
      errors.businessCondition = "Deskripsi kondisi usaha wajib diisi";
    }
    if (!businessPhoto) {
      errors.businessPhoto = "Foto usaha wajib diunggah";
    }

    if (Object.keys(errors).length > 0) {
      setStepErrors(errors);
      return;
    }
    setStepErrors({});
    setView("step3");
  };

  const handleNextStep3 = () => {
    const errors: Record<string, string> = {};
    if (!bank) {
      errors.bank = "Pilih bank penerima";
    }
    if (!accountNumber.trim()) {
      errors.accountNumber = "Nomor rekening wajib diisi";
    } else if (accountNumber.trim().length < 6) {
      errors.accountNumber = "Nomor rekening minimal 6 digit";
    }
    if (!accountHolder.trim()) {
      errors.accountHolder = "Nama pemilik rekening wajib diisi";
    } else if (
      accountHolder.trim().toLowerCase() !== fullName.trim().toLowerCase()
    ) {
      errors.accountHolder =
        "Nama pemilik rekening harus sesuai dengan nama di KTP";
    }

    if (Object.keys(errors).length > 0) {
      setStepErrors(errors);
      return;
    }
    setStepErrors({});
    setView("step4");
  };

  const handleSubmitKyc = async () => {
    const errors: Record<string, string> = {};
    if (!agreeTerms) {
      errors.agreeTerms =
        "Setujui syarat dan kebijakan privasi untuk melanjutkan";
    }
    if (!agreeDocumentation) {
      errors.agreeDocumentation =
        "Setujui dokumentasi foto untuk laporan dampak";
    }

    if (Object.keys(errors).length > 0) {
      setStepErrors(errors);
      return;
    }

    setStepErrors({});
    setIsSubmitting(true);
    try {
      await fetch("/api/kyc", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          view: "status_waiting",
          fullName,
          nik,
          ktpFile,
          selfieFile,
          disasterLetterUrl,
          businessName,
          businessType,
          businessAddress,
          businessCondition,
          businessPhoto,
          nib,
          bank,
          accountNumber,
          accountHolder,
          agreeTerms,
          agreeDocumentation,
          isFinalSubmit: true,
        }),
      });
    } catch {
      // Keep local transition smooth if offline
    } finally {
      setIsSubmitting(false);
      setView("status_waiting");
    }
  };

  const handleResetDraft = () => {
    setKtpFile(null);
    setSelfieFile(null);
    setDisasterLetterFile(null);
    setDisasterLetterUrl(null);
    setBusinessPhoto(null);
    setAgreeTerms(false);
    setAgreeDocumentation(false);
    setStepErrors({});
    setView("intro");
    try {
      localStorage.removeItem(KYC_DRAFT_STORAGE_KEY);
    } catch {
      // Ignore
    }
    void fetch("/api/kyc", { method: "DELETE" }).catch(() => { });
  };

  return (
    <div className="min-h-dvh bg-[#F7FAFE] flex flex-col justify-center py-4 sm:py-8 px-3 sm:px-6">
      <div className="w-full max-w-md mx-auto bg-white border border-[#D5E3F5] rounded-[24px] sm:rounded-[28px] shadow-suara-card p-5 sm:p-8">
        {/* ================= VIEW: INTRO MULAI KYC ================= */}
        {view === "intro" && (
          <div>
            <div className="flex items-center gap-3 mb-5 pb-2.5 border-b border-[#D5E3F5]/60">
              <button
                type="button"
                onClick={() => router.back()}
                className="w-9 h-9 rounded-full bg-[#EAF3FC] hover:bg-[#D5E3F5] text-[#013394] flex items-center justify-center transition-colors shrink-0"
                aria-label="Kembali"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <h1 className="text-base sm:text-lg font-bold text-[#12233F]">
                Verifikasi KYC
              </h1>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] text-xs font-bold mb-3 border border-[#FDE68A]">
              <span className="w-2 h-2 rounded-full bg-[#D97706]" />
              Status KYC: Belum diajukan
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-[#013394] tracking-tight leading-tight">
              Verifikasi identitas dan usahamu
            </h2>
            <p className="text-sm text-[#3A4B66] mt-2 leading-relaxed">
              Selesaikan KYC agar kamu bisa mengajukan campaign dan donasi
              tersalurkan dengan aman.
            </p>

            <div className="my-5 space-y-2.5">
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
                  className="flex items-start gap-3 p-3.5 rounded-[18px] bg-[#F7FAFE] border border-[#D5E3F5]"
                >
                  <div className="w-7 h-7 rounded-full bg-[#EAF3FC] text-[#013394] font-bold text-xs flex items-center justify-center shrink-0">
                    {item.step}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#12233F]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#3A4B66] mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#3A4B66]/80 text-center mb-5">
              Progres tersimpan otomatis sebagai draf. Kamu bisa melanjutkan
              nanti.
            </p>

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
            <div className="flex items-center gap-3 mb-4 pb-2.5 border-b border-[#D5E3F5]/60">
              <button
                type="button"
                onClick={() => setView("intro")}
                className="w-9 h-9 rounded-full bg-[#EAF3FC] hover:bg-[#D5E3F5] text-[#013394] flex items-center justify-center transition-colors shrink-0"
                aria-label="Kembali"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <h1 className="text-base sm:text-lg font-bold text-[#12233F]">
                Data diri
              </h1>
            </div>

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
                  onChange={(e) => {
                    setFullName(e.target.value);
                    clearError("fullName");
                  }}
                  placeholder="Contoh: Siti Aminah"
                  className={`w-full px-4 py-3 rounded-[16px] text-base sm:text-sm border-2 outline-none ${stepErrors.fullName
                      ? "border-[#C5221F] bg-red-50/30"
                      : "border-[#D5E3F5] focus:border-[#013394]"
                    }`}
                />
                {stepErrors.fullName && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1">
                    {stepErrors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  NIK (16 digit)
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={16}
                  value={nik}
                  onChange={(e) => {
                    setNik(e.target.value.replace(/\D/g, ""));
                    clearError("nik");
                  }}
                  placeholder="16 digit angka"
                  className={`w-full px-4 py-3 rounded-[16px] text-base sm:text-sm border-2 outline-none font-mono ${stepErrors.nik
                      ? "border-[#C5221F] bg-red-50/30"
                      : "border-[#D5E3F5] focus:border-[#013394]"
                    }`}
                />
                <p className="text-xs text-[#3A4B66]/80 mt-1">
                  Sesuai e-KTP, 16 digit.
                </p>
                {stepErrors.nik && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1">
                    {stepErrors.nik}
                  </p>
                )}
              </div>

              <ImageUploadField
                label="Foto / Scan e-KTP"
                helperText="Foto jelas & NIK terbaca (JPG, PNG, WEBP, atau PDF)"
                emptyCtaLabel="Pilih Foto / File KTP"
                allowPdf
                value={ktpFile}
                onChange={(photo) => {
                  setKtpFile(photo);
                  clearError("ktpFile");
                }}
                error={stepErrors.ktpFile}
                captureMode="environment"
              />

              <ImageUploadField
                label="Foto selfie sambil memegang KTP"
                helperText="Wajah dan KTP terlihat jelas (JPG/PNG, maks. 5 MB)"
                value={selfieFile}
                onChange={(photo) => {
                  setSelfieFile(photo);
                  clearError("selfieFile");
                }}
                error={stepErrors.selfieFile}
                captureMode="user"
              />

              <ImageUploadField
                label="Surat Keterangan Bencana / Musibah dari Pemerintah Setempat"
                helperText="Unggah surat keterangan resmi dari RT/RW, Kelurahan, Desa, atau BPBD setempat yang menerangkan bahwa Anda/lahan terdampak musibah. (Format PDF/JPG/PNG)"
                emptyCtaLabel="Pilih Surat Keterangan (PDF/JPG/PNG)"
                allowPdf
                value={disasterLetterFile}
                onChange={(photo) => {
                  setDisasterLetterFile(photo);
                  setDisasterLetterUrl(photo?.dataUrl ?? null);
                  clearError("disasterLetterUrl");
                }}
                error={stepErrors.disasterLetterUrl}
              />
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
            <div className="flex items-center gap-3 mb-4 pb-2.5 border-b border-[#D5E3F5]/60">
              <button
                type="button"
                onClick={() => setView("step1")}
                className="w-9 h-9 rounded-full bg-[#EAF3FC] hover:bg-[#D5E3F5] text-[#013394] flex items-center justify-center transition-colors shrink-0"
                aria-label="Kembali"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <h1 className="text-base sm:text-lg font-bold text-[#12233F]">
                Data usaha
              </h1>
            </div>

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
                  onChange={(e) => {
                    setBusinessName(e.target.value);
                    clearError("businessName");
                  }}
                  placeholder="Contoh: Warung Bu Siti"
                  className={`w-full px-4 py-3 rounded-[16px] text-base sm:text-sm border-2 outline-none ${stepErrors.businessName
                      ? "border-[#C5221F] bg-red-50/30"
                      : "border-[#D5E3F5] focus:border-[#013394]"
                    }`}
                />
                {stepErrors.businessName && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1">
                    {stepErrors.businessName}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Jenis usaha
                </label>
                <select
                  value={businessType}
                  onChange={(e) => {
                    setBusinessType(e.target.value);
                    clearError("businessType");
                  }}
                  className={`w-full px-4 py-3 rounded-[16px] text-base sm:text-sm border-2 outline-none bg-white ${stepErrors.businessType
                      ? "border-[#C5221F]"
                      : "border-[#D5E3F5] focus:border-[#013394]"
                    }`}
                >
                  <option value="Kuliner / Warung Sembako">
                    Kuliner / Warung Sembako
                  </option>
                  <option value="Pertanian / Perkebunan">
                    Pertanian / Perkebunan
                  </option>
                  <option value="Perbengkelan / Jasa">
                    Perbengkelan / Jasa
                  </option>
                  <option value="Perikanan / Kelautan">
                    Perikanan / Kelautan
                  </option>
                  <option value="Kerajinan / Konveksi">
                    Kerajinan / Konveksi
                  </option>
                  <option value="Lainnya">Lainnya</option>
                </select>
                {stepErrors.businessType && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1">
                    {stepErrors.businessType}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Alamat dan wilayah
                </label>
                <input
                  type="text"
                  value={businessAddress}
                  onChange={(e) => {
                    setBusinessAddress(e.target.value);
                    clearError("businessAddress");
                  }}
                  placeholder="Jalan, kelurahan, kecamatan, kota"
                  className={`w-full px-4 py-3 rounded-[16px] text-base sm:text-sm border-2 outline-none ${stepErrors.businessAddress
                      ? "border-[#C5221F] bg-red-50/30"
                      : "border-[#D5E3F5] focus:border-[#013394]"
                    }`}
                />
                {stepErrors.businessAddress && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1">
                    {stepErrors.businessAddress}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Deskripsi kondisi usaha
                </label>
                <textarea
                  rows={3}
                  value={businessCondition}
                  onChange={(e) => {
                    setBusinessCondition(e.target.value);
                    clearError("businessCondition");
                  }}
                  placeholder="Ceritakan kondisi usahamu setelah bencana"
                  className={`w-full px-4 py-2.5 rounded-[16px] text-base sm:text-sm border-2 outline-none ${stepErrors.businessCondition
                      ? "border-[#C5221F] bg-red-50/30"
                      : "border-[#D5E3F5] focus:border-[#013394]"
                    }`}
                />
                {stepErrors.businessCondition && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1">
                    {stepErrors.businessCondition}
                  </p>
                )}
              </div>

              <ImageUploadField
                label="Foto usaha"
                helperText="Foto kondisi usaha saat ini (JPG/PNG, maks. 5 MB)"
                value={businessPhoto}
                onChange={(photo) => {
                  setBusinessPhoto(photo);
                  clearError("businessPhoto");
                }}
                error={stepErrors.businessPhoto}
                captureMode="environment"
              />

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Izin usaha (NIB){" "}
                  <span className="font-normal text-slate-400 lowercase">
                    (opsional)
                  </span>
                </label>
                <input
                  type="text"
                  value={nib}
                  onChange={(e) => setNib(e.target.value)}
                  placeholder="Nomor NIB"
                  className="w-full px-4 py-3 rounded-[16px] text-base sm:text-sm border-2 border-[#D5E3F5] focus:border-[#013394] outline-none"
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
            <div className="flex items-center gap-3 mb-4 pb-2.5 border-b border-[#D5E3F5]/60">
              <button
                type="button"
                onClick={() => setView("step2")}
                className="w-9 h-9 rounded-full bg-[#EAF3FC] hover:bg-[#D5E3F5] text-[#013394] flex items-center justify-center transition-colors shrink-0"
                aria-label="Kembali"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <h1 className="text-base sm:text-lg font-bold text-[#12233F]">
                Data rekening
              </h1>
            </div>

            <div className="mb-5">
              <div className="flex justify-between items-center text-xs font-semibold text-[#013394] mb-1.5">
                <span>Langkah 3 dari 4</span>
                <span className="text-[#3A4B66]">Rekening bank</span>
              </div>
              <div className="w-full h-2 bg-[#EAF3FC] rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-[#013394] rounded-full" />
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-[16px] bg-[#EAF3FC] border border-[#D5E3F5] mb-4">
              <svg
                className="w-5 h-5 text-[#013394] shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-xs text-[#12233F] leading-relaxed">
                Nama pemilik rekening harus sama dengan nama di KTP. Rekening
                atas nama orang lain tidak dapat dipakai.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Bank
                </label>
                <select
                  value={bank}
                  onChange={(e) => {
                    setBank(e.target.value);
                    clearError("bank");
                  }}
                  className="w-full px-4 py-3 rounded-[16px] text-base sm:text-sm border-2 border-[#D5E3F5] focus:border-[#013394] outline-none bg-white"
                >
                  <option value="Bank Syariah Indonesia (BSI)">
                    Bank Syariah Indonesia (BSI)
                  </option>
                  <option value="Bank BRI">Bank BRI</option>
                  <option value="Bank Mandiri">Bank Mandiri</option>
                  <option value="Bank BNI">Bank BNI</option>
                  <option value="Bank BCA">Bank BCA</option>
                  <option value="Bank Aceh">Bank Aceh</option>
                  <option value="Bank Nagari">Bank Nagari</option>
                </select>
                {stepErrors.bank && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1">
                    {stepErrors.bank}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Nomor rekening
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={accountNumber}
                  onChange={(e) => {
                    setAccountNumber(e.target.value.replace(/\D/g, ""));
                    clearError("accountNumber");
                  }}
                  placeholder="Hanya angka"
                  className={`w-full px-4 py-3 rounded-[16px] text-base sm:text-sm border-2 outline-none font-mono ${stepErrors.accountNumber
                      ? "border-[#C5221F] bg-red-50/30"
                      : "border-[#D5E3F5] focus:border-[#013394]"
                    }`}
                />
                {stepErrors.accountNumber && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1">
                    {stepErrors.accountNumber}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F] mb-1">
                  Nama pemilik rekening
                </label>
                <input
                  type="text"
                  value={accountHolder}
                  onChange={(e) => {
                    setAccountHolder(e.target.value);
                    clearError("accountHolder");
                  }}
                  placeholder="Sesuai nama di KTP"
                  className={`w-full px-4 py-3 rounded-[16px] text-base sm:text-sm border-2 outline-none ${stepErrors.accountHolder
                      ? "border-[#C5221F] bg-red-50/30"
                      : "border-[#D5E3F5] focus:border-[#013394]"
                    }`}
                />
                {stepErrors.accountHolder && (
                  <p className="text-xs text-[#C5221F] font-semibold mt-1">
                    {stepErrors.accountHolder}
                  </p>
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
            <div className="flex items-center gap-3 mb-4 pb-2.5 border-b border-[#D5E3F5]/60">
              <button
                type="button"
                onClick={() => setView("step3")}
                className="w-9 h-9 rounded-full bg-[#EAF3FC] hover:bg-[#D5E3F5] text-[#013394] flex items-center justify-center transition-colors shrink-0"
                aria-label="Kembali"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <h1 className="text-base sm:text-lg font-bold text-[#12233F]">
                Persetujuan
              </h1>
            </div>

            <div className="mb-5">
              <div className="flex justify-between items-center text-xs font-semibold text-[#013394] mb-1.5">
                <span>Langkah 4 dari 4</span>
                <span className="text-[#3A4B66]">Persetujuan</span>
              </div>
              <div className="w-full h-2 bg-[#EAF3FC] rounded-full overflow-hidden">
                <div className="w-full h-full bg-[#013394] rounded-full" />
              </div>
            </div>

            <div className="bg-[#DDF5EA]/60 border border-[#A7E3C9] rounded-[18px] p-4 space-y-2 mb-4">
              <div className="flex items-start gap-2 text-xs font-bold text-[#0C7A53]">
                <svg
                  className="w-4 h-4 shrink-0 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="min-w-0 break-words">
                  Data diri &amp; e-KTP ({fullName}, NIK {nik.slice(0, 4)}***,
                  dokumen &amp; selfie terunggah)
                </span>
              </div>
              <div className="flex items-start gap-2 text-xs font-bold text-[#0C7A53]">
                <svg
                  className="w-4 h-4 shrink-0 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="min-w-0 break-words">
                  Data usaha ({businessName}, foto terunggah)
                </span>
              </div>
              <div className="flex items-start gap-2 text-xs font-bold text-[#0C7A53]">
                <svg
                  className="w-4 h-4 shrink-0 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="min-w-0 break-words">
                  Data rekening ({bank})
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-3">
                <input
                  id="agree-terms-checkbox"
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => {
                    setAgreeTerms(e.target.checked);
                    clearError("agreeTerms");
                  }}
                  className="mt-0.5 w-4 h-4 rounded text-[#013394] border-[#D5E3F5] focus:ring-[#013394] shrink-0 cursor-pointer"
                />
                <span className="text-xs text-[#3A4B66] leading-relaxed">
                  <label htmlFor="agree-terms-checkbox" className="cursor-pointer">
                    Saya telah membaca dan menyetujui{" "}
                  </label>
                  <button
                    type="button"
                    onClick={() => setLegalModalDoc("syarat-ketentuan")}
                    className="font-semibold text-[#013394] underline hover:text-[#3DABFA] cursor-pointer"
                  >
                    Syarat &amp; Ketentuan
                  </button>
                  <label htmlFor="agree-terms-checkbox" className="cursor-pointer">
                    {" "}serta{" "}
                  </label>
                  <button
                    type="button"
                    onClick={() => setLegalModalDoc("kebijakan-privasi")}
                    className="font-semibold text-[#013394] underline hover:text-[#3DABFA] cursor-pointer"
                  >
                    Kebijakan Privasi
                  </button>
                  <label htmlFor="agree-terms-checkbox" className="cursor-pointer">
                    {" "}yang berlaku.
                  </label>
                </span>
              </div>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeDocumentation}
                  onChange={(e) => {
                    setAgreeDocumentation(e.target.checked);
                    clearError("agreeDocumentation");
                  }}
                  className="mt-0.5 w-4 h-4 rounded text-[#013394] border-[#D5E3F5] focus:ring-[#013394] shrink-0"
                />
                <span className="text-xs text-[#3A4B66] leading-relaxed">
                  Saya menyetujui pengambilan dan penayangan foto dokumentasi
                  usaha untuk laporan dampak (Impact Tracker).
                </span>
              </label>

              {Object.keys(stepErrors).length > 0 && (
                <p className="text-xs text-[#C5221F] font-semibold">
                  Centang kedua persetujuan di atas untuk melanjutkan.
                </p>
              )}
            </div>

            <p className="text-[11px] text-[#3A4B66]/80 bg-[#F7FAFE] border border-[#D5E3F5] rounded-[14px] p-3 mt-4 leading-relaxed">
              Data KYC disimpan terenkripsi, hanya dapat diakses admin
              berwenang, dan tidak ditampilkan ke publik atau donatur.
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
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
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
              Admin SUARA sedang memeriksa dokumen dan datamu. Kamu akan
              mendapat notifikasi untuk setiap hasil.
            </p>

            <div className="bg-[#F7FAFE] border border-[#D5E3F5] rounded-[20px] p-4 my-6 text-left space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#0C7A53] text-white flex items-center justify-center text-xs font-bold shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#12233F]">
                    Pengajuan diterima
                  </h4>
                  <p className="text-[11px] text-[#3A4B66]">
                    Data sudah masuk ke sistem
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#013394] text-white flex items-center justify-center text-xs font-bold shrink-0">
                  2
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#12233F]">
                    Diperiksa admin
                  </h4>
                  <p className="text-[11px] text-[#3A4B66]">
                    Sedang berlangsung (SLA 3-5 hari kerja)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 opacity-60">
                <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold shrink-0">
                  3
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#12233F]">
                    Hasil verifikasi
                  </h4>
                  <p className="text-[11px] text-[#3A4B66]">
                    Kamu akan diberi tahu melalui notifikasi
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Link
                href="/penerima/dashboard"
                className="block w-full bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all"
              >
                Ke Dashboard Penerima
              </Link>
              <a
                href="mailto:official.suara2026@gmail.com"
                className="block w-full border border-[#D5E3F5] hover:border-[#013394] text-[#013394] font-semibold py-2.5 px-4 rounded-full text-xs transition-colors"
              >
                Hubungi admin SUARA (official.suara2026@gmail.com)
              </a>
              <button
                type="button"
                onClick={() => setView("status_verified")}
                className="text-xs font-semibold text-[#013394] hover:underline block mx-auto pt-1"
              >
                [Demo] Pratinjau status Terverifikasi
              </button>
              <button
                type="button"
                onClick={handleResetDraft}
                className="text-xs text-slate-500 hover:underline block mx-auto"
              >
                Ajukan ulang / reset draf
              </button>
            </div>
          </div>
        )}

        {/* ================= STATUS 2: TERVERIFIKASI ================= */}
        {view === "status_verified" && (
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-[#DDF5EA] text-[#0C7A53] flex items-center justify-center mx-auto mb-3 shadow-sm">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M5 13l4 4L19 7"
                />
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
              Identitas dan usahamu sudah diverifikasi. Kini kamu bisa
              mengajukan campaign pemulihan usaha.
            </p>

            <div className="mt-8 space-y-3">
              <Link
                href="/penerima/dashboard"
                className="block w-full bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all"
              >
                Ke Dashboard Penerima
              </Link>
              <a
                href="mailto:official.suara2026@gmail.com"
                className="block w-full border border-[#D5E3F5] hover:border-[#013394] text-[#013394] font-semibold py-2.5 px-4 rounded-full text-xs transition-colors"
              >
                Hubungi admin SUARA (official.suara2026@gmail.com)
              </a>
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
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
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

            <div className="bg-[#FFFBEB] border border-[#FCD34D] rounded-[20px] p-4 my-5 text-left space-y-3">
              <div>
                <h4 className="text-xs font-bold text-[#92400E] uppercase tracking-wide">
                  1. Foto e-KTP
                </h4>
                <p className="text-xs text-[#78350F] mt-0.5">
                  Foto buram dan NIK tidak terbaca jelas. Mohon unggah ulang
                  foto e-KTP dengan pencahayaan terang.
                </p>
              </div>
              <div className="pt-2 border-t border-[#FCD34D]/60">
                <h4 className="text-xs font-bold text-[#92400E] uppercase tracking-wide">
                  2. Nama pemilik rekening
                </h4>
                <p className="text-xs text-[#78350F] mt-0.5">
                  Nama pada buku tabungan berbeda dengan nama di KTP. Rekening
                  harus atas nama pribadi sesuai KTP.
                </p>
              </div>
            </div>

            <p className="text-[11px] text-[#3A4B66] mb-6">
              Kesempatan mengajukan ulang terbatas. Pastikan data benar sebelum
              mengirim.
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
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M6 18L18 6M6 6l12 12"
                />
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
              Hubungi admin SUARA untuk bantuan lebih lanjut terkait pengajuan
              usahamu.
            </p>

            <div className="bg-red-50/70 border border-red-200 rounded-[20px] p-4 my-5 text-left">
              <h4 className="text-xs font-bold text-[#C5221F] uppercase tracking-wide">
                Alasan dari admin
              </h4>
              <p className="text-xs text-[#7A1020] mt-1 leading-relaxed">
                Data usaha belum memenuhi syarat kriteria UMKM terdampak bencana
                di wilayah pilot SUARA.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="mailto:official.suara2026@gmail.com"
                className="block w-full bg-[#013394] hover:bg-[#012773] text-white font-bold py-3.5 px-6 rounded-full shadow-suara transition-all"
              >
                Hubungi admin SUARA
              </a>
              <p className="text-[11px] text-[#3A4B66]">
                Email resmi:{" "}
                <a
                  href="mailto:official.suara2026@gmail.com"
                  className="font-semibold text-[#013394] underline break-all"
                >
                  official.suara2026@gmail.com
                </a>
              </p>
              <button
                type="button"
                onClick={handleResetDraft}
                className="text-xs font-semibold text-[#013394] hover:underline block mx-auto pt-1"
              >
                Kembali ke awal
              </button>
            </div>
          </div>
        )}
      </div>
      <LegalDocumentModal
        docType={legalModalDoc}
        onClose={() => setLegalModalDoc(null)}
        onAgree={() => {
          setAgreeTerms(true);
          clearError("agreeTerms");
        }}
      />
    </div>
  );
}
