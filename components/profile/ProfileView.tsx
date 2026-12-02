"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp, DonationItem } from "@/context/AppContext";

export default function ProfileView() {
  const router = useRouter();
  const { user, donations, vouchers, getLevelInfo, logoutDonatur, loginDonatur } = useApp();

  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [logoutError] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState<DonationItem | null>(null);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const levelInfo = getLevelInfo(user.totalDonation);
  const isLegend = levelInfo.hasCrown;
  const availableVouchersCount = vouchers.filter(
    (v) => v.status === "Ditawarkan" || v.status === "Tersedia"
  ).length;

  const handleConfirmLogout = () => {
    logoutDonatur();
    setShowLogoutDialog(false);
    router.push("/");
  };

  // If user is not logged in: Access locked (Screen 4 in MO4)
  if (!user.isLoggedIn) {
    return (
      <div className="w-full max-w-md md:max-w-4xl mx-auto min-h-dvh bg-[#F7FAFE] pb-28 text-[#12233F]">
        <div className="sticky top-0 md:static z-30 bg-[#F7FAFE]/95 backdrop-blur-md px-4 py-3 border-b border-[#D5E3F5]/60 flex items-center justify-between">
          <Link href="/" className="text-xs font-semibold text-[#013394]">
            ← Beranda
          </Link>
          <h1 className="text-base font-bold text-[#12233F]">Profil</h1>
          <div className="w-8" />
        </div>

        <div className="p-6 py-16 md:py-24 max-w-md mx-auto flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#EAF3FC] text-[#013394] flex items-center justify-center shadow-sm">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-[#12233F]">Masuk untuk melanjutkan</h2>
            <p className="text-xs text-[#3A4B66] max-w-xs leading-relaxed">
              Profil, riwayat donasi, dan impact tracker hanya bisa dilihat setelah masuk.
            </p>
          </div>

          <div className="w-full space-y-2 pt-4">
            <button
              onClick={() => {
                loginDonatur();
              }}
              className="w-full py-3.5 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-sm shadow-md transition-all"
            >
              Masuk
            </button>
            <Link
              href="/daftar"
              className="block w-full py-3 border-2 border-[#013394] text-[#013394] font-bold rounded-full text-sm text-center"
            >
              Daftar
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md md:max-w-4xl mx-auto min-h-dvh bg-[#F7FAFE] pb-28 text-[#12233F]">
      {/* App Bar */}
      <div className="sticky top-0 md:static z-30 bg-[#F7FAFE]/95 backdrop-blur-md px-4 py-3 border-b border-[#D5E3F5]/60 flex items-center justify-between">
        <Link href="/" className="text-xs font-semibold text-[#013394]">
          ← Beranda
        </Link>
        <h1 className="text-base font-bold text-[#12233F]">Profil</h1>
        <div className="w-8" />
      </div>

      <div className="p-4 space-y-4 md:grid md:grid-cols-12 md:gap-5 md:space-y-0 items-start">
        <div className="md:col-span-5 space-y-4">
        {/* User Card with Crown (US-15) */}
        <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] flex items-center gap-3.5 shadow-sm relative overflow-hidden">
          {/* Crown on top of avatar for SUARA Legend */}
          <div className="relative">
            {isLegend && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 text-amber-500 animate-bounce">
                👑
              </div>
            )}
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg text-white shadow-sm ${
                isLegend
                  ? "bg-gradient-to-tr from-[#013394] via-blue-600 to-[#FEC028] ring-2 ring-[#FEC028]"
                  : "bg-[#013394]"
              }`}
            >
              {user.name.charAt(0)}
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <h2 className="text-base font-bold text-[#12233F] truncate">{user.name}</h2>
              {isLegend && (
                <span className="text-[10px] font-black bg-[#FEC028] text-[#12233F] px-1.5 py-0.5 rounded-full shrink-0">
                  LEGEND
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 truncate">{user.email}</p>
            <div className="text-[11px] font-semibold text-[#013394] capitalize mt-0.5">
              {user.role}
            </div>
          </div>
        </div>

        {/* Level Banner Card (US-11 & US-15) */}
        <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shadow-sm ${
                  isLegend ? "bg-[#FEC028] text-[#12233F]" : "bg-[#013394] text-white"
                }`}
              >
                ★
              </div>
              <div>
                <div className="text-[11px] text-slate-400 font-medium">Level SUARA</div>
                <div className="text-sm font-black text-[#12233F]">{levelInfo.levelName}</div>
              </div>
            </div>

            {isLegend ? (
              <button
                onClick={() => setShowCertificateModal(true)}
                className="px-2.5 py-1 bg-amber-50 border border-amber-300 text-amber-900 rounded-full text-xs font-bold hover:bg-amber-100 transition-colors"
              >
                Sertifikat 📜
              </button>
            ) : (
              <Link
                href="/donor-level"
                className="text-xs font-bold text-[#013394] hover:underline"
              >
                Lihat level →
              </Link>
            )}
          </div>

          {/* Progress bar */}
          {!isLegend ? (
            <div className="space-y-1">
              <div className="w-full bg-[#EAF3FC] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#013394] h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, Math.max(5, levelInfo.progressPercent))}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500">
                Rp{levelInfo.remainingToNext.toLocaleString("id-ID")} lagi menuju{" "}
                <span className="font-semibold text-[#013394]">{levelInfo.nextLevelName}</span>. Hanya kamu yang melihat angka ini.
              </p>
            </div>
          ) : (
            <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 leading-relaxed font-medium">
              Kamu sudah di level tertinggi. Terima kasih sudah menjadi suara bagi banyak usaha.
            </div>
          )}

          <div className="pt-1 flex gap-2">
            <Link
              href="/donor-level"
              className="flex-1 py-2 text-center text-xs font-bold text-[#013394] border border-[#D5E3F5] rounded-xl hover:bg-[#EAF3FC] transition-colors"
            >
              Lihat semua level
            </Link>
            {isLegend && (
              <button
                onClick={() => setShowShareModal(true)}
                className="flex-1 py-2 text-center text-xs font-bold bg-[#013394] text-white rounded-xl hover:bg-[#012773] transition-colors"
              >
                Bagikan level
              </button>
            )}
          </div>
        </div>

        {/* Dampak Donasimu Card (US-12) */}
        <div className="bg-white p-4 rounded-2xl border border-[#D5E3F5] space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#3A4B66]">
              Dampak donasimu
            </h3>
            <Link
              href="/impact-tracker"
              className="text-xs font-bold text-[#013394] hover:underline flex items-center gap-0.5"
            >
              Lihat Impact Tracker <span>›</span>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2.5 sm:p-3 bg-[#F7FAFE] rounded-xl border border-[#D5E3F5] flex flex-col justify-center">
              <div className="text-lg font-black text-[#013394]">3</div>
              <div className="text-[10px] text-slate-500 font-medium leading-tight">Usaha dibantu</div>
            </div>
            <div className="p-2.5 sm:p-3 bg-[#F7FAFE] rounded-xl border border-[#D5E3F5] flex flex-col justify-center">
              <div className="text-lg font-black text-emerald-600">1</div>
              <div className="text-[10px] text-slate-500 font-medium leading-tight">Usaha pulih</div>
            </div>
            <div className="p-2.5 sm:p-3 bg-[#F7FAFE] rounded-xl border border-[#D5E3F5] flex flex-col justify-center">
              <div className="text-lg font-black text-[#12233F]">{donations.length}</div>
              <div className="text-[10px] text-slate-500 font-medium leading-tight">Donasi</div>
            </div>
          </div>
        </div>
        </div>

        <div className="md:col-span-7 space-y-4">

        {/* Menu Navigation List */}
        <div className="bg-white rounded-2xl border border-[#D5E3F5] divide-y divide-slate-100 overflow-hidden shadow-sm text-xs font-semibold">
          <Link
            href="/impact-tracker"
            className="p-3.5 flex items-center justify-between hover:bg-[#F7FAFE] text-[#12233F]"
          >
            <span className="flex items-center gap-2.5">
              <span className="text-[#013394]">📊</span>
              Impact tracker
            </span>
            <span className="text-slate-400">›</span>
          </Link>

          <Link
            href="/voucher"
            className="p-3.5 flex items-center justify-between hover:bg-[#F7FAFE] text-[#12233F]"
          >
            <span className="flex items-center gap-2.5">
              <span className="text-[#013394]">🎟️</span>
              Voucher mitra
            </span>
            <span className="flex items-center gap-1.5 shrink-0">
              {availableVouchersCount > 0 && (
                <span className="text-[10px] bg-sky-100 text-[#013394] px-2 py-0.5 rounded-full font-bold">
                  {availableVouchersCount} tersedia
                </span>
              )}
              <span className="text-slate-400">›</span>
            </span>
          </Link>

          <Link
            href="/donor-level"
            className="p-3.5 flex items-center justify-between hover:bg-[#F7FAFE] text-[#12233F]"
          >
            <span className="flex items-center gap-2.5">
              <span className="text-[#013394]">⭐</span>
              Donor level & badge
            </span>
            <span className="text-slate-400">›</span>
          </Link>

          <a
            href="mailto:official.suara2026@gmail.com"
            className="p-3.5 flex items-center justify-between gap-2 hover:bg-[#F7FAFE] text-[#12233F]"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <span className="text-[#013394]">✉️</span>
              <span className="truncate">Kontak SUARA (official.suara2026@gmail.com)</span>
            </span>
            <span className="text-slate-400 shrink-0">›</span>
          </a>
        </div>

        {/* Riwayat Donasi Section */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#3A4B66]">
              Riwayat donasi
            </h3>
            <span className="text-xs text-slate-400">{donations.length} transaksi</span>
          </div>

          {donations.length === 0 ? (
            <div className="bg-white p-6 rounded-2xl border border-[#D5E3F5] text-center space-y-2">
              <p className="text-xs text-slate-500">Belum ada riwayat donasi.</p>
              <Link
                href="/campaign"
                className="inline-block py-2 px-4 bg-[#013394] text-white text-xs font-bold rounded-full"
              >
                Jelajahi campaign
              </Link>
            </div>
          ) : (
            <div className="space-y-2.5">
              {donations.map((d) => (
                <div
                  key={d.id}
                  onClick={() => setSelectedReceipt(d)}
                  className="bg-white p-3.5 rounded-2xl border border-[#D5E3F5] flex items-center justify-between gap-3 cursor-pointer hover:border-[#013394] transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                      <Image src={d.campaignImage} alt={d.campaignTitle} fill className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#12233F] truncate">
                        {d.campaignTitle}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">{d.date}</div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-xs font-black text-[#013394]">
                      Rp{d.amount.toLocaleString("id-ID")}
                    </div>
                    <span
                      className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full mt-0.5 ${
                        d.status === "Berhasil"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {d.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Error snackbar if logout failed */}
        {logoutError && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-600 font-medium">
            Belum bisa keluar. Periksa koneksi lalu coba lagi.
          </div>
        )}

        {/* Logout Button */}
        <div className="pt-2">
          <button
            onClick={() => setShowLogoutDialog(true)}
            className="w-full py-3 border-2 border-slate-300 text-slate-600 hover:border-rose-400 hover:text-rose-600 font-bold rounded-full text-xs transition-colors"
          >
            Logout
          </button>
        </div>
        </div>
      </div>

      {/* Logout Confirmation Dialog (Screen 2) */}
      {showLogoutDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-xs bg-white rounded-3xl p-6 space-y-4 text-center shadow-xl animate-in zoom-in-95">
            <h3 className="text-base font-bold text-[#12233F]">Keluar dari akun?</h3>
            <p className="text-xs text-[#3A4B66] leading-relaxed">
              Kamu perlu masuk lagi untuk melihat profil, riwayat, dan impact tracker.
            </p>
            <div className="space-y-2 pt-1">
              <button
                onClick={handleConfirmLogout}
                className="w-full py-2.5 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-xs shadow-md"
              >
                Ya, keluar
              </button>
              <button
                onClick={() => setShowLogoutDialog(false)}
                className="w-full py-2 border border-[#D5E3F5] text-slate-600 font-semibold rounded-full text-xs hover:bg-slate-50"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tanda Terima Modal Popup */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-sm bg-white rounded-3xl p-6 space-y-4 shadow-2xl max-h-[85dvh] overflow-y-auto animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h4 className="font-bold text-sm text-[#12233F]">Tanda Terima Donasi</h4>
                <p className="text-[10px] text-slate-400">{selectedReceipt.id}</p>
              </div>
              <button
                onClick={() => setSelectedReceipt(null)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between gap-3">
                <span className="text-slate-400 shrink-0">Campaign</span>
                <span className="font-bold text-[#12233F] text-right min-w-0 truncate">{selectedReceipt.campaignTitle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Nominal</span>
                <span className="font-black text-[#013394]">
                  Rp{selectedReceipt.amount.toLocaleString("id-ID")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Metode</span>
                <span className="font-medium text-[#12233F]">{selectedReceipt.method}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Waktu</span>
                <span className="font-medium text-[#12233F]">{selectedReceipt.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Status</span>
                <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {selectedReceipt.status}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setSelectedReceipt(null)}
                className="w-full py-2.5 bg-[#013394] text-white font-bold rounded-full text-xs"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Digital Certificate Modal (US-15) */}
      {showCertificateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-sm bg-white rounded-3xl p-6 space-y-4 shadow-2xl border border-amber-200 max-h-[85dvh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h4 className="font-black text-sm text-[#013394]">Sertifikat Digital SUARA</h4>
              <button onClick={() => setShowCertificateModal(false)}>✕</button>
            </div>

            <div className="p-6 bg-gradient-to-b from-amber-50/50 via-white to-amber-50/30 border-2 border-amber-300 rounded-2xl text-center space-y-3">
              <div className="text-3xl">👑</div>
              <div className="text-[11px] uppercase tracking-widest text-amber-700 font-bold">
                Sertifikat Apresiasi
              </div>
              <h3 className="text-lg font-black text-[#12233F]">{user.name}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dianugerahi gelar kehormatan <br />
                <span className="font-bold text-[#013394]">SUARA Legend</span> <br />
                atas kepedulian tulus membantu pemulihan usaha kecil terdampak bencana di Indonesia.
              </p>
              <div className="text-[10px] text-slate-400 pt-2 border-t border-amber-200">
                Terverifikasi secara digital oleh Yayasan SUARA
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <button
                onClick={() => alert("Sertifikat berhasil diunduh ke perangkat Anda.")}
                className="w-full py-2.5 bg-[#013394] text-white font-bold rounded-full text-xs shadow-md"
              >
                Unduh Sertifikat PDF
              </button>
              <button
                onClick={() => setShowCertificateModal(false)}
                className="w-full py-2 border border-slate-200 text-slate-600 font-semibold rounded-full text-xs"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Level Card Modal (US-15) */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-xs bg-white rounded-3xl p-6 space-y-4 shadow-2xl text-center max-h-[85dvh] overflow-y-auto">
            <h4 className="font-bold text-sm text-[#12233F]">Bagikan Pencapaian</h4>

            <div className="p-4 bg-[#013394] text-white rounded-2xl space-y-2">
              <div className="text-2xl">👑</div>
              <div className="font-bold text-sm">{user.name}</div>
              <div className="text-xs text-[#FEC028] font-bold">SUARA Legend</div>
              <p className="text-[11px] text-blue-100/90">
                Bersama SUARA, bantu usaha kecil bangkit dari bencana.
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={() => {
                  setCopiedShare(true);
                  setTimeout(() => setCopiedShare(false), 2000);
                }}
                className="w-full py-2.5 bg-[#013394] text-white font-bold rounded-full text-xs shadow-md"
              >
                {copiedShare ? "Tautan Tersalin! ✓" : "Salin Tautan Berbagi"}
              </button>
              <button
                onClick={() => setShowShareModal(false)}
                className="w-full py-2 border border-slate-200 text-slate-600 font-semibold rounded-full text-xs"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
