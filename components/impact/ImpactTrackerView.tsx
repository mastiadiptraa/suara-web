"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useApp } from "@/context/AppContext";

export default function ImpactTrackerView({ initialCampaignId }: { initialCampaignId?: string }) {
  const { campaigns, donations } = useApp();

  const [selectedCampaignId, setSelectedCampaignId] = useState<string>(
    initialCampaignId || "bu-siti"
  );
  const [selectedPhoto, setSelectedPhoto] = useState<{ src: string; caption: string } | null>(null);
  const [activeTab, setActiveTab] = useState<"ringkasan" | "penyaluran" | "galeri" | "timeline">("ringkasan");
  const [showNotaModal, setShowNotaModal] = useState<string | null>(null);

  const campaign =
    campaigns.find((c) => c.id === selectedCampaignId) || campaigns[0];

  const myContribution = donations
    .filter((d) => d.campaignId === campaign.id && d.status === "Berhasil")
    .reduce((acc, curr) => acc + curr.amount, 0);

  // Gallery demo items
  const galleryPhotos = [
    {
      src: "/images/bu-siti.jpg",
      tag: "Sebelum",
      caption: "Kondisi warung rusak parah setelah terendam banjir bandang (2 Nov 2026)",
    },
    {
      src: "/images/pak-joko.svg",
      tag: "Sesudah",
      caption: "Pemberian etalase baru dan penataan kembali stok sembako (12 Nov 2026)",
    },
    {
      src: "/images/pak-syamsul.svg",
      tag: "Kegiatan usaha",
      caption: "Bu Siti melayani pembeli pertama setelah warung dibuka kembali (20 Nov 2026)",
    },
  ];

  const timelineUpdates = [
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

  return (
    <div className="w-full max-w-md mx-auto min-h-screen bg-[#F7FAFE] pb-24 text-[#12233F]">
      {/* App Bar */}
      <div className="sticky top-0 z-30 bg-[#F7FAFE]/95 backdrop-blur-md px-4 py-3 border-b border-[#D5E3F5]/60 flex items-center justify-between">
        <Link
          href="/profil"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#013394]"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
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
            <div className="text-[11px] text-slate-500 font-medium">Usaha dibantu</div>
          </div>
          <div>
            <div className="text-xl font-black text-emerald-600">1</div>
            <div className="text-[11px] text-slate-500 font-medium">Usaha pulih</div>
          </div>
        </div>

        {/* Campaign Switcher Pills */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#3A4B66]">Pilih Usaha Yang Kamu Dukung:</label>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {campaigns.slice(0, 2).map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCampaignId(c.id)}
                className={`py-2 px-3 rounded-xl border text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCampaignId === c.id
                    ? "bg-[#013394] text-white border-[#013394] shadow-sm"
                    : "bg-white text-slate-700 border-[#D5E3F5]"
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>

        {/* Sub-navigation tabs */}
        <div className="flex bg-slate-200/60 p-1 rounded-xl text-xs font-semibold">
          {(["ringkasan", "penyaluran", "galeri", "timeline"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-1.5 rounded-lg capitalize transition-all ${
                activeTab === tab ? "bg-white text-[#013394] shadow-sm" : "text-slate-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 1. RINGKASAN DANA */}
        {activeTab === "ringkasan" && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-3 shadow-sm">
              <h2 className="text-sm font-bold text-[#12233F]">{campaign.title}</h2>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500 font-medium">Dana terkumpul</span>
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
                        Math.round((campaign.collectedAmount / campaign.targetAmount) * 100)
                      )}%`,
                    }}
                  />
                </div>
                <div className="text-[11px] text-slate-400 text-right">
                  Target Rp{campaign.targetAmount.toLocaleString("id-ID")}
                </div>
              </div>

              {/* Tahap Dana Breakdown */}
              <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2 text-center text-xs">
                <div className="p-2.5 bg-[#F7FAFE] rounded-xl border border-[#D5E3F5]">
                  <div className="text-[10px] text-slate-400">Sisa dana tersisa</div>
                  <div className="text-sm font-black text-[#013394]">Rp6.200.000</div>
                </div>
                <div className="p-2.5 bg-[#F7FAFE] rounded-xl border border-[#D5E3F5]">
                  <div className="text-[10px] text-slate-400">Kontribusimu</div>
                  <div className="text-sm font-black text-emerald-600">
                    Rp{(myContribution || 50000).toLocaleString("id-ID")}
                  </div>
                </div>
              </div>

              <div className="p-2.5 bg-blue-50/60 rounded-xl text-[11px] text-slate-500 flex items-center gap-1.5">
                <span>ⓘ</span>
                <span>Kontribusimu hanya terlihat olehmu untuk menjaga kenyamanan.</span>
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
          <div className="space-y-4">
            {/* Riwayat Penyaluran */}
            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-3 shadow-sm">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#3A4B66]">
                Riwayat penyaluran dana
              </h2>
              <div className="space-y-2 text-xs divide-y divide-slate-100">
                <div className="pt-2 flex justify-between items-center">
                  <div>
                    <div className="font-bold text-[#12233F]">2 Nov 2026</div>
                    <div className="text-[11px] text-slate-400">Tahap 1: pembelian bahan baku</div>
                  </div>
                  <span className="font-bold text-[#013394]">Rp5.000.000</span>
                </div>
                <div className="pt-2 flex justify-between items-center">
                  <div>
                    <div className="font-bold text-[#12233F]">12 Nov 2026</div>
                    <div className="text-[11px] text-slate-400">Tahap 2: perbaikan rak & etalase</div>
                  </div>
                  <span className="font-bold text-[#013394]">Rp2.250.000</span>
                </div>
              </div>
            </div>

            {/* Penggunaan Dana Categories */}
            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-3 shadow-sm">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#3A4B66]">
                Kategori Penggunaan Dana
              </h2>

              <div className="space-y-3 text-xs">
                {/* Item 1 */}
                <div className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-[#12233F]">Bahan baku sembako</span>
                    <span className="font-bold text-[#013394]">Rp4.000.000 (55%)</span>
                  </div>
                  <div className="w-full bg-[#EAF3FC] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#013394] h-full rounded-full w-[55%]" />
                  </div>
                  <button
                    onClick={() => setShowNotaModal("Nota Pembelian Sembako (Toko Makmur Jaya)")}
                    className="text-[11px] text-sky-600 hover:underline font-semibold"
                  >
                    Lihat nota 📄
                  </button>
                </div>

                {/* Item 2 */}
                <div className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-[#12233F]">Peralatan & Etalase</span>
                    <span className="font-bold text-[#013394]">Rp2.000.000 (28%)</span>
                  </div>
                  <div className="w-full bg-[#EAF3FC] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#013394] h-full rounded-full w-[28%]" />
                  </div>
                  <button
                    onClick={() => setShowNotaModal("Nota Pembelian Etalase Kaca Aluminium")}
                    className="text-[11px] text-sky-600 hover:underline font-semibold"
                  >
                    Lihat nota 📄
                  </button>
                </div>

                {/* Item 3 */}
                <div className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-[#12233F]">Sewa Tempat Darurat</span>
                    <span className="font-bold text-[#013394]">Rp1.250.000 (17%)</span>
                  </div>
                  <div className="w-full bg-[#EAF3FC] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#013394] h-full rounded-full w-[17%]" />
                  </div>
                  <button
                    onClick={() => setShowNotaModal("Kwitansi Sewa Kios Darurat")}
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
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#3A4B66]">
                  Galeri Dampak
                </h2>
                <span className="text-[11px] text-slate-400">Ketuk foto untuk perbesar</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {galleryPhotos.map((p, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedPhoto(p)}
                    className="group relative rounded-xl overflow-hidden border border-[#D5E3F5] bg-slate-100 cursor-pointer aspect-square"
                  >
                    <Image
                      src={p.src}
                      alt={p.caption}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/60 text-white backdrop-blur-sm">
                      {p.tag}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed pt-1">
                ⓘ Foto orang hanya tampil jika penerima manfaat sudah memberi persetujuan publikasi.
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
                      <span className="text-[10px] font-bold text-slate-400">{item.date}</span>
                      <h4 className="text-xs font-bold text-[#12233F]">{item.title}</h4>
                      <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* PHOTO LIGHTBOX (Screen 5) */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-black/90 flex flex-col justify-between p-4 animate-in fade-in"
        >
          <div className="flex justify-end pt-2">
            <button className="text-white text-xl p-2 font-bold">✕</button>
          </div>
          <div className="relative w-full max-w-sm mx-auto h-80 rounded-2xl overflow-hidden">
            <Image
              src={selectedPhoto.src}
              alt={selectedPhoto.caption}
              fill
              className="object-contain"
            />
          </div>
          <div className="text-center text-white text-xs max-w-sm mx-auto pb-8 px-4">
            {selectedPhoto.caption}
          </div>
        </div>
      )}

      {/* NOTA POPUP MODAL */}
      {showNotaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-xs bg-white rounded-3xl p-5 space-y-3 text-center shadow-xl">
            <h4 className="text-sm font-bold text-[#12233F]">{showNotaModal}</h4>
            <div className="w-full h-44 bg-slate-100 rounded-xl flex items-center justify-center border border-dashed border-slate-300 text-xs text-slate-400">
              Dokumen Bukti Nota Terverifikasi
            </div>
            <button
              onClick={() => setShowNotaModal(null)}
              className="w-full py-2 bg-[#013394] text-white font-bold rounded-full text-xs shadow-md"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
