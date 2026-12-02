"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useApp, Campaign } from "@/context/AppContext";

export default function CampaignList() {
  const { campaigns } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedRegion, setSelectedRegion] = useState("Semua");
  const [selectedBusinessType, setSelectedBusinessType] = useState("Semua");
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Temporary filter states in sheet
  const [tempCategory, setTempCategory] = useState("Semua");
  const [tempRegion, setTempRegion] = useState("Semua");
  const [tempBusinessType, setTempBusinessType] = useState("Semua");

  const openFilter = () => {
    setTempCategory(selectedCategory);
    setTempRegion(selectedRegion);
    setTempBusinessType(selectedBusinessType);
    setIsFilterSheetOpen(true);
  };

  const applyFilter = () => {
    setSelectedCategory(tempCategory);
    setSelectedRegion(tempRegion);
    setSelectedBusinessType(tempBusinessType);
    setIsFilterSheetOpen(false);
  };

  const resetFilter = () => {
    setSelectedCategory("Semua");
    setSelectedRegion("Semua");
    setSelectedBusinessType("Semua");
    setSearchQuery("");
    setTempCategory("Semua");
    setTempRegion("Semua");
    setTempBusinessType("Semua");
    setIsFilterSheetOpen(false);
  };

  const filteredCampaigns = useMemo(() => {
    return campaigns.filter((c: Campaign) => {
      const matchQuery =
        searchQuery.trim() === "" ||
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.businessCondition.toLowerCase().includes(searchQuery.toLowerCase());

      const matchCategory =
        selectedCategory === "Semua" || c.category === selectedCategory;

      const matchRegion =
        selectedRegion === "Semua" || c.region === selectedRegion;

      const matchBusinessType =
        selectedBusinessType === "Semua" || c.category === selectedBusinessType;

      return matchQuery && matchCategory && matchRegion && matchBusinessType;
    });
  }, [campaigns, searchQuery, selectedCategory, selectedRegion, selectedBusinessType]);

  const activeFilterCount =
    (selectedCategory !== "Semua" ? 1 : 0) +
    (selectedRegion !== "Semua" ? 1 : 0) +
    (selectedBusinessType !== "Semua" ? 1 : 0);

  return (
    <div className="w-full max-w-md md:max-w-5xl mx-auto min-h-dvh bg-[#F7FAFE] pb-28 text-[#12233F]">
      {/* App Bar */}
      <div className="sticky top-0 md:static z-30 bg-[#F7FAFE]/95 backdrop-blur-md px-4 py-3 border-b border-[#D5E3F5]/60 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Link href="/" className="p-1 -ml-1 text-[#013394] hover:bg-[#EAF3FC] rounded-full shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <h1 className="text-lg font-bold text-[#12233F] truncate">Jelajahi Campaign</h1>
        </div>
        <button
          onClick={() => {
            setIsLoading(true);
            setTimeout(() => setIsLoading(false), 500);
          }}
          className="text-xs text-[#013394] font-medium hover:underline shrink-0"
        >
          Muat Ulang
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* Search Input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama usaha atau kata kunci"
            className="w-full pl-10 pr-10 py-2.5 text-base sm:text-sm bg-white border border-[#D5E3F5] rounded-full focus:outline-none focus:border-[#013394] focus:ring-1 focus:ring-[#013394] transition-all shadow-sm"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-3.5 flex items-center text-slate-400 hover:text-slate-600"
              aria-label="Hapus pencarian"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            onClick={openFilter}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-all shrink-0 ${
              activeFilterCount > 0
                ? "bg-[#013394] text-white border-[#013394]"
                : "bg-white text-[#3A4B66] border-[#D5E3F5] hover:border-[#013394]"
            }`}
          >
            <span>Filter</span>
            {activeFilterCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-white text-[#013394] text-[10px] flex items-center justify-center font-bold">
                {activeFilterCount}
              </span>
            )}
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <button
            onClick={openFilter}
            className={`px-3 py-1.5 text-xs font-medium rounded-full border shrink-0 transition-colors ${
              selectedCategory !== "Semua"
                ? "bg-[#EAF3FC] text-[#013394] border-[#3DABFA]"
                : "bg-white text-[#3A4B66] border-[#D5E3F5]"
            }`}
          >
            {selectedCategory === "Semua" ? "Kategori" : selectedCategory}
          </button>

          <button
            onClick={openFilter}
            className={`px-3 py-1.5 text-xs font-medium rounded-full border shrink-0 transition-colors ${
              selectedRegion !== "Semua"
                ? "bg-[#EAF3FC] text-[#013394] border-[#3DABFA]"
                : "bg-white text-[#3A4B66] border-[#D5E3F5]"
            }`}
          >
            {selectedRegion === "Semua" ? "Wilayah" : selectedRegion}
          </button>

          <button
            onClick={openFilter}
            className={`px-3 py-1.5 text-xs font-medium rounded-full border shrink-0 transition-colors ${
              selectedBusinessType !== "Semua"
                ? "bg-[#EAF3FC] text-[#013394] border-[#3DABFA]"
                : "bg-white text-[#3A4B66] border-[#D5E3F5]"
            }`}
          >
            {selectedBusinessType === "Semua" ? "Jenis usaha" : selectedBusinessType}
          </button>
        </div>

        {/* Results Counter / Active Badges */}
        {!isLoading && !hasError && (
          <div className="flex items-center justify-between text-xs text-[#3A4B66] px-1">
            <span>
              {filteredCampaigns.length} campaign ditemukan
            </span>
            {(activeFilterCount > 0 || searchQuery) && (
              <button
                onClick={resetFilter}
                className="text-[#013394] font-semibold hover:underline"
              >
                Reset filter
              </button>
            )}
          </div>
        )}

        {/* Skeleton Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-2xl p-4 border border-[#D5E3F5] animate-pulse space-y-3">
                <div className="w-full h-40 bg-slate-200 rounded-xl" />
                <div className="h-4 bg-slate-200 rounded w-1/3" />
                <div className="h-5 bg-slate-200 rounded w-3/4" />
                <div className="h-2 bg-slate-200 rounded w-full" />
                <div className="flex justify-between h-4 bg-slate-100 rounded" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {hasError && (
          <div className="py-12 flex flex-col items-center justify-center text-center px-4 space-y-3">
            <div className="w-14 h-14 rounded-full bg-red-50 text-red-500 flex items-center justify-center">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 className="text-base font-bold text-[#12233F]">Belum bisa memuat campaign</h2>
            <p className="text-xs text-[#3A4B66] max-w-xs">
              Periksa koneksi internet lalu coba lagi.
            </p>
            <button
              onClick={() => setHasError(false)}
              className="mt-2 w-full py-2.5 bg-[#013394] text-white font-semibold rounded-full text-sm shadow-md"
            >
              Coba lagi
            </button>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !hasError && filteredCampaigns.length === 0 && (
          <div className="py-14 flex flex-col items-center justify-center text-center px-4 space-y-3">
            <div className="w-16 h-16 rounded-full bg-[#EAF3FC] text-[#013394] flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h2 className="text-base font-bold text-[#12233F]">Campaign tidak ditemukan</h2>
            <p className="text-xs text-[#3A4B66] max-w-xs">
              Coba kata kunci lain atau hapus beberapa filter.
            </p>
            <button
              onClick={resetFilter}
              className="mt-3 w-full py-2.5 bg-[#013394] text-white font-semibold rounded-full text-sm shadow-md"
            >
              Reset filter
            </button>
          </div>
        )}

        {/* Campaign List */}
        {!isLoading && !hasError && filteredCampaigns.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCampaigns.map((c) => {
              const progress = Math.min(100, Math.round((c.collectedAmount / c.targetAmount) * 100));
              return (
                <Link
                  key={c.id}
                  href={`/campaign/${c.id}`}
                  className="flex flex-col bg-white rounded-2xl border border-[#D5E3F5] overflow-hidden hover:shadow-md transition-all group"
                >
                  <div className="relative w-full h-44 bg-slate-100">
                    <Image
                      src={c.image}
                      alt={c.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3 bg-[#013394]/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
                      {c.category}
                    </div>
                    <div className="absolute top-3 right-3 bg-white/90 text-[#12233F] text-[11px] font-semibold px-2 py-0.5 rounded-full shadow-sm">
                      {c.daysLeft} hari lagi
                    </div>
                  </div>

                  <div className="p-4 space-y-3">
                    <div>
                      <h2 className="font-bold text-base text-[#12233F] group-hover:text-[#013394] transition-colors leading-tight">
                        {c.title}
                      </h2>
                      <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 shrink-0 text-[#013394]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {c.location}
                      </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1">
                      <div className="w-full bg-[#EAF3FC] h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-[#013394] h-full rounded-full transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-[#013394]">
                          Rp{c.collectedAmount.toLocaleString("id-ID")}
                        </span>
                        <span className="text-slate-500 font-medium">{progress}%</span>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Target Rp{c.targetAmount.toLocaleString("id-ID")}
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Filter Bottom Sheet Modal */}
      {isFilterSheetOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-5 max-h-[85dvh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-[#12233F]">Filter Campaign</h2>
              <button
                onClick={() => setIsFilterSheetOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-full"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Category Select */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#12233F]">Kategori</label>
              <select
                value={tempCategory}
                onChange={(e) => setTempCategory(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#D5E3F5] rounded-xl bg-white focus:outline-none focus:border-[#013394]"
              >
                <option value="Semua">Semua Kategori</option>
                <option value="Warung">Warung</option>
                <option value="Pertanian">Pertanian</option>
                <option value="Perikanan">Perikanan</option>
                <option value="Jasa">Jasa</option>
                <option value="Kerajinan">Kerajinan</option>
              </select>
            </div>

            {/* Region Select */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#12233F]">Wilayah</label>
              <select
                value={tempRegion}
                onChange={(e) => setTempRegion(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#D5E3F5] rounded-xl bg-white focus:outline-none focus:border-[#013394]"
              >
                <option value="Semua">Semua Wilayah</option>
                <option value="Aceh">Aceh</option>
                <option value="Sumatera Barat">Sumatera Barat</option>
                <option value="Sulawesi Tengah">Sulawesi Tengah</option>
              </select>
            </div>

            {/* Business Type Select */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#12233F]">Jenis usaha</label>
              <select
                value={tempBusinessType}
                onChange={(e) => setTempBusinessType(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#D5E3F5] rounded-xl bg-white focus:outline-none focus:border-[#013394]"
              >
                <option value="Semua">Semua jenis usaha</option>
                <option value="Warung">Warung Sembako / Kelontong</option>
                <option value="Pertanian">Pertanian Padi & Sayur</option>
                <option value="Perikanan">Nelayan Tangkap & Budidaya</option>
              </select>
            </div>

            {/* Sheet Actions */}
            <div className="pt-2 space-y-2">
              <button
                onClick={applyFilter}
                className="w-full py-3 bg-[#013394] hover:bg-[#012773] text-white font-bold rounded-full text-sm shadow-md transition-colors"
              >
                Terapkan
              </button>
              <button
                onClick={resetFilter}
                className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
