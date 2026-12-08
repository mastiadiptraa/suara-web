"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useApp } from "@/context/AppContext";

export default function ImpactTrackerView({
  initialCampaignId,
}: {
  initialCampaignId?: string;
}) {
  const { campaigns, donations, recipientUpdates } = useApp();

  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(
    initialCampaignId || "bu-siti"
  );
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(
    null
  );
  const [activeTab, setActiveTab] = useState<
    "ringkasan" | "penyaluran" | "galeri" | "timeline"
  >("ringkasan");
  const [showNotaModal, setShowNotaModal] = useState<string | null>(null);

  const campaign =
    campaigns.find((c) => c.id === selectedCampaignId) || campaigns[0];

  const myContribution = donations
    .filter((d) => d.campaignId === campaign.id && d.status === "Berhasil")
    .reduce((acc, curr) => acc + curr.amount, 0);

  // Merge newly approved recipient updates for this campaign with baseline gallery items
  const approvedRecipientPhotos = useMemo(() => {
    return recipientUpdates
      .filter(
        (u) =>
          u.campaignId === campaign.id &&
          u.status === "Ditampilkan" &&
          u.id !== "upd-default-1"
      )
      .flatMap((u) =>
        u.photos.map((photo) => ({
          src: photo.dataUrl,
          tag: u.updateType,
          caption: `${u.caption} (${u.photoDate || u.createdAt})`,
        }))
      );
  }, [recipientUpdates, campaign.id]);

  const galleryPhotos = useMemo(
    () => [
      ...approvedRecipientPhotos,
      {
        src: "/images/bu-siti.jpg",
        tag: "Sebelum",
        caption:
          "Kondisi warung rusak parah setelah terendam banjir bandang (2 Nov 2026)",
      },
      {
        src: "/images/campaign-pak-Karto.jpg",
        tag: "Sesudah",
        caption:
          "Pemberian etalase baru dan penataan kembali stok sembako (12 Nov 2026)",
      },
      {
        src: "/images/hero-bu-siti.png",
        tag: "Kegiatan usaha",
        caption:
          "Bu Siti melayani pembeli pertama setelah warung dibuka kembali (20 Nov 2026)",
      },
    ],
    [approvedRecipientPhotos]
  );

  const timelineUpdates = useMemo(() => {
    const dynamicUpdates = recipientUpdates
      .filter(
        (u) =>
          u.campaignId === campaign.id &&
          u.status === "Ditampilkan" &&
          u.id !== "upd-default-1"
      )
      .map((u) => ({
        date: u.photoDate || u.createdAt,
        title: u.updateType,
        desc: u.caption,
      }));

    return [
      ...dynamicUpdates,
      {
        date: "20 Nov 2026",
        title: "Usaha buka kembali",
        desc: "Warung sudah menerima pelanggan dan kembali beroperasi normal.",
      },
      {
        date: "12 Nov 2026",
        title: "Dana disalurkan tahap 2",
        desc: "Pengadaan rak dan etalase baru selesai dipasang.",
      },
      {
        date: "2 Nov 2026",
        title: "Dana disalurkan tahap 1",
        desc: "Penyaluran bahan baku dan sembako darurat.",
      },
      {
        date: "1 Nov 2026",
        title: "Campaign terpenuhi",
        desc: "Target dana tercapai berkat dukungan para donatur.",
      },
    ];
  }, [recipientUpdates, campaign.id]);

  const activePhoto =
    selectedPhotoIndex !== null ? galleryPhotos[selectedPhotoIndex] : null;

  return (
    <div className="w-full max-w-md md:max-w-4xl mx-auto min-h-dvh bg-[#F7FAFE] pb-28 text-[#12233F]">
      {/* App Bar */}
      <div className="sticky top-0 md:static z-30 bg-[#F7FAFE]/95 backdrop-blur-md px-4 py-3 border-b border-[#D5E3F5]/60 flex items-center justify-between">
        <Link
          href="/profil"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#013394]"
        >
          <svg
            className="w-4 h-4"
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
          Kembali
        </Link>
        <h1 className="text-base font-bold text-[#12233F]">Impact Tracker</h1>
        <div className="w-12" />
      </div>

      <div className="p-4 space-y-4">
        {/* Top Summary Stats */}
        <div className="bg-white p-3.5 rounded-2xl border border-[#D5E3F5] grid grid-cols-2 gap-3 text-center shadow-sm">
          <div>
            <div className="text-xl font-black text-[#013394]">2</div>
            <div className="text-[11px] text-slate-500 font-medium">
              Usaha dibantu
            </div>
          </div>
          <div>
            <div className="text-xl font-black text-emerald-600">1</div>
            <div className="text-[11px] text-slate-500 font-medium">
              Usaha pulih
            </div>
          </div>
        </div>

        {/* Campaign Switcher Pills */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#3A4B66] block">
            Pilih Usaha yang Kamu Dukung:
          </label>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {campaigns.slice(0, 3).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setSelectedCampaignId(c.id);
                  setSelectedPhotoIndex(null);
                }}
                className={`py-2 px-3 rounded-xl border text-xs font-bold whitespace-nowrap transition-all shrink-0 ${
                  selectedCampaignId === c.id
                    ? "bg-[#013394] text-white border-[#013394] shadow-sm"
                    : "bg-white text-slate-700 border-[#D5E3F5] hover:border-[#013394]"
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>

        {/* Sub-navigation tabs (fits cleanly on 320px+ mobile) */}
        <div className="grid grid-cols-4 gap-1 bg-slate-200/60 p-1 rounded-xl text-[11px] sm:text-xs font-semibold">
          {(
            [
              { key: "ringkasan", label: "Ringkasan" },
              { key: "penyaluran", label: "Penyaluran" },
              { key: "galeri", label: "Galeri" },
              { key: "timeline", label: "Timeline" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`py-2 px-1 rounded-lg truncate transition-all ${
                activeTab === tab.key
                  ? "bg-white text-[#013394] shadow-sm font-bold"
                  : "text-slate-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 1. RINGKASAN DANA */}
        {activeTab === "ringkasan" && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-3 shadow-sm">
              <h2 className="text-sm font-bold text-[#12233F]">
                {campaign.title}
              </h2>

              <div className="space-y-1">
                <div className="flex justify-between gap-2 text-xs">
                  <span className="text-slate-500 font-medium">
                    Dana terkumpul
                  </span>
                  <span className="font-bold text-[#013394]">
                    Rp{campaign.collectedAmount.toLocaleString("id-ID")}
                  </span>
                </div>
                <div className="w-full bg-[#EAF3FC] h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-[#013394] h-full rounded-full"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.round(
                          (campaign.collectedAmount / campaign.targetAmount) *
                            100
                        )
                      )}%`,
                    }}
                  />
                </div>
                <div className="text-[11px] text-slate-400 text-right">
                  Target Rp{campaign.targetAmount.toLocaleString("id-ID")}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2 text-center text-xs">
                <div className="p-2.5 bg-[#F7FAFE] rounded-xl border border-[#D5E3F5]">
                  <div className="text-[10px] text-slate-400">
                    Sisa dana tersisa
                  </div>
                  <div className="text-sm font-black text-[#013394]">
                    Rp6.200.000
                  </div>
                </div>
                <div className="p-2.5 bg-[#F7FAFE] rounded-xl border border-[#D5E3F5]">
                  <div className="text-[10px] text-slate-400">Kontribusimu</div>
                  <div className="text-sm font-black text-emerald-600">
                    Rp{(myContribution || 50000).toLocaleString("id-ID")}
                  </div>
                </div>
              </div>

              <div className="p-2.5 bg-blue-50/60 rounded-xl text-[11px] text-slate-500 flex items-center gap-1.5">
                <span className="shrink-0">ⓘ</span>
                <span>
                  Kontribusimu hanya terlihat olehmu untuk menjaga kenyamanan.
                </span>
              </div>
            </div>

            <Link
              href={`/campaign/${campaign.id}`}
              className="block w-full py-3 border border-[#013394] text-[#013394] hover:bg-[#EAF3FC] font-bold rounded-full text-xs text-center transition-colors"
            >
              Lihat Campaign
            </Link>
          </div>
        )}

        {/* 2. PENYALURAN & PENGGUNAAN DANA */}
        {activeTab === "penyaluran" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-3 shadow-sm">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#3A4B66]">
                Riwayat penyaluran dana
              </h2>
              <div className="space-y-2 text-xs divide-y divide-slate-100">
                <div className="pt-2 flex justify-between items-center gap-3">
                  <div className="min-w-0">
                    <div className="font-bold text-[#12233F]">2 Nov 2026</div>
                    <div className="text-[11px] text-slate-400">
                      Tahap 1: pembelian bahan baku
                    </div>
                  </div>
                  <span className="font-bold text-[#013394] shrink-0">
                    Rp5.000.000
                  </span>
                </div>
                <div className="pt-2 flex justify-between items-center gap-3">
                  <div className="min-w-0">
                    <div className="font-bold text-[#12233F]">12 Nov 2026</div>
                    <div className="text-[11px] text-slate-400">
                      Tahap 2: perbaikan rak &amp; etalase
                    </div>
                  </div>
                  <span className="font-bold text-[#013394] shrink-0">
                    Rp2.250.000
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-3 shadow-sm">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#3A4B66]">
                Kategori Penggunaan Dana
              </h2>

              <div className="space-y-3 text-xs">
                <div className="space-y-1">
                  <div className="flex justify-between items-baseline gap-2 flex-wrap">
                    <span className="font-bold text-[#12233F]">
                      Bahan baku sembako
                    </span>
                    <span className="font-bold text-[#013394]">
                      Rp4.000.000 (55%)
                    </span>
                  </div>
                  <div className="w-full bg-[#EAF3FC] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#013394] h-full rounded-full w-[55%]" />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setShowNotaModal(
                        "Nota Pembelian Sembako (Toko Makmur Jaya)"
                      )
                    }
                    className="text-[11px] text-sky-600 hover:underline font-semibold"
                  >
                    Lihat nota 📄
                  </button>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-baseline gap-2 flex-wrap">
                    <span className="font-bold text-[#12233F]">
                      Peralatan &amp; Etalase
                    </span>
                    <span className="font-bold text-[#013394]">
                      Rp2.000.000 (28%)
                    </span>
                  </div>
                  <div className="w-full bg-[#EAF3FC] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#013394] h-full rounded-full w-[28%]" />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setShowNotaModal("Nota Pembelian Etalase Kaca Aluminium")
                    }
                    className="text-[11px] text-sky-600 hover:underline font-semibold"
                  >
                    Lihat nota 📄
                  </button>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-baseline gap-2 flex-wrap">
                    <span className="font-bold text-[#12233F]">
                      Sewa Tempat Darurat
                    </span>
                    <span className="font-bold text-[#013394]">
                      Rp1.250.000 (17%)
                    </span>
                  </div>
                  <div className="w-full bg-[#EAF3FC] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#013394] h-full rounded-full w-[17%]" />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setShowNotaModal("Kwitansi Sewa Kios Darurat")
                    }
                    className="text-[11px] text-sky-600 hover:underline font-semibold"
                  >
                    Lihat nota 📄
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. GALERI DAMPAK */}
        {activeTab === "galeri" && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-3 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#3A4B66]">
                  Galeri Dampak
                </h2>
                <span className="text-[11px] text-slate-400">
                  Ketuk foto untuk perbesar
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {galleryPhotos.map((p, idx) => (
                  <button
                    key={`${p.src}-${idx}`}
                    type="button"
                    onClick={() => setSelectedPhotoIndex(idx)}
                    className="group relative rounded-xl overflow-hidden border border-[#D5E3F5] bg-slate-100 cursor-pointer aspect-square text-left"
                  >
                    <Image
                      src={p.src}
                      alt={p.caption}
                      fill
                      unoptimized={p.src.startsWith("data:")}
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/65 text-white backdrop-blur-sm max-w-[85%] truncate">
                      {p.tag}
                    </div>
                  </button>
                ))}
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed pt-1">
                ⓘ Foto orang hanya tampil jika penerima manfaat sudah memberi
                persetujuan publikasi.
              </p>
            </div>
          </div>
        )}

        {/* 4. TIMELINE UPDATE USAHA */}
        {activeTab === "timeline" && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-4 shadow-sm">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#3A4B66]">
                Update Perkembangan Usaha
              </h2>

              <div className="relative pl-6 space-y-5 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-blue-100">
                {timelineUpdates.map((item, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-6 top-0.5 w-3 h-3 rounded-full bg-[#013394] ring-4 ring-blue-50" />
                    <div>
                      <span className="text-[10px] font-bold text-slate-400">
                        {item.date}
                      </span>
                      <h4 className="text-xs font-bold text-[#12233F]">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* PHOTO LIGHTBOX WITH PREV/NEXT */}
      {activePhoto && selectedPhotoIndex !== null && (
        <div
          onClick={() => setSelectedPhotoIndex(null)}
          className="fixed inset-0 z-50 bg-black/90 flex flex-col justify-between p-4 animate-in fade-in"
        >
          <div className="flex items-center justify-between pt-1 text-white">
            <span className="text-xs font-semibold">
              {selectedPhotoIndex + 1} dari {galleryPhotos.length} ·{" "}
              {activePhoto.tag}
            </span>
            <button
              type="button"
              onClick={() => setSelectedPhotoIndex(null)}
              className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center text-white font-bold"
              aria-label="Tutup foto"
            >
              ✕
            </button>
          </div>

          <div
            className="relative flex items-center justify-center w-full max-w-lg mx-auto my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {galleryPhotos.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setSelectedPhotoIndex(
                    (selectedPhotoIndex - 1 + galleryPhotos.length) %
                      galleryPhotos.length
                  )
                }
                className="absolute left-1 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center font-bold"
                aria-label="Foto sebelumnya"
              >
                ‹
              </button>
            )}

            <div className="relative w-full h-[55vh] rounded-2xl overflow-hidden">
              <Image
                src={activePhoto.src}
                alt={activePhoto.caption}
                fill
                unoptimized={activePhoto.src.startsWith("data:")}
                className="object-contain"
              />
            </div>

            {galleryPhotos.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setSelectedPhotoIndex(
                    (selectedPhotoIndex + 1) % galleryPhotos.length
                  )
                }
                className="absolute right-1 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center font-bold"
                aria-label="Foto berikutnya"
              >
                ›
              </button>
            )}
          </div>

          <div className="text-center text-white text-xs max-w-md mx-auto pb-6 px-4">
            {activePhoto.caption}
          </div>
        </div>
      )}

      {/* NOTA POPUP MODAL */}
      {showNotaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-xs bg-white rounded-3xl p-5 space-y-3 text-center shadow-xl max-h-[85dvh] overflow-y-auto">
            <h4 className="text-sm font-bold text-[#12233F]">
              {showNotaModal}
            </h4>
            <div className="w-full h-44 bg-slate-100 rounded-xl flex items-center justify-center border border-dashed border-slate-300 text-xs text-slate-400">
              Dokumen Bukti Nota Terverifikasi
            </div>
            <button
              type="button"
              onClick={() => setShowNotaModal(null)}
              className="w-full py-2.5 bg-[#013394] text-white font-bold rounded-full text-xs shadow-md"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
