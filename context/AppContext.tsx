"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface Campaign {
  id: string;
  title: string;
  category: "Warung" | "Pertanian" | "Perikanan" | "Jasa" | "Kerajinan";
  region: string;
  location: string;
  collectedAmount: number;
  targetAmount: number;
  daysLeft: number;
  image: string;
  ownerName: string;
  ownerRole: string;
  businessCondition: string;
  fundNeeds: string;
  isCompleted?: boolean;
  isEnded?: boolean;
}

export interface DonationItem {
  id: string;
  campaignId: string;
  campaignTitle: string;
  campaignImage: string;
  amount: number;
  method: "QRIS" | "E-wallet" | "Virtual account";
  date: string;
  status: "Berhasil" | "Direfund";
}

export interface Voucher {
  id: string;
  title: string;
  partnerName: string;
  validUntil: string;
  status: "Tersedia" | "Dipakai" | "Kedaluwarsa" | "Ditawarkan";
  code: string;
  terms: string;
}

export interface ImpactUpdate {
  date: string;
  title: string;
  description: string;
}

export interface UserProfile {
  name: string;
  email: string;
  role: "donatur" | "penerima";
  totalDonation: number;
  isLoggedIn: boolean;
}

interface AppContextType {
  user: UserProfile;
  campaigns: Campaign[];
  donations: DonationItem[];
  vouchers: Voucher[];
  logoutDonatur: () => void;
  loginDonatur: (profile?: { name?: string; email?: string }) => void;
  logoutPenerima: () => void;
  loginPenerima: () => void;
  addDonation: (campaignId: string, amount: number, method: "QRIS" | "E-wallet" | "Virtual account") => DonationItem;
  acceptVoucher: (id: string) => void;
  rejectVoucher: (id: string) => void;
  getLevelInfo: (totalDonation: number) => {
    levelName: string;
    nextLevelName: string;
    remainingToNext: number;
    progressPercent: number;
    hasCrown: boolean;
    badgeColor: string;
  };
  penerimaDraftsCount: number;
  setPenerimaDraftsCount: (n: number) => void;
  loggedOutNotice: string | null;
  clearLoggedOutNotice: () => void;
}

const defaultCampaigns: Campaign[] = [
  {
    id: "bu-siti",
    title: "Warung Sembako Bu Siti",
    category: "Warung",
    region: "Aceh",
    location: "Aceh Tamiang, Aceh",
    collectedAmount: 13450000,
    targetAmount: 21100000,
    daysLeft: 18,
    image: "/images/campaign-bu-siti.png",
    ownerName: "Bu Siti",
    ownerRole: "Pemilik warung · penerima manfaat terverifikasi",
    businessCondition:
      "Warung rusak diterjang banjir bandang. Rak, stok, dan peralatan hilang sehingga usaha berhenti beroperasi.",
    fundNeeds: "Stok sembako awal, rak baru, dan timbangan untuk membuka kembali warung.",
  },
  {
    id: "pak-karto",
    title: "Sawah Padi Pak Karto",
    category: "Pertanian",
    region: "Sumatera Barat",
    location: "Agam, Sumatera Barat",
    collectedAmount: 4900000,
    targetAmount: 15800000,
    daysLeft: 25,
    image: "/images/pak-joko.svg",
    ownerName: "Pak Karto",
    ownerRole: "Petani padi · penerima manfaat terverifikasi",
    businessCondition:
      "Lahan sawah terendam lahar dingin dan saluran irigasi rusak total sehingga gagal panen.",
    fundNeeds: "Perbaikan saluran irigasi pipa paralon, bibit padi unggul, dan pupuk organik darurat.",
  },
  {
    id: "perahu-darma",
    title: "Perahu Jaring Nelayan Darma",
    category: "Perikanan",
    region: "Sulawesi Tengah",
    location: "Donggala, Sulawesi Tengah",
    collectedAmount: 8750000,
    targetAmount: 18000000,
    daysLeft: 12,
    image: "/images/campaign-pak-darma.png",
    ownerName: "Pak Darma",
    ownerRole: "Nelayan tangkap · penerima manfaat terverifikasi",
    businessCondition:
      "Perahu kayu hancur diterjang ombak pasang badai tropis, jaring ikan hanyut terbawa arus.",
    fundNeeds: "Perbaikan lambung perahu dan pengadaan jaring tangkap baru untuk melaut kembali.",
  },
];

