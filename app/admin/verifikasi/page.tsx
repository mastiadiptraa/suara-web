"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";

interface KycWaitingItem {
  id: string;
  fullName: string;
  nik: string;
  ktpUrl: string | null;
  selfieUrl: string | null;
  disasterLetterUrl: string | null;
  businessName: string;
  businessType: string;
  businessAddress: string;
  businessCondition: string;
  businessPhotoUrl: string | null;
  nib: string | null;
  bank: string;
  accountNumber: string;
  accountHolder: string;
  submittedAt: string;
}

export default function AdminVerifikasiPage() {
  const [submissions, setSubmissions] = useState<KycWaitingItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const fetchSubmissions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/kyc/verify", { cache: "no-store" });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        submissions?: KycWaitingItem[];
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Gagal memuat data pengajuan KYC.");
      }
      setSubmissions(data.submissions ?? []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Terjadi kesalahan saat memuat data."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchSubmissions();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchSubmissions]);

  const handleAction = async (id: string, action: "approve" | "reject") => {
    setProcessingId(id);
    setFeedback(null);
    setError(null);
    try {
      const res = await fetch("/api/admin/kyc/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Gagal memproses verifikasi.");
      }
      setSubmissions((prev) => prev.filter((item) => item.id !== id));
      setFeedback(
        action === "approve"
          ? "Pengajuan berhasil di-ACC (approved) dan ditayangkan ke halaman Campaign."
          : "Pengajuan berhasil ditolak (rejected)."
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal memproses verifikasi."
      );
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7FAFE] text-[#12233F]">
      <header className="border-b border-[#D5E3F5] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#3DABFA] uppercase">
              Panel Verifikasi Tim SUARA
            </p>
            <h1 className="text-xl font-bold text-[#013394]">
              Verifikasi KYC Penerima Manfaat
            </h1>
          </div>
          <Link
            href="/campaign"
            className="rounded-full border border-[#D5E3F5] px-4 py-2 text-xs font-semibold text-[#013394] transition-colors hover:bg-[#EAF3FC]"
          >
            Lihat Campaign Publik
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-6 py-8">
        {feedback && (
          <div className="rounded-2xl border border-[#0C7A53]/30 bg-[#DDF5EA] px-5 py-3.5 text-sm font-semibold text-[#0C7A53]">
            {feedback}
          </div>
        )}

        {error && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C5221F]/30 bg-[#FEE2E2] px-5 py-3.5 text-sm text-[#C5221F]">
            <span>{error}</span>
            <button
              type="button"
              onClick={() => void fetchSubmissions()}
              className="rounded-full bg-[#C5221F] px-4 py-1.5 text-xs font-semibold text-white"
            >
              Coba lagi
            </button>
          </div>
        )}

        {loading ? (
          <div className="space-y-4">
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="h-56 animate-pulse rounded-[22px] border border-[#D5E3F5] bg-white p-6"
              />
            ))}
          </div>
        ) : submissions.length === 0 ? (
          <div className="rounded-[22px] border border-[#D5E3F5] bg-white p-10 text-center">
            <p className="text-base font-bold text-[#12233F]">
              Tidak ada pengajuan KYC yang menunggu verifikasi
            </p>
            <p className="mt-1 text-sm text-[#3A4B66]">
              Semua pengajuan dengan status{" "}
              <code className="rounded bg-[#EAF3FC] px-1.5 py-0.5 text-xs">
                status_waiting
              </code>{" "}
              akan tampil di halaman ini.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {submissions.map((item) => (
              <article
                key={item.id}
                className="rounded-[22px] border border-[#D5E3F5] bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EAF3FC] pb-4">
                  <div>
                    <span className="inline-block rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#92400E]">
                      Menunggu Verifikasi (status_waiting)
                    </span>
                    <h2 className="mt-2 text-lg font-bold text-[#013394]">
                      {item.fullName || "Tanpa Nama"} —{" "}
                      {item.businessName || "Usaha Mikro"}
                    </h2>
                    <p className="text-xs text-[#3A4B66]">
                      NIK: {item.nik || "-"} · Jenis: {item.businessType || "-"}{" "}
                      · Alamat: {item.businessAddress || "-"}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      disabled={processingId === item.id}
                      onClick={() => void handleAction(item.id, "reject")}
                      className="rounded-full border border-[#C5221F] px-5 py-2 text-xs font-bold text-[#C5221F] transition-colors hover:bg-[#FEE2E2] disabled:opacity-50"
                    >
                      Tolak (Reject)
                    </button>
                    <button
                      type="button"
                      disabled={processingId === item.id}
                      onClick={() => void handleAction(item.id, "approve")}
                      className="rounded-full bg-[#0C7A53] px-5 py-2 text-xs font-bold text-white transition-opacity hover:opacity-95 disabled:opacity-50"
                    >
                      {processingId === item.id
                        ? "Memproses..."
                        : "ACC (Approve) & Tayangkan"}
                    </button>
                  </div>
                </div>

                <div className="mt-5 grid gap-6 md:grid-cols-3">
                  <div className="space-y-2 text-sm text-[#3A4B66]">
                    <h3 className="font-bold text-[#12233F]">
                      Data Diri &amp; Rekening
                    </h3>
                    <p>
                      <strong>Kondisi Usaha:</strong>{" "}
                      {item.businessCondition || "-"}
                    </p>
                    <p>
                      <strong>Bank:</strong> {item.bank || "-"}
                    </p>
                    <p>
                      <strong>No. Rekening:</strong> {item.accountNumber || "-"}
                    </p>
                    <p>
                      <strong>Atas Nama:</strong> {item.accountHolder || "-"}
                    </p>
                  </div>

                  <div>
                    <h3 className="mb-2 text-sm font-bold text-[#12233F]">
                      Foto e-KTP
                    </h3>
                    {item.ktpUrl ? (
                      item.ktpUrl.startsWith("data:application/pdf") ||
                      item.ktpUrl.toLowerCase().endsWith(".pdf") ? (
                        <a
                          href={item.ktpUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center rounded-full bg-[#EAF3FC] px-4 py-2 text-xs font-semibold text-[#013394]"
                        >
                          Buka File KTP (PDF) ↗
                        </a>
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.ktpUrl}
                          alt={`Foto KTP ${item.fullName}`}
                          className="h-44 w-full rounded-xl border border-[#D5E3F5] object-cover"
                        />
                      )
                    ) : (
                      <p className="text-xs text-[#3A4B66]">
                        Foto KTP belum tersedia.
                      </p>
                    )}
                  </div>

                  <div>
                    <h3 className="mb-2 text-sm font-bold text-[#12233F]">
                      Surat Keterangan Bencana / Musibah
                    </h3>
                    {item.disasterLetterUrl ? (
                      <div className="space-y-2">
                        <a
                          href={item.disasterLetterUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#013394] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#01256E]"
                        >
                          Buka Surat Keterangan di Tab Baru ↗
                        </a>
                        {!item.disasterLetterUrl.startsWith(
                          "data:application/pdf"
                        ) &&
                          !item.disasterLetterUrl
                            .toLowerCase()
                            .endsWith(".pdf") && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={item.disasterLetterUrl}
                              alt={`Surat Keterangan Bencana ${item.fullName}`}
                              className="h-32 w-full rounded-xl border border-[#D5E3F5] object-cover"
                            />
                          )}
                      </div>
                    ) : (
                      <p className="text-xs text-[#C5221F]">
                        Surat keterangan bencana belum diunggah.
                      </p>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
