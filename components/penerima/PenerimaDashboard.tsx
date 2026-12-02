"use client";

import React, { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useApp,
  type RecipientDraft,
  type UpdateTypeOption,
} from "@/context/AppContext";
import {
  formatFileSize,
  processImageUpload,
  type UploadedPhoto,
} from "@/shared/utils/imageUpload";

const MAX_PHOTOS_PER_UPDATE = 5;

const UPDATE_TYPES: {
  value: UpdateTypeOption;
  desc: string;
}[] = [
  {
    value: "Usaha mulai beroperasi",
    desc: "Tempat usaha sudah dibersihkan & mulai melayani pembeli",
  },
  {
    value: "Perkembangan usaha",
    desc: "Penambahan stok, etalase, atau perbaikan alat usaha",
  },
  {
    value: "Usaha pulih",
    desc: "Usaha sudah berjalan stabil seperti sebelum bencana",
  },
];

interface PenerimaDashboardProps {
  initialView?: "dashboard" | "upload" | "akun";
}

export default function PenerimaDashboard({
  initialView = "dashboard",
}: PenerimaDashboardProps) {
  const router = useRouter();
  const galleryInputId = useId();
  const cameraInputId = useId();
  const {
    campaigns,
    recipientUpdates,
    recipientDrafts,
    penerimaDraftsCount,
    submitRecipientUpdate,
    saveRecipientDraft,
    sendRecipientDraft,
    deleteRecipientDraft,
    approveRecipientUpdate,
    logoutPenerima,
  } = useApp();

  const [activeView, setActiveView] = useState<"dashboard" | "upload" | "akun">(
    initialView
  );
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);

  // Upload form state
  const [editingDraftId, setEditingDraftId] = useState<string | undefined>(
    undefined
  );
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(
    campaigns[0]?.id || "bu-siti"
  );
  const [updateType, setUpdateType] =
    useState<UpdateTypeOption>("Perkembangan usaha");
  const [selectedStage, setSelectedStage] = useState(
    "Tahap 2: Pengadaan etalase & stok"
  );
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [photoDate, setPhotoDate] = useState("");
  const [caption, setCaption] = useState("");
  const [consentGranted, setConsentGranted] = useState(true);
  const [isProcessingPhotos, setIsProcessingPhotos] = useState(false);
  const [uploadErrors, setUploadErrors] = useState<{
    photos?: string;
    caption?: string;
    consent?: string;
  }>({});
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [previewPhoto, setPreviewPhoto] = useState<UploadedPhoto | null>(null);

  const resetUploadForm = () => {
    setEditingDraftId(undefined);
    setUpdateType("Perkembangan usaha");
    setSelectedStage("Tahap 2: Pengadaan etalase & stok");
    setPhotos([]);
    setPhotoDate("");
    setCaption("");
    setConsentGranted(true);
    setUploadErrors({});
    setUploadSuccess(false);
  };

  const openNewUpload = () => {
    resetUploadForm();
    setNoticeMessage(null);
    setActiveView("upload");
  };

  const handleLoadDraftForEdit = (draft: RecipientDraft) => {
    setEditingDraftId(draft.id);
    setSelectedCampaignId(draft.campaignId);
    setUpdateType(draft.updateType);
    setSelectedStage(draft.stage);
    setPhotos(draft.photos);
    setPhotoDate(draft.photoDate);
    setCaption(draft.caption);
    setConsentGranted(draft.hasPeopleConsent);
    setUploadErrors({});
    setUploadSuccess(false);
    setNoticeMessage(null);
    setActiveView("upload");
  };

  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const remainingSlots = MAX_PHOTOS_PER_UPDATE - photos.length;
    if (remainingSlots <= 0) {
      setUploadErrors((prev) => ({
        ...prev,
        photos: `Maksimal ${MAX_PHOTOS_PER_UPDATE} foto per update.`,
      }));
      return;
    }

    const incoming = Array.from(fileList);
    const filesToProcess = incoming.slice(0, remainingSlots);
    const errors: string[] = [];

    if (incoming.length > remainingSlots) {
      errors.push(
        `Maksimal ${MAX_PHOTOS_PER_UPDATE} foto per update. Hanya ${remainingSlots} foto pertama yang ditambahkan.`
      );
    }

    setIsProcessingPhotos(true);
    const added: UploadedPhoto[] = [];

    for (const file of filesToProcess) {
      try {
        const processed = await processImageUpload(file);
        added.push(processed);
      } catch (err) {
        errors.push(
          `${file.name}: ${
            err instanceof Error ? err.message : "Gagal memproses foto."
          }`
        );
      }
    }

    setIsProcessingPhotos(false);

    if (added.length > 0) {
      setPhotos((prev) => [...prev, ...added]);
    }
    setUploadErrors((prev) => ({
      ...prev,
      photos: errors.length > 0 ? errors[0] : undefined,
    }));
  };

  const handleRemovePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
    setUploadErrors((prev) => ({ ...prev, photos: undefined }));
  };

  const handleSaveUpload = (isDraft: boolean) => {
    if (isDraft) {
      if (photos.length === 0 && !caption.trim()) {
        setUploadErrors({
          photos: "Tambahkan minimal 1 foto atau keterangan sebelum menyimpan draf.",
        });
        return;
      }
      saveRecipientDraft({
        id: editingDraftId,
        campaignId: selectedCampaignId,
        updateType,
        stage: selectedStage,
        caption,
        photoDate,
        photos,
        hasPeopleConsent: consentGranted,
      });
      resetUploadForm();
      setNoticeMessage(
        "Update disimpan sebagai draf dan siap dikirim kapan saja."
      );
      setActiveView("dashboard");
      return;
    }

    const nextErrors: typeof uploadErrors = {};
    if (photos.length === 0) {
      nextErrors.photos = "Unggah minimal 1 foto perkembangan usaha.";
    }
    if (!caption.trim()) {
      nextErrors.caption =
        "Keterangan foto wajib diisi (contoh: Warung kembali buka).";
    }
    if (!consentGranted) {
      nextErrors.consent =
        "Centang persetujuan penayangan foto untuk melanjutkan.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setUploadErrors(nextErrors);
      return;
    }

    setUploadErrors({});
    submitRecipientUpdate({
      campaignId: selectedCampaignId,
      updateType,
      stage: selectedStage,
      caption,
      photoDate,
      photos,
      hasPeopleConsent: consentGranted,
      draftId: editingDraftId,
    });
    setUploadSuccess(true);
  };

  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      logoutPenerima();
      setIsLoggingOut(false);
      setShowLogoutConfirm(false);
      router.push("/");
    }, 800);
  };

  return (
    <div className="w-full max-w-md md:max-w-4xl mx-auto min-h-dvh bg-[#F7FAFE] pb-28 text-[#12233F]">
      {/* App Bar */}
      <div className="sticky top-0 z-30 bg-[#F7FAFE]/95 backdrop-blur-md px-4 py-3 border-b border-[#D5E3F5]/60 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {activeView !== "dashboard" ? (
            <button
              type="button"
              onClick={() => {
                setUploadSuccess(false);
                setActiveView("dashboard");
              }}
              className="p-1.5 -ml-1 text-[#013394] hover:bg-[#EAF3FC] rounded-full shrink-0"
              aria-label="Kembali ke Dashboard"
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
          ) : (
            <Link
              href="/"
              className="p-1.5 -ml-1 text-[#013394] hover:bg-[#EAF3FC] rounded-full shrink-0"
              aria-label="Kembali ke Beranda"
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
            </Link>
          )}
          <h1 className="text-base font-bold text-[#12233F] truncate">
            {activeView === "dashboard"
              ? "Dashboard Penerima"
              : activeView === "upload"
              ? "Update Perkembangan Usaha"
              : "Akun Penerima"}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => {
            setUploadSuccess(false);
            setActiveView(activeView === "akun" ? "dashboard" : "akun");
          }}
          className="text-xs font-bold text-[#013394] bg-[#EAF3FC] hover:bg-[#D5E3F5] px-3 py-1.5 rounded-full shrink-0 transition-colors"
        >
          {activeView === "akun" ? "Tutup" : "Akun"}
        </button>
      </div>

      <div className="p-4 space-y-4">
        {noticeMessage && (
          <div className="p-3.5 bg-[#DDF5EA] border border-[#A7E3C9] text-[#0C7A53] rounded-2xl text-xs font-semibold flex items-center justify-between gap-2">
            <span>✓ {noticeMessage}</span>
            <button
              type="button"
              onClick={() => setNoticeMessage(null)}
              className="text-[#0C7A53]/70 hover:text-[#0C7A53] font-bold px-1"
              aria-label="Tutup pesan"
            >
              ✕
            </button>
          </div>
        )}

        {/* 1. DASHBOARD VIEW */}
        {activeView === "dashboard" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            <div className="md:col-span-5 space-y-4">
              {/* Beneficiary Info Card */}
              <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#013394] text-white flex items-center justify-center font-bold text-lg shrink-0">
                    S
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-base font-black text-[#12233F] truncate">
                      Halo, Bu Siti
                    </h2>
                    <p className="text-xs text-slate-500">
                      Pemilik usaha · penerima manfaat terverifikasi
                    </p>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-600 truncate">
                    Warung Sembako Bu Siti
                  </span>
                  <span className="text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full shrink-0">
                    Dana tersalurkan
                  </span>
                </div>
              </div>

              {/* Quick Action Button */}
              <button
                type="button"
                onClick={openNewUpload}
                className="w-full py-3.5 px-4 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-sm shadow-md flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                <span>Tambah Update Perkembangan</span>
              </button>

              <Link
                href="/kyc"
                className="block w-full py-2.5 px-4 bg-white border border-[#D5E3F5] hover:border-[#013394] text-[#013394] font-bold rounded-full text-xs text-center transition-colors"
              >
                Kelola / Perbarui Data KYC Usaha
              </Link>
            </div>

            <div className="md:col-span-7 space-y-4">
              {/* Draft Cards */}
              {recipientDrafts.length > 0 && (
                <div className="space-y-3">
                  {recipientDrafts.map((draft) => (
                    <div
                      key={draft.id}
                      className="p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-2.5 shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="shrink-0">⚠️</span>
                          <span className="text-xs font-bold text-amber-900 truncate">
                            Draf Update · {draft.updateType}
                          </span>
                        </div>
                        <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full shrink-0">
                          {draft.photos.length} foto
                        </span>
                      </div>
                      <p className="text-xs text-amber-800/90 leading-relaxed line-clamp-2">
                        {draft.caption || "Belum ada keterangan foto."}
                      </p>
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => handleLoadDraftForEdit(draft)}
                          className="py-2 px-3 bg-white border border-amber-300 text-amber-900 font-bold rounded-full text-xs hover:bg-amber-100 transition-colors"
                        >
                          Lanjutkan Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            sendRecipientDraft(draft.id);
                            setNoticeMessage(
                              "Draf berhasil dikirim untuk ditinjau relawan/admin."
                            );
                          }}
                          className="py-2 px-3 bg-[#013394] text-white font-bold rounded-full text-xs shadow-sm hover:bg-[#012773] transition-colors"
                        >
                          Kirim draf
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteRecipientDraft(draft.id)}
                        className="text-[11px] font-semibold text-amber-800/80 hover:text-rose-700 underline block mx-auto"
                      >
                        Hapus draf
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Riwayat Update Card */}
              <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#3A4B66]">
                    Riwayat Update Perkembangan
                  </h3>
                  <span className="text-[11px] text-slate-400">
                    {recipientUpdates.length} update
                  </span>
                </div>

                <div className="space-y-3">
                  {recipientUpdates.map((upd) => {
                    const thumb = upd.photos[0]?.dataUrl || "/images/bu-siti.jpg";
                    return (
                      <div
                        key={upd.id}
                        className="p-3 bg-[#F7FAFE] border border-[#D5E3F5]/70 rounded-xl space-y-2.5"
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-200 border border-[#D5E3F5]">
                            <Image
                              src={thumb}
                              alt={upd.updateType}
                              fill
                              unoptimized={thumb.startsWith("data:")}
                              className="object-cover"
                            />
                            {upd.photos.length > 1 && (
                              <span className="absolute bottom-1 right-1 bg-black/70 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                                +{upd.photos.length - 1}
                              </span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span className="text-[10px] font-bold text-slate-400">
                                {upd.createdAt}
                              </span>
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                  upd.status === "Ditampilkan"
                                    ? "bg-[#DDF5EA] text-[#0C7A53]"
                                    : upd.status === "Menunggu tinjauan"
                                    ? "bg-[#FEF3C7] text-[#92400E]"
                                    : "bg-rose-100 text-[#C5221F]"
                                }`}
                              >
                                {upd.status}
                              </span>
                            </div>
                            <h4 className="text-xs font-bold text-[#12233F] mt-1">
                              {upd.updateType}
                            </h4>
                            <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                              {upd.caption}
                            </p>
                          </div>
                        </div>

                        {upd.status === "Menunggu tinjauan" && (
                          <div className="pt-1.5 border-t border-[#D5E3F5]/70 flex items-center justify-between gap-2">
                            <span className="text-[10px] text-[#3A4B66]">
                              Menunggu verifikasi relawan/admin
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                approveRecipientUpdate(upd.id);
                                setNoticeMessage(
                                  "Update disetujui! Foto kini tampil di Impact Tracker donatur."
                                );
                              }}
                              className="text-[10px] font-bold text-[#013394] hover:underline shrink-0"
                            >
                              [Demo] Setujui tampil
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. UPLOAD FOTO UPDATE VIEW (US-16) */}
        {activeView === "upload" && (
          <div className="max-w-xl mx-auto space-y-4">
            {uploadSuccess ? (
              <div className="py-10 bg-white rounded-3xl border border-[#D5E3F5] text-center px-6 space-y-4 shadow-sm">
                <div className="w-16 h-16 rounded-full bg-[#DDF5EA] text-[#0C7A53] mx-auto flex items-center justify-center text-2xl font-bold">
                  ✓
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-xl font-black text-[#12233F]">
                    Update diterima!
                  </h2>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] text-xs font-bold">
                    <span className="w-2 h-2 rounded-full bg-[#D97706]" />
                    Status: Menunggu tinjauan
                  </div>
                  <p className="text-xs text-[#3A4B66] max-w-xs mx-auto leading-relaxed pt-1">
                    Foto dan keterangan perkembangan usahamu akan ditinjau
                    relawan atau admin sebelum tampil di Impact Tracker donatur.
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      resetUploadForm();
                      setActiveView("dashboard");
                    }}
                    className="w-full py-3.5 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-sm shadow-md"
                  >
                    Lihat riwayat update
                  </button>
                  <button
                    type="button"
                    onClick={openNewUpload}
                    className="w-full py-2.5 border border-[#D5E3F5] text-[#013394] font-bold rounded-full text-xs hover:bg-[#EAF3FC]"
                  >
                    Unggah update lainnya
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Campaign Select */}
                <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-2">
                  <label className="block text-xs font-bold text-[#12233F]">
                    Usaha / Campaign yang Diperbarui
                  </label>
                  <select
                    value={selectedCampaignId}
                    onChange={(e) => setSelectedCampaignId(e.target.value)}
                    className="w-full p-2.5 text-base sm:text-xs border border-[#D5E3F5] rounded-xl focus:border-[#013394] focus:outline-none bg-white font-medium"
                  >
                    {campaigns.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title} ({c.location})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Jenis Update Radio Cards */}
                <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-2.5">
                  <label className="block text-xs font-bold text-[#12233F]">
                    Jenis Update Perkembangan
                  </label>
                  <div className="space-y-2">
                    {UPDATE_TYPES.map((item) => {
                      const active = updateType === item.value;
                      return (
                        <button
                          key={item.value}
                          type="button"
                          onClick={() => setUpdateType(item.value)}
                          className={`w-full text-left p-3 rounded-xl border-2 transition-all flex items-start gap-2.5 ${
                            active
                              ? "border-[#013394] bg-[#EAF3FC]/50"
                              : "border-[#D5E3F5] bg-white hover:border-[#3DABFA]"
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                              active
                                ? "border-[#013394] bg-[#013394]"
                                : "border-slate-300"
                            }`}
                          >
                            {active && (
                              <span className="w-1.5 h-1.5 rounded-full bg-white" />
                            )}
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#12233F]">
                              {item.value}
                            </div>
                            <div className="text-[11px] text-[#3A4B66]">
                              {item.desc}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Stage Select */}
                <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-2">
                  <label className="block text-xs font-bold text-[#12233F]">
                    Tahap Penyaluran Dana
                  </label>
                  <select
                    value={selectedStage}
                    onChange={(e) => setSelectedStage(e.target.value)}
                    className="w-full p-2.5 text-base sm:text-xs border border-[#D5E3F5] rounded-xl focus:border-[#013394] focus:outline-none bg-white font-medium"
                  >
                    <option>Tahap 1: Pembelian bahan sembako darurat</option>
                    <option>Tahap 2: Pengadaan etalase &amp; stok</option>
                    <option>Tahap 3: Usaha siap buka kembali</option>
                  </select>
                </div>

                {/* Real Multi-Photo Upload Area */}
                <div
                  className={`bg-white p-4 rounded-2xl border space-y-3 ${
                    uploadErrors.photos ? "border-[#C5221F]" : "border-[#D5E3F5]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <label className="text-xs font-bold text-[#12233F]">
                      Foto Kegiatan Usaha
                    </label>
                    <span className="text-[11px] font-bold text-[#013394] bg-[#EAF3FC] px-2.5 py-0.5 rounded-full">
                      {photos.length} dari {MAX_PHOTOS_PER_UPDATE} foto
                    </span>
                  </div>

                  {/* Upload trigger area */}
                  <div className="border-2 border-dashed border-[#3DABFA] bg-[#EAF3FC]/40 rounded-2xl p-4 text-center space-y-3">
                    <div className="w-11 h-11 rounded-full bg-[#013394] text-white flex items-center justify-center mx-auto">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#013394]">
                        {isProcessingPhotos
                          ? "Memproses foto…"
                          : "Pilih foto dari galeri atau ambil foto"}
                      </p>
                      <p className="text-[11px] text-[#3A4B66] mt-0.5">
                        Format JPG atau PNG, maks. 5 MB/foto (maks. 5 foto)
                      </p>
                    </div>

                    <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
                      <label
                        htmlFor={galleryInputId}
                        className={`cursor-pointer inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-xs font-bold transition-colors ${
                          photos.length >= MAX_PHOTOS_PER_UPDATE
                            ? "bg-slate-200 text-slate-400 pointer-events-none"
                            : "bg-[#013394] hover:bg-[#012773] text-white shadow-sm"
                        }`}
                      >
                        <span>Pilih dari Galeri</span>
                      </label>

                      <label
                        htmlFor={cameraInputId}
                        className={`cursor-pointer inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full border text-xs font-bold transition-colors ${
                          photos.length >= MAX_PHOTOS_PER_UPDATE
                            ? "border-slate-200 bg-slate-100 text-slate-400 pointer-events-none"
                            : "border-[#013394] bg-white hover:bg-[#EAF3FC] text-[#013394]"
                        }`}
                      >
                        <span>Ambil Foto</span>
                      </label>
                    </div>
                  </div>

                  {/* Hidden real file inputs */}
                  <input
                    id={galleryInputId}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    disabled={
                      isProcessingPhotos ||
                      photos.length >= MAX_PHOTOS_PER_UPDATE
                    }
                    onChange={(e) => {
                      void handleFilesSelected(e.target.files);
                      e.target.value = "";
                    }}
                    className="sr-only"
                  />
                  <input
                    id={cameraInputId}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    disabled={
                      isProcessingPhotos ||
                      photos.length >= MAX_PHOTOS_PER_UPDATE
                    }
                    onChange={(e) => {
                      void handleFilesSelected(e.target.files);
                      e.target.value = "";
                    }}
                    className="sr-only"
                  />

                  {/* Uploaded Photo Previews Grid */}
                  {photos.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
                      {photos.map((photo) => (
                        <div
                          key={photo.id}
                          className="relative rounded-xl overflow-hidden border border-[#D5E3F5] bg-slate-100 group"
                        >
                          <button
                            type="button"
                            onClick={() => setPreviewPhoto(photo)}
                            className="relative block w-full aspect-square focus:outline-none"
                            aria-label={`Perbesar ${photo.name}`}
                          >
                            <Image
                              src={photo.dataUrl}
                              alt={photo.name}
                              fill
                              unoptimized
                              className="object-cover"
                            />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleRemovePhoto(photo.id)}
                            className="absolute top-1.5 right-1.5 w-6 h-6 bg-black/70 hover:bg-[#C5221F] text-white rounded-full flex items-center justify-center text-[11px] font-bold shadow-sm transition-colors"
                            aria-label={`Hapus ${photo.name}`}
                          >
                            ✕
                          </button>

                          <div className="px-2 py-1 bg-white/95 border-t border-[#D5E3F5]/60">
                            <p className="text-[10px] font-semibold text-[#12233F] truncate">
                              {photo.name}
                            </p>
                            <p className="text-[9px] text-slate-500">
                              {formatFileSize(photo.size)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {uploadErrors.photos && (
                    <p className="text-xs text-[#C5221F] font-semibold">
                      {uploadErrors.photos}
                    </p>
                  )}
                </div>

                {/* Caption & Optional Photo Date */}
                <div
                  className={`bg-white p-4 rounded-2xl border space-y-3 ${
                    uploadErrors.caption
                      ? "border-[#C5221F]"
                      : "border-[#D5E3F5]"
                  }`}
                >
                  <div>
                    <label className="block text-xs font-bold text-[#12233F] mb-1.5">
                      Keterangan Perkembangan Usaha (wajib)
                    </label>
                    <textarea
                      rows={4}
                      value={caption}
                      onChange={(e) => {
                        setCaption(e.target.value);
                        if (uploadErrors.caption) {
                          setUploadErrors((prev) => ({
                            ...prev,
                            caption: undefined,
                          }));
                        }
                      }}
                      placeholder="Contoh: Hari ini timbangan baru dan beras 10 karung sudah datang. Warung mulai dibuka kembali..."
                      className="w-full p-3 text-base sm:text-xs border border-[#D5E3F5] rounded-xl focus:border-[#013394] focus:outline-none"
                    />
                    {uploadErrors.caption && (
                      <p className="text-xs text-[#C5221F] font-semibold mt-1">
                        {uploadErrors.caption}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#12233F] mb-1">
                      Tanggal pengambilan foto{" "}
                      <span className="font-normal text-slate-400">
                        (opsional)
                      </span>
                    </label>
                    <input
                      type="date"
                      value={photoDate}
                      onChange={(e) => setPhotoDate(e.target.value)}
                      className="w-full p-2.5 text-base sm:text-xs border border-[#D5E3F5] rounded-xl focus:border-[#013394] focus:outline-none bg-white"
                    />
                  </div>
                </div>

                {/* Consent Checkbox */}
                <div
                  className={`bg-white p-3.5 rounded-2xl border ${
                    uploadErrors.consent
                      ? "border-[#C5221F]"
                      : "border-[#D5E3F5]"
                  }`}
                >
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentGranted}
                      onChange={(e) => {
                        setConsentGranted(e.target.checked);
                        if (uploadErrors.consent) {
                          setUploadErrors((prev) => ({
                            ...prev,
                            consent: undefined,
                          }));
                        }
                      }}
                      className="mt-0.5 w-4 h-4 rounded text-[#013394] shrink-0"
                    />
                    <span className="text-xs text-slate-600 leading-relaxed">
                      Jika ada orang di foto, orang tersebut mengizinkan fotonya
                      ditampilkan pada halaman Impact Tracker (wajah anak di
                      bawah umur tidak ditampilkan).
                    </span>
                  </label>
                  {uploadErrors.consent && (
                    <p className="text-xs text-[#C5221F] font-semibold mt-1.5">
                      {uploadErrors.consent}
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    disabled={isProcessingPhotos}
                    onClick={() => handleSaveUpload(false)}
                    className="w-full py-3.5 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-sm shadow-md disabled:opacity-50"
                  >
                    Kirim Update Perkembangan
                  </button>
                  <button
                    type="button"
                    disabled={isProcessingPhotos}
                    onClick={() => handleSaveUpload(true)}
                    className="w-full py-3 border border-slate-300 bg-white text-slate-700 font-semibold rounded-full text-xs hover:bg-slate-50 disabled:opacity-50"
                  >
                    Simpan Sebagai Draf
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3. AKUN MENU VIEW (US-17) */}
        {activeView === "akun" && (
          <div className="max-w-md mx-auto space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] flex items-center gap-3.5 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-[#013394] text-white flex items-center justify-center font-bold text-lg shrink-0">
                S
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-[#12233F] truncate">
                  Siti Rahayu
                </h3>
                <p className="text-xs text-slate-500 truncate">
                  Warung Sembako Bu Siti
                </p>
                <span className="inline-block mt-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  KYC terverifikasi
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#D5E3F5] divide-y divide-slate-100 overflow-hidden shadow-sm text-xs font-semibold">
              <Link
                href="/penerima/upload-foto"
                onClick={() => setActiveView("upload")}
                className="p-3.5 flex items-center justify-between text-[#12233F] hover:bg-[#F7FAFE]"
              >
                <span>Upload foto perkembangan usaha</span>
                <span className="text-slate-400">›</span>
              </Link>
              <Link
                href="/kyc"
                className="p-3.5 flex items-center justify-between text-[#12233F] hover:bg-[#F7FAFE]"
              >
                <span>Data KYC Usaha</span>
                <span className="text-slate-400">›</span>
              </Link>
              <Link
                href="/campaign/bu-siti"
                className="p-3.5 flex items-center justify-between text-[#12233F] hover:bg-[#F7FAFE]"
              >
                <span>Lihat halaman campaign</span>
                <span className="text-slate-400">›</span>
              </Link>
              <a
                href="mailto:official.suara2026@gmail.com"
                className="p-3.5 flex items-center justify-between gap-2 text-[#12233F] hover:bg-[#F7FAFE]"
              >
                <span className="truncate">
                  Hubungi admin (official.suara2026@gmail.com)
                </span>
                <span className="text-slate-400 shrink-0">›</span>
              </a>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowLogoutConfirm(true)}
                className="w-full py-3 border-2 border-rose-300 text-rose-600 hover:bg-rose-50 font-bold rounded-full text-xs transition-colors"
              >
                Keluar dari akun
              </button>
            </div>
          </div>
        )}
      </div>

      {/* PHOTO LIGHTBOX PREVIEW */}
      {previewPhoto && (
        <div
          onClick={() => setPreviewPhoto(null)}
          className="fixed inset-0 z-50 bg-black/90 flex flex-col justify-between p-4"
        >
          <div className="flex items-center justify-between text-white">
            <span className="text-xs font-semibold truncate pr-4">
              {previewPhoto.name}
            </span>
            <button
              type="button"
              onClick={() => setPreviewPhoto(null)}
              className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center font-bold"
              aria-label="Tutup"
            >
              ✕
            </button>
          </div>
          <div className="relative w-full max-w-md mx-auto h-[65vh] rounded-2xl overflow-hidden">
            <Image
              src={previewPhoto.dataUrl}
              alt={previewPhoto.name}
              fill
              unoptimized
              className="object-contain"
            />
          </div>
          <div className="text-center text-xs text-white/75 pb-2">
            Ketuk di mana saja untuk menutup
          </div>
        </div>
      )}

      {/* LOGOUT CONFIRMATION SHEET */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-4 shadow-2xl max-h-[85dvh] overflow-y-auto">
            <h3 className="text-base font-bold text-[#12233F]">
              Keluar dari akun?
            </h3>
            <p className="text-xs text-[#3A4B66] leading-relaxed">
              Data usaha dan KYC Anda tetap aman. Anda perlu masuk lagi untuk
              membukanya.
            </p>

            {penerimaDraftsCount > 0 && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 space-y-0.5">
                <div className="font-bold">
                  {penerimaDraftsCount} foto belum terkirim
                </div>
                <div className="text-[11px] text-amber-800">
                  Foto disimpan sebagai draf dan bisa dikirim setelah Anda masuk
                  lagi.
                </div>
              </div>
            )}

            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="w-full py-3 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-sm shadow-md flex items-center justify-center gap-2"
              >
                {isLoggingOut ? "Sedang keluar…" : "Ya, keluar"}
              </button>
              <button
                type="button"
                onClick={() => setShowLogoutConfirm(false)}
                className="w-full py-2.5 border border-slate-300 text-slate-600 font-semibold rounded-full text-xs hover:bg-slate-50"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LOGGING OUT SPINNER OVERLAY */}
      {isLoggingOut && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm space-y-3">
          <div className="w-12 h-12 rounded-full border-4 border-[#EAF3FC] border-t-[#013394] animate-spin" />
          <div className="text-sm font-bold text-[#12233F]">Sedang keluar…</div>
          <div className="text-xs text-slate-400">Mohon tunggu sebentar.</div>
        </div>
      )}
    </div>
  );
}