const defaultDonations: DonationItem[] = [
  {
    id: "SUARA-20261105-0048",
    campaignId: "bu-siti",
    campaignTitle: "Warung Sembako Bu Siti",
    campaignImage: "/images/campaign-bu-siti.png",
    amount: 50000,
    method: "QRIS",
    date: "5 Nov 2026, 19.42 WIB",
    status: "Berhasil",
  },
  {
    id: "SUARA-20261028-0021",
    campaignId: "pak-karto",
    campaignTitle: "Sawah Padi Pak Karto",
    campaignImage: "/images/pak-joko.svg",
    amount: 100000,
    method: "QRIS",
    date: "28 Okt 2026, 14.10 WIB",
    status: "Berhasil",
  },
  {
    id: "SUARA-20261020-0092",
    campaignId: "perahu-darma",
    campaignTitle: "Perahu Jaring Pak Darma",
    campaignImage: "/images/campaign-pak-darma.png",
    amount: 75000,
    method: "Virtual account",
    date: "20 Okt 2026, 09.15 WIB",
    status: "Direfund",
  },
];

const defaultVouchers: Voucher[] = [
  {
    id: "v-1",
    title: "Voucher potongan makan dan minum",
    partnerName: "Nama Mitra A",
    validUntil: "31 Des 2026",
    status: "Ditawarkan",
    code: "CM-48201",
    terms:
      "Tunjukkan kode ini kepada kasir mitra. Satu kode untuk satu kali pakai. Tidak dapat diuangkan. Syarat lengkap mengikuti ketentuan mitra.",
  },
  {
    id: "v-2",
    title: "Voucher makan siang",
    partnerName: "Nama Mitra B",
    validUntil: "2 Nov 2026",
    status: "Dipakai",
    code: "MB-99302",
    terms: "Berlaku untuk paket menu hemat di semua cabang mitra B.",
  },
  {
    id: "v-3",
    title: "Voucher tiket kereta api",
    partnerName: "Nama Mitra C",
    validUntil: "30 Sep 2026",
    status: "Kedaluwarsa",
    code: "KA-10023",
    terms: "Potongan harga tiket keberangkatan kelas bisnis dan eksekutif.",
  },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile>({
    name: "Sari Wulandari",
    email: "sari.wulandari@email.com",
    role: "donatur",
    totalDonation: 218000, // Kind Voice (Rp100.001 - Rp350.000)
    isLoggedIn: false,
  });

  const [campaigns, setCampaigns] = useState<Campaign[]>(defaultCampaigns);
  const [donations, setDonations] = useState<DonationItem[]>(defaultDonations);
  const [vouchers, setVouchers] = useState<Voucher[]>(defaultVouchers);
  const [penerimaDraftsCount, setPenerimaDraftsCount] = useState<number>(2);
  const [loggedOutNotice, setLoggedOutNotice] = useState<string | null>(null);

  // Safely hydrate from localStorage on the client after mount without blocking SSR prerendering
  useEffect(() => {
    const syncFromStorage = () => {
      try {
        const savedUser = localStorage.getItem("suara_user");
        if (savedUser) setUser(JSON.parse(savedUser));
        const savedCampaigns = localStorage.getItem("suara_campaigns");
        if (savedCampaigns) {
          const parsedCampaigns: Campaign[] = JSON.parse(savedCampaigns);
          const syncedCampaigns = parsedCampaigns.map((item) => {
            const matchedDefault = defaultCampaigns.find((def) => def.id === item.id);
            return matchedDefault ? { ...item, image: matchedDefault.image } : item;
          });
          setCampaigns(syncedCampaigns);
          localStorage.setItem("suara_campaigns", JSON.stringify(syncedCampaigns));
        }
        const savedDonations = localStorage.getItem("suara_donations");
        if (savedDonations) setDonations(JSON.parse(savedDonations));
      } catch {}
    };

    const timer = setTimeout(syncFromStorage, 0);
    return () => clearTimeout(timer);
  }, []);

  const logoutDonatur = () => {
    const updatedUser = { ...user, isLoggedIn: false };
    setUser(updatedUser);
    setLoggedOutNotice("Kamu sudah keluar dari akun.");
    try {
      localStorage.setItem("suara_user", JSON.stringify(updatedUser));
    } catch {}
  };

  const loginDonatur = (profile?: { name?: string; email?: string }) => {
    const updatedUser: UserProfile = {
      ...user,
      name: profile?.name || user.name,
      email: profile?.email || user.email,
      isLoggedIn: true,
      role: "donatur",
    };
    setUser(updatedUser);
    setLoggedOutNotice(null);
    try {
      localStorage.setItem("suara_user", JSON.stringify(updatedUser));
    } catch {}
  };

  const logoutPenerima = () => {
    const updatedUser = { ...user, isLoggedIn: false };
    setUser(updatedUser);
    setLoggedOutNotice("Anda sudah keluar dari akun penerima manfaat.");
    try {
      localStorage.setItem("suara_user", JSON.stringify(updatedUser));
    } catch {}
  };

  const loginPenerima = () => {
    const updatedUser = {
      name: "Siti Rahayu",
      email: "siti.rahayu@sembako.id",
      role: "penerima" as const,
      totalDonation: 0,
      isLoggedIn: true,
    };
    setUser(updatedUser);
    setLoggedOutNotice(null);
    try {
      localStorage.setItem("suara_user", JSON.stringify(updatedUser));
    } catch {}
  };

  const clearLoggedOutNotice = () => setLoggedOutNotice(null);

  const addDonation = (
    campaignId: string,
    amount: number,
    method: "QRIS" | "E-wallet" | "Virtual account"
  ) => {
    const matched = campaigns.find((c) => c.id === campaignId) || campaigns[0];
    const newTxId = `SUARA-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    const now = new Date();
    const dateFormatted = `${now.getDate()} ${
      ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agt", "Sep", "Okt", "Nov", "Des"][
        now.getMonth()
      ]
    } ${now.getFullYear()}, ${String(now.getHours()).padStart(2, "0")}.${String(
      now.getMinutes()
    ).padStart(2, "0")} WIB`;

    const newDonation: DonationItem = {
      id: newTxId,
      campaignId: matched.id,
      campaignTitle: matched.title,
      campaignImage: matched.image,
      amount,
      method,
      date: dateFormatted,
      status: "Berhasil",
    };

    const nextDonations = [newDonation, ...donations];
    setDonations(nextDonations);

    // Update campaign progress
    const nextCampaigns = campaigns.map((c) => {
      if (c.id === matched.id) {
        return { ...c, collectedAmount: c.collectedAmount + amount };
      }
      return c;
    });
    setCampaigns(nextCampaigns);

    // Update user total donation
    const nextTotal = user.totalDonation + amount;
    const nextUser = { ...user, totalDonation: nextTotal };
    setUser(nextUser);

    try {
      localStorage.setItem("suara_donations", JSON.stringify(nextDonations));
      localStorage.setItem("suara_campaigns", JSON.stringify(nextCampaigns));
      localStorage.setItem("suara_user", JSON.stringify(nextUser));
    } catch {}

    return newDonation;
  };

  const acceptVoucher = (id: string) => {
    setVouchers((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: "Tersedia" as const } : v))
    );
  };

  const rejectVoucher = (id: string) => {
    setVouchers((prev) => prev.filter((v) => v.id !== id));
  };

  const getLevelInfo = (totalDonation: number) => {
    if (totalDonation >= 10000000) {
      return {
        levelName: "SUARA Legend",
        nextLevelName: "Tingkat Tertinggi",
        remainingToNext: 0,
        progressPercent: 100,
        hasCrown: true,
        badgeColor: "bg-[#FEC028] text-[#12233F]",
      };
    }
    if (totalDonation >= 5000000) {
      const remaining = 10000000 - totalDonation;
      const progress = ((totalDonation - 5000000) / 5000000) * 100;
      return {
        levelName: "Impact Champion",
        nextLevelName: "SUARA Legend",
        remainingToNext: remaining,
        progressPercent: progress,
        hasCrown: false,
        badgeColor: "bg-[#FEC028]/20 text-[#013394] border border-[#FEC028]",
      };
    }
    if (totalDonation >= 1000000) {
      const remaining = 5000000 - totalDonation;
      const progress = ((totalDonation - 1000000) / 4000000) * 100;
      return {
        levelName: "Change Maker",
        nextLevelName: "Impact Champion",
        remainingToNext: remaining,
        progressPercent: progress,
        hasCrown: false,
        badgeColor: "bg-[#3DABFA]/20 text-[#013394] border border-[#3DABFA]",
      };
    }
    if (totalDonation >= 350000) {
      const remaining = 1000000 - totalDonation;
      const progress = ((totalDonation - 350000) / 650000) * 100;
      return {
        levelName: "Impact Voice",
        nextLevelName: "Change Maker",
        remainingToNext: remaining,
        progressPercent: progress,
        hasCrown: false,
        badgeColor: "bg-[#3DABFA]/20 text-[#013394]",
      };
    }
    if (totalDonation >= 100000) {
      const remaining = 350000 - totalDonation;
      const progress = ((totalDonation - 100000) / 250000) * 100;
      return {
        levelName: "Kind Voice",
        nextLevelName: "Impact Voice",
        remainingToNext: remaining,
        progressPercent: progress,
        hasCrown: false,
        badgeColor: "bg-[#013394] text-white",
      };
    }
    const remaining = 100000 - totalDonation;
    const progress = (totalDonation / 100000) * 100;
    return {
      levelName: "First Voice",
      nextLevelName: "Kind Voice",
      remainingToNext: remaining,
      progressPercent: progress,
      hasCrown: false,
      badgeColor: "bg-slate-200 text-slate-700",
    };
  };

  return (
    <AppContext.Provider
      value={{
        user,
        campaigns,
        donations,
        vouchers,
        logoutDonatur,
        loginDonatur,
        logoutPenerima,
        loginPenerima,
        addDonation,
        acceptVoucher,
        rejectVoucher,
        getLevelInfo,
        penerimaDraftsCount,
        setPenerimaDraftsCount,
        loggedOutNotice,
        clearLoggedOutNotice,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
