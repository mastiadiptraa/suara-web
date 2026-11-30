"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function PenerimaDashboard() {
  const router = useRouter();
  const {
    penerimaDraftsCount,
    setPenerimaDraftsCount,
    logoutPenerima,
  } = useApp();

  const [activeView, setActiveView] = useState<"dashboard" | "upload" | "akun">("dashboard");
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [caption, setCaption] = useState("");
  const [selectedStage, setSelectedStage] = useState("Tahap 2: Pengadaan etalase & stok");
  const [consentGranted, setConsentGranted] = useState(true);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      logoutPenerima();
      setIsLoggingOut(false);
      setShowLogoutConfirm(false);
      router.push("/");
    }, 1200);
  };

  const handleSaveUpload = (isDraft: boolean) => {
    if (isDraft) {
      setPenerimaDraftsCount(penerimaDraftsCount + 1);
      alert("Foto disimpan sebagai draf.");
      setActiveView("dashboard");
    } else {
      setUploadSuccess(true);
      setTimeout(() => {
        setUploadSuccess(false);
        setActiveView("dashboard");
      }, 1500);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto min-h-screen bg-[#F7FAFE] pb-24 text-[#12233F]">
      {/* App Bar */}
      <div className="sticky top-0 z-30 bg-[#F7FAFE]/95 backdrop-blur-md px-4 py-3 border-b border-[#D5E3F5]/60 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {activeView !== "dashboard" ? (
            <button
              onClick={() => setActiveView("dashboard")}
              className="p-1 -ml-1 text-[#013394] hover:bg-[#EAF3FC] rounded-full"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          ) : (
            <Link href="/" className="p-1 -ml-1 text-[#013394] hover:bg-[#EAF3FC] rounded-full">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
          )}
          <h1 className="text-base font-bold text-[#12233F]">
            {activeView === "dashboard"
              ? "Dashboard Penerima"
              : activeView === "upload"
              ? "Update Perkembangan Usaha"
              : "Akun Penerima"}
          </h1>
        </div>

        <button
          onClick={() => setActiveView(activeView === "akun" ? "dashboard" : "akun")}
          className="text-xs font-semibold text-[#013394]"
        >
          {activeView === "akun" ? "Tutup" : "Akun"}
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* 1. DASHBOARD VIEW */}
        {activeView === "dashboard" && (
          <div className="space-y-4">
            {/* Beneficiary Info Card */}
            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-2 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#013394] text-white flex items-center justify-center font-bold text-lg">
                  S
                </div>
                <div>
                  <h2 className="text-base font-black text-[#12233F]">Halo, Bu Siti</h2>
                  <p className="text-xs text-slate-500">
                    Pemilik usaha · penerima manfaat terverifikasi
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-600">Warung Sembako Bu Siti</span>
                <span className="text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full">
                  Dana tersalurkan
                </span>
              </div>
            </div>

            {/* Draft Notice if any (US-16 & US-17 AC-8) */}
            {penerimaDraftsCount > 0 && (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-2 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-amber-600">⚠️</span>
                    <span className="text-xs font-bold text-amber-900">Draf Update</span>
                  </div>
                  <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                    {penerimaDraftsCount} foto
                  </span>
                </div>
                <p className="text-xs text-amber-800/90 leading-relaxed">
                  Ada {penerimaDraftsCount} foto yang tersimpan sebagai draf dan menunggu dikirim ke
                  tinjauan donatur.
                </p>
                <button
                  onClick={() => {
                    alert(`${penerimaDraftsCount} foto draf berhasil dikirim untuk ditinjau.`);
                    setPenerimaDraftsCount(0);
                  }}
                  className="w-full py-2 bg-[#013394] text-white font-bold rounded-xl text-xs shadow-sm hover:bg-[#012773]"
                >
                  Kirim draf sekarang
                </button>
              </div>
            )}

            {/* Quick Action Button */}
            <button
              onClick={() => setActiveView("upload")}
              className="w-full py-3.5 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-sm shadow-md flex items-center justify-center gap-2 transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
              </svg>
              Tambah Update Perkembangan Usaha
            </button>

            {/* Riwayat Update Card */}
            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-3 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#3A4B66]">
                Update yang sudah dikirim
              </h3>

              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                  <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-slate-200">
                    <Image src="/images/bu-siti.jpg" alt="Foto usaha" fill className="object-cover" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400">12 Nov 2026</span>
                    <h4 className="text-xs font-bold text-[#12233F]">
                      Etalase baru telah terpasang
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">
                      Rak kaca aluminium sudah tiba dan stok awal sembako mulai ditata rapi.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. UPLOAD FOTO UPDATE VIEW (US-16) */}
        {activeView === "upload" && (
          <div className="space-y-4">
            {uploadSuccess ? (
              <div className="py-12 bg-white rounded-2xl border border-[#D5E3F5] text-center p-6 space-y-3 shadow-sm">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center text-2xl font-bold">
                  ✓
                </div>
                <h3 className="text-base font-bold text-[#12233F]">Update Berhasil Dikirim!</h3>
                <p className="text-xs text-slate-500">
                  Foto dan deskripsi perkembangan usaha Anda akan tampil di Impact Tracker donatur.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Stage Select */}
                <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-2">
                  <label className="text-xs font-bold text-[#12233F]">Tahap Penyaluran / Update</label>
                  <select
                    value={selectedStage}
                    onChange={(e) => setSelectedStage(e.target.value)}
                    className="w-full p-2.5 text-xs border border-[#D5E3F5] rounded-xl focus:border-[#013394] focus:outline-none bg-white font-medium"
                  >
                    <option>Tahap 1: Pembelian bahan sembako darurat</option>
                    <option>Tahap 2: Pengadaan etalase & stok</option>
                    <option>Tahap 3: Usaha siap buka kembali</option>
                  </select>
                </div>

                {/* Photo Upload Area */}
                <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-3">
                  <label className="text-xs font-bold text-[#12233F]">Foto Kegiatan Usaha</label>
                  <div className="border-2 border-dashed border-[#3DABFA] bg-[#EAF3FC]/50 rounded-2xl p-6 text-center space-y-2 cursor-pointer hover:bg-[#EAF3FC] transition-colors">
                    <div className="w-12 h-12 rounded-full bg-[#013394] text-white flex items-center justify-center mx-auto text-xl">
                      📷
                    </div>
                    <div className="text-xs font-bold text-[#013394]">
                      Ketuk untuk pilih atau ambil foto
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Format JPG atau PNG (Maks 5 MB)
                    </div>
                  </div>

                  {/* Thumbnail Preview */}
                  <div className="flex gap-2">
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-[#D5E3F5]">
                      <Image src="/images/bu-siti.jpg" alt="Preview" fill className="object-cover" />
                      <div className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-0.5 text-[9px]">
                        ✕
                      </div>
                    </div>
                  </div>
                </div>

                {/* Caption Input */}
                <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-2">
                  <label className="text-xs font-bold text-[#12233F]">
                    Ceritakan Perkembangan Usaha
                  </label>
                  <textarea
                    rows={4}
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Contoh: Hari ini timbangan baru dan beras 10 karung sudah datang. Warung mulai dibersihkan untuk siap buka minggu depan..."
                    className="w-full p-3 text-xs border border-[#D5E3F5] rounded-xl focus:border-[#013394] focus:outline-none"
                  />
                </div>

                {/* Consent Checkbox */}
                <div className="bg-white p-3.5 rounded-2xl border border-[#D5E3F5]">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentGranted}
                      onChange={(e) => setConsentGranted(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded text-[#013394]"
                    />
                    <span className="text-xs text-slate-600 leading-relaxed">
                      Saya mengizinkan foto dan teks ini ditampilkan pada halaman Impact Tracker bagi
                      donatur.
                    </span>
                  </label>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2 pt-2">
                  <button
                    onClick={() => handleSaveUpload(false)}
                    className="w-full py-3.5 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-sm shadow-md"
                  >
                    Kirim Update Perkembangan
                  </button>
                  <button
                    onClick={() => handleSaveUpload(true)}
                    className="w-full py-2.5 border border-slate-300 text-slate-600 font-semibold rounded-full text-xs hover:bg-slate-50"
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
          <div className="space-y-4">
            {/* Account Card */}
            <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] flex items-center gap-3.5 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-[#013394] text-white flex items-center justify-center font-bold text-lg">
                S
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#12233F]">Siti Rahayu</h3>
                <p className="text-xs text-slate-500">Warung Sembako Bu Siti</p>
                <span className="inline-block mt-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  KYC terverifikasi
                </span>
              </div>
            </div>

            {/* Menu List */}
            <div className="bg-white rounded-2xl border border-[#D5E3F5] divide-y divide-slate-100 overflow-hidden shadow-sm text-xs font-semibold">
              <div className="p-3.5 flex items-center justify-between text-[#12233F]">
                <span>Ubah profil usaha</span>
                <span className="text-slate-400">›</span>
              </div>
              <Link href="/kyc" className="p-3.5 flex items-center justify-between text-[#12233F]">
                <span>Data KYC Usaha</span>
                <span className="text-slate-400">›</span>
              </Link>
              <div className="p-3.5 flex items-center justify-between text-[#12233F]">
                <span>Bantuan & Panduan</span>
                <span className="text-slate-400">›</span>
              </div>
            </div>

            {/* Logout Button */}
            <div className="pt-2">
              <button
                onClick={() => setShowLogoutConfirm(true)}
                className="w-full py-3 border-2 border-rose-300 text-rose-600 hover:bg-rose-50 font-bold rounded-full text-xs transition-colors"
              >
                Keluar dari akun
              </button>
            </div>
          </div>
        )}
      </div>

      {/* LOGOUT CONFIRMATION SHEET (Screen 2 & 3 in WF17) */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-white rounded-t-3xl p-6 space-y-4 shadow-2xl animate-in slide-in-from-bottom">
            <h3 className="text-base font-bold text-[#12233F]">Keluar dari akun?</h3>
            <p className="text-xs text-[#3A4B66] leading-relaxed">
              Data usaha dan KYC Anda tetap aman. Anda perlu masuk lagi untuk membukanya.
            </p>

            {/* Draft Warning if unsent photos exist */}
            {penerimaDraftsCount > 0 && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 space-y-0.5">
                <div className="font-bold">{penerimaDraftsCount} foto belum terkirim</div>
                <div className="text-[11px] text-amber-800">
                  Foto disimpan sebagai draf dan bisa dikirim setelah Anda masuk lagi.
                </div>
              </div>
            )}

            <div className="space-y-2 pt-2">
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="w-full py-3 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-sm shadow-md flex items-center justify-center gap-2"
              >
                {isLoggingOut ? "Sedang keluar…" : "Ya, keluar"}
              </button>
              <button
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
