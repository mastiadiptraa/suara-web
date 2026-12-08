"use client";

import React, { useCallback, useEffect, useState } from "react";
import MarkdownDocument from "@/shared/components/MarkdownDocument";

export type LegalDocType = "syarat-ketentuan" | "kebijakan-privasi";

interface LegalDocumentModalProps {
  docType: LegalDocType | null;
  onClose: () => void;
  onAgree: () => void;
}

/**
 * Modal reusable untuk membaca Syarat & Ketentuan atau Kebijakan Privasi
 * langsung di halaman yang sama, dilengkapi tombol "Saya Sudah Membaca & Menyetujui".
 */
export default function LegalDocumentModal({
  docType,
  onClose,
  onAgree,
}: LegalDocumentModalProps) {
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDocument = useCallback(async (type: LegalDocType) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/legal/${type}`);
      const data = (await res.json()) as {
        ok?: boolean;
        title?: string;
        content?: string;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.content) {
        throw new Error(data.error || "Gagal memuat dokumen.");
      }
      setTitle(
        data.title ||
          (type === "syarat-ketentuan"
            ? "Syarat & Ketentuan SUARA"
            : "Kebijakan Privasi SUARA")
      );
      setContent(data.content);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal memuat dokumen legal."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!docType) return;
    const timer = setTimeout(() => {
      void fetchDocument(docType);
    }, 0);
    return () => clearTimeout(timer);
  }, [docType, fetchDocument]);

  useEffect(() => {
    if (!docType) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;

  const fallbackTitle =
    docType === "syarat-ketentuan"
      ? "Syarat & Ketentuan SUARA"
      : "Kebijakan Privasi SUARA";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1730]/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="flex w-full max-w-2xl flex-col overflow-hidden rounded-[24px] border border-[#D5E3F5] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="flex items-center justify-between border-b border-[#D5E3F5] bg-[#F7FAFE] px-6 py-4">
          <h2
            id="legal-modal-title"
            className="text-base font-bold text-[#013394] md:text-lg"
          >
            {title || fallbackTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dokumen"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#3A4B66] transition-colors hover:bg-[#EAF3FC] hover:text-[#013394]"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Area Baca Scrollable */}
        <div className="max-h-[65vh] overflow-y-auto px-6 py-5">
          {loading ? (
            <div className="space-y-3 py-4">
              <div className="h-6 w-2/3 animate-pulse rounded bg-[#EAF3FC]" />
              <div className="h-4 w-full animate-pulse rounded bg-[#EAF3FC]" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-[#EAF3FC]" />
              <div className="h-4 w-4/5 animate-pulse rounded bg-[#EAF3FC]" />
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-[#C5221F]/25 bg-[#FEE2E2] p-5 text-center text-sm text-[#C5221F]">
              <p>{error}</p>
              <button
                type="button"
                onClick={() => void fetchDocument(docType)}
                className="mt-3 rounded-full bg-[#C5221F] px-4 py-1.5 text-xs font-semibold text-white"
              >
                Coba lagi
              </button>
            </div>
          ) : (
            <MarkdownDocument content={content} />
          )}
        </div>

        {/* Footer Modal */}
        <div className="flex items-center justify-end gap-3 border-t border-[#D5E3F5] bg-[#F7FAFE] px-6 py-4">
          <button
            type="button"
            onClick={() => {
              onAgree();
              onClose();
            }}
            className="w-full rounded-full bg-[#013394] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#01256E] sm:w-auto"
          >
            Saya Sudah Membaca &amp; Menyetujui
          </button>
        </div>
      </div>
    </div>
  );
}
