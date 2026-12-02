"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  formatFileSize,
  processImageUpload,
  type UploadedPhoto,
} from "@/shared/utils/imageUpload";

interface ImageUploadFieldProps {
  label: string;
  helperText?: string;
  value: UploadedPhoto | null;
  onChange: (photo: UploadedPhoto | null) => void;
  error?: string;
  captureMode?: "user" | "environment";
  emptyCtaLabel?: string;
  allowPdf?: boolean;
}

/**
 * Reusable mobile-friendly file/camera upload field supporting direct button
 * triggers, clickable dropzone, drag-and-drop, image & PDF preview, and validation.
 */
export default function ImageUploadField({
  label,
  helperText = "Format JPG, PNG, atau WEBP.",
  value,
  onChange,
  error,
  captureMode = "environment",
  emptyCtaLabel = "Pilih dari Galeri",
  allowPdf = false,
}: ImageUploadFieldProps) {
  const galleryRef = useRef<HTMLInputElement | null>(null);
  const cameraRef = useRef<HTMLInputElement | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const isPdf = value?.type === "application/pdf";

  const openGalleryPicker = () => {
    if (isProcessing) return;
    galleryRef.current?.click();
  };

  const openCameraPicker = () => {
    if (isProcessing) return;
    cameraRef.current?.click();
  };

  const handleFileSelected = async (file: File | undefined | null) => {
    if (!file) return;
    setLocalError(null);
    setIsProcessing(true);
    try {
      const processed = await processImageUpload(file, {
        allowPdf,
        maxDimension: 1000,
      });
      onChange(processed);
    } catch (err) {
      setLocalError(
        err instanceof Error ? err.message : "Gagal memproses berkas."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    void handleFileSelected(file);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    void handleFileSelected(file);
  };

  const displayError = localError || error;
  const acceptAttr = allowPdf
    ? "image/jpeg,image/png,image/webp,image/*,.pdf,application/pdf"
    : "image/jpeg,image/png,image/webp,image/*";

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold uppercase tracking-wider text-[#12233F]">
        {label}
      </label>

      {value ? (
        <div
          className={`rounded-[18px] border-2 p-3 bg-[#F7FAFE] transition-colors ${
            displayError
              ? "border-[#C5221F]"
              : "border-[#0C7A53]/40 bg-[#DDF5EA]/25"
          }`}
        >
          <div className="flex items-center gap-3">
            {isPdf ? (
              <a
                href={value.dataUrl}
                download={value.name}
                className="w-16 h-16 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex flex-col items-center justify-center shrink-0 hover:bg-rose-100 transition-colors"
                title="Unduh / buka PDF"
              >
                <span className="text-xs font-black">PDF</span>
                <span className="text-[10px]">Dokumen</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setShowPreviewModal(true)}
                className="relative w-16 h-16 rounded-xl overflow-hidden bg-slate-200 border border-[#D5E3F5] shrink-0 focus:outline-none focus:ring-2 focus:ring-[#013394]"
                aria-label={`Perbesar ${label}`}
              >
                <Image
                  src={value.dataUrl}
                  alt={value.name}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </button>
            )}

            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0C7A53] bg-[#DDF5EA] px-2 py-0.5 rounded-full">
                <span>✓</span>
                <span>{isPdf ? "PDF terunggah" : "Foto terunggah"}</span>
              </div>
              <p className="text-xs font-bold text-[#12233F] truncate mt-1">
                {value.name}
              </p>
              <p className="text-[11px] text-[#3A4B66]">
                {formatFileSize(value.size)} ·{" "}
                {isPdf
                  ? "Ketuk ikon PDF untuk unduh"
                  : "Ketuk foto untuk pratinjau"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-3">
            <button
              type="button"
              onClick={openGalleryPicker}
              disabled={isProcessing}
              className="py-2 px-3 rounded-full border border-[#013394] text-[#013394] hover:bg-[#EAF3FC] text-xs font-bold transition-colors"
            >
              {isProcessing ? "Memproses…" : "Ganti berkas"}
            </button>
            <button
              type="button"
              onClick={() => {
                setLocalError(null);
                onChange(null);
              }}
              className="py-2 px-3 rounded-full border border-rose-200 text-[#C5221F] hover:bg-rose-50 text-xs font-bold transition-colors"
            >
              Hapus
            </button>
          </div>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onClick={openGalleryPicker}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openGalleryPicker();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`cursor-pointer border-2 border-dashed rounded-[18px] p-4 text-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#013394] ${
            displayError
              ? "border-[#C5221F] bg-red-50/30"
              : isDragging
              ? "border-[#013394] bg-[#EAF3FC]"
              : "border-[#D5E3F5] bg-[#F7FAFE] hover:border-[#3DABFA]"
          }`}
        >
          <div className="w-10 h-10 rounded-full bg-[#EAF3FC] text-[#013394] flex items-center justify-center mx-auto mb-2">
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

          <p className="text-xs font-bold text-[#12233F]">
            {isProcessing
              ? "Memproses berkas…"
              : "Unggah foto dari HP atau komputer"}
          </p>
          <p className="text-[11px] text-[#3A4B66] mt-0.5 mb-3">{helperText}</p>

          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
            <button
              type="button"
              disabled={isProcessing}
              onClick={(e) => {
                e.stopPropagation();
                openGalleryPicker();
              }}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#013394] hover:bg-[#012773] text-white text-xs font-bold shadow-sm transition-colors active:scale-[0.99] disabled:opacity-60"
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
                  strokeWidth="2"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>{emptyCtaLabel}</span>
            </button>

            <button
              type="button"
              disabled={isProcessing}
              onClick={(e) => {
                e.stopPropagation();
                openCameraPicker();
              }}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full border border-[#013394] bg-white hover:bg-[#EAF3FC] text-[#013394] text-xs font-bold transition-colors active:scale-[0.99] disabled:opacity-60"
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
                  strokeWidth="2"
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>Ambil Foto</span>
            </button>
          </div>
        </div>
      )}

      {/* Hidden real file inputs */}
      <input
        ref={galleryRef}
        type="file"
        accept={acceptAttr}
        onChange={handleInputChange}
        className="sr-only"
      />
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture={captureMode}
        onChange={handleInputChange}
        className="sr-only"
      />

      {displayError && (
        <p className="text-xs text-[#C5221F] font-semibold flex items-center gap-1">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C5221F] shrink-0" />
          <span>{displayError}</span>
        </p>
      )}

      {/* Lightbox preview */}
      {showPreviewModal && value && !isPdf && (
        <div
          onClick={() => setShowPreviewModal(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex flex-col justify-between p-4"
        >
          <div className="flex items-center justify-between text-white">
            <span className="text-xs font-semibold truncate pr-4">
              {value.name}
            </span>
            <button
              type="button"
              onClick={() => setShowPreviewModal(false)}
              className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center text-white font-bold"
              aria-label="Tutup pratinjau"
            >
              ✕
            </button>
          </div>
          <div className="relative w-full max-w-md mx-auto h-[65vh] rounded-2xl overflow-hidden">
            <Image
              src={value.dataUrl}
              alt={value.name}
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
    </div>
  );
}
