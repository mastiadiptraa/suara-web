"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { UploadedPhoto } from "@/shared/utils/imageUpload";
import {
  DEMO_DONOR_USER,
  DEMO_RECIPIENT_USER,
  SEED_CAMPAIGNS,
  SEED_DONATIONS,
  SEED_RECIPIENT_UPDATES,
  SEED_VOUCHERS,
  formatIndonesianDateNow,
  formatShortDateNow,
} from "@/db/seed-data";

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

export type UpdateTypeOption =
  | "Usaha mulai beroperasi"
  | "Perkembangan usaha"
  | "Usaha pulih";

export type UpdateStatus =
  | "Menunggu tinjauan"
  | "Ditampilkan"
  | "Perlu diperbaiki";

export interface RecipientUpdate {
  id: string;
  campaignId: string;
  updateType: UpdateTypeOption;
  stage: string;
  caption: string;
  photoDate?: string;
  photos: UploadedPhoto[];
  hasPeopleConsent: boolean;
  status: UpdateStatus;
  reviewNote?: string;
  createdAt: string;
}

export interface RecipientDraft {
  id: string;
  campaignId: string;
  updateType: UpdateTypeOption;
  stage: string;
  caption: string;
  photoDate: string;
  photos: UploadedPhoto[];
  hasPeopleConsent: boolean;
  updatedAt: string;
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
  recipientUpdates: RecipientUpdate[];
  recipientDrafts: RecipientDraft[];
  dbConnected: boolean;
  refreshBootstrap: () => Promise<void>;
  logoutDonatur: () => void;
  loginDonatur: (profile?: {
    name?: string;
    email?: string;
    role?: "donatur" | "penerima";
    totalDonation?: number;
    skipRemoteDemoLogin?: boolean;
  }) => void;
  logoutPenerima: () => void;
  loginPenerima: () => void;
  addDonation: (
    campaignId: string,
    amount: number,
    method: "QRIS" | "E-wallet" | "Virtual account"
  ) => DonationItem;
  acceptVoucher: (id: string) => void;
  rejectVoucher: (id: string) => void;
  submitRecipientUpdate: (input: {
    campaignId: string;
    updateType: UpdateTypeOption;
    stage: string;
    caption: string;
    photoDate?: string;
    photos: UploadedPhoto[];
    hasPeopleConsent: boolean;
    draftId?: string;
  }) => RecipientUpdate;
  saveRecipientDraft: (input: {
    id?: string;
    campaignId: string;
    updateType: UpdateTypeOption;
    stage: string;
    caption: string;
    photoDate: string;
    photos: UploadedPhoto[];
    hasPeopleConsent: boolean;
  }) => RecipientDraft;
  sendRecipientDraft: (id: string) => void;
  deleteRecipientDraft: (id: string) => void;
  approveRecipientUpdate: (id: string) => void;
  resetSimulation: () => void;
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

const defaultCampaigns: Campaign[] = SEED_CAMPAIGNS;

const defaultDonations: DonationItem[] = SEED_DONATIONS.map((d) => {
  const matched =
    SEED_CAMPAIGNS.find((c) => c.id === d.campaignId) || SEED_CAMPAIGNS[0];
  return {
    id: d.id,
    campaignId: d.campaignId,
    campaignTitle: matched.title,
    campaignImage: matched.image,
    amount: d.amount,
    method: d.method,
    date: d.displayDate,
    status: d.status,
  };
});

const defaultVouchers: Voucher[] = SEED_VOUCHERS;

const defaultRecipientUpdates: RecipientUpdate[] = SEED_RECIPIENT_UPDATES.map(
  (u) => ({
    id: u.id,
    campaignId: u.campaignId,
    updateType: u.updateType,
    stage: u.stage,
    caption: u.caption,
    photoDate: u.photoDate,
    photos: u.photos,
    hasPeopleConsent: u.hasPeopleConsent,
    status: u.status,
    createdAt: u.displayDate,
  })
);

const defaultRecipientDrafts: RecipientDraft[] = [];

const AppContext = createContext<AppContextType | undefined>(undefined);

function safeSetStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or SSR errors gracefully
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile>({
    name: DEMO_DONOR_USER.name,
    email: DEMO_DONOR_USER.email,
    role: DEMO_DONOR_USER.role,
    totalDonation: DEMO_DONOR_USER.totalDonation,
    isLoggedIn: false,
  });

  const [dbConnected, setDbConnected] = useState(false);
  const [campaigns, setCampaigns] = useState<Campaign[]>(defaultCampaigns);
  const [donations, setDonations] = useState<DonationItem[]>(defaultDonations);
  const [vouchers, setVouchers] = useState<Voucher[]>(defaultVouchers);
  const [recipientUpdates, setRecipientUpdates] = useState<RecipientUpdate[]>(
    defaultRecipientUpdates
  );
  const [recipientDrafts, setRecipientDrafts] = useState<RecipientDraft[]>(
    defaultRecipientDrafts
  );
  const [legacyDraftsCount, setLegacyDraftsCount] = useState<number>(0);
  const [loggedOutNotice, setLoggedOutNotice] = useState<string | null>(null);

  const hydrateFromLocalStorage = useCallback(() => {
    try {
      const savedUser = localStorage.getItem("suara_user");
      if (savedUser) setUser(JSON.parse(savedUser) as UserProfile);

      const savedCampaigns = localStorage.getItem("suara_campaigns");
      if (savedCampaigns) {
        const parsedCampaigns = JSON.parse(savedCampaigns) as Campaign[];
        const syncedCampaigns = parsedCampaigns.map((item) => {
          const matchedDefault = defaultCampaigns.find(
            (def) => def.id === item.id
          );
          return matchedDefault
            ? { ...item, image: matchedDefault.image }
            : item;
        });
        setCampaigns(syncedCampaigns);
        safeSetStorage("suara_campaigns", syncedCampaigns);
      }

      const savedDonations = localStorage.getItem("suara_donations");
      if (savedDonations) {
        setDonations(JSON.parse(savedDonations) as DonationItem[]);
      }

      const savedVouchers = localStorage.getItem("suara_vouchers");
      if (savedVouchers) setVouchers(JSON.parse(savedVouchers) as Voucher[]);

      const savedUpdates = localStorage.getItem("suara_recipient_updates");
      if (savedUpdates) {
        setRecipientUpdates(JSON.parse(savedUpdates) as RecipientUpdate[]);
      }

      const savedDrafts = localStorage.getItem("suara_recipient_drafts");
      if (savedDrafts) {
        setRecipientDrafts(JSON.parse(savedDrafts) as RecipientDraft[]);
      }
    } catch {
      // Ignore corrupt localStorage entries
    }
  }, []);

  const refreshBootstrap = useCallback(async () => {
    try {
      const res = await fetch("/api/bootstrap", { cache: "no-store" });
      if (!res.ok) {
        hydrateFromLocalStorage();
        return;
      }
      const data = (await res.json()) as {
        dbConnected?: boolean;
        user?: UserProfile;
        campaigns?: Campaign[];
        donations?: DonationItem[];
        vouchers?: Voucher[];
        recipientUpdates?: RecipientUpdate[];
        recipientDrafts?: RecipientDraft[];
      };

      const isDb = Boolean(data.dbConnected);
      setDbConnected(isDb);

      if (isDb) {
        if (data.user) {
          setUser(data.user);
          safeSetStorage("suara_user", data.user);
        }
        if (data.campaigns) {
          const syncedFromDb = (data.campaigns as Campaign[]).map((item) => {
            const matched = defaultCampaigns.find((def) => def.id === item.id);
            return matched ? { ...item, image: matched.image } : item;
          });
          setCampaigns(syncedFromDb);
          safeSetStorage("suara_campaigns", syncedFromDb);
        }
        if (data.donations) {
          setDonations(data.donations);
          safeSetStorage("suara_donations", data.donations);
        }
        if (data.vouchers) {
          setVouchers(data.vouchers);
          safeSetStorage("suara_vouchers", data.vouchers);
        }
        if (data.recipientUpdates) {
          setRecipientUpdates(data.recipientUpdates);
          safeSetStorage("suara_recipient_updates", data.recipientUpdates);
        }
        if (data.recipientDrafts) {
          setRecipientDrafts(data.recipientDrafts);
          safeSetStorage("suara_recipient_drafts", data.recipientDrafts);
        }
      } else {
        hydrateFromLocalStorage();
        if (data.user?.isLoggedIn) {
          setUser(data.user);
          safeSetStorage("suara_user", data.user);
        }
      }
    } catch {
      hydrateFromLocalStorage();
    }
  }, [hydrateFromLocalStorage]);

  // Hydrate from server API (or localStorage fallback) after client mount
  useEffect(() => {
    const timer = setTimeout(() => {
      void refreshBootstrap();
    }, 0);
    return () => clearTimeout(timer);
  }, [refreshBootstrap]);

  const logoutDonatur = useCallback(() => {
    setUser((prev) => {
      const updatedUser = { ...prev, isLoggedIn: false };
      safeSetStorage("suara_user", updatedUser);
      return updatedUser;
    });
    setLoggedOutNotice("Kamu sudah keluar dari akun.");
    void fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
  }, []);

  const loginDonatur = useCallback(
    (profile?: {
      name?: string;
      email?: string;
      role?: "donatur" | "penerima";
      totalDonation?: number;
      skipRemoteDemoLogin?: boolean;
    }) => {
      setUser((prev) => {
        const updatedUser: UserProfile = {
          ...prev,
          name: profile?.name || prev.name,
          email: profile?.email || prev.email,
          totalDonation:
            profile?.totalDonation !== undefined
              ? profile.totalDonation
              : prev.totalDonation,
          isLoggedIn: true,
          role: profile?.role || "donatur",
        };
        safeSetStorage("suara_user", updatedUser);
        return updatedUser;
      });
      setLoggedOutNotice(null);

      if (!profile?.skipRemoteDemoLogin && !profile?.email) {
        void fetch("/api/auth/demo-login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ role: "donatur" }),
        })
          .then(() => refreshBootstrap())
          .catch(() => {});
      }
    },
    [refreshBootstrap]
  );

  const logoutPenerima = useCallback(() => {
    setUser((prev) => {
      const updatedUser = { ...prev, isLoggedIn: false };
      safeSetStorage("suara_user", updatedUser);
      return updatedUser;
    });
    setLoggedOutNotice("Anda sudah keluar dari akun penerima manfaat.");
    void fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
  }, []);

  const loginPenerima = useCallback(() => {
    const updatedUser: UserProfile = {
      name: DEMO_RECIPIENT_USER.name,
      email: DEMO_RECIPIENT_USER.email,
      role: "penerima",
      totalDonation: 0,
      isLoggedIn: true,
    };
    setUser(updatedUser);
    setLoggedOutNotice(null);
    safeSetStorage("suara_user", updatedUser);
    void fetch("/api/auth/demo-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: "penerima" }),
    }).catch(() => {});
  }, []);

  const clearLoggedOutNotice = useCallback(() => setLoggedOutNotice(null), []);

  const addDonation = useCallback(
    (
      campaignId: string,
      amount: number,
      method: "QRIS" | "E-wallet" | "Virtual account"
    ) => {
      const matched =
        campaigns.find((c) => c.id === campaignId) || campaigns[0];
      const tempTxId = `SUARA-${new Date()
        .toISOString()
        .slice(0, 10)
        .replace(/-/g, "")}-${Math.floor(1000 + Math.random() * 9000)}`;

      const optimisticDonation: DonationItem = {
        id: tempTxId,
        campaignId: matched.id,
        campaignTitle: matched.title,
        campaignImage: matched.image,
        amount,
        method,
        date: formatIndonesianDateNow(),
        status: "Berhasil",
      };

      setDonations((prev) => {
        const next = [optimisticDonation, ...prev];
        safeSetStorage("suara_donations", next);
        return next;
      });

      setCampaigns((prev) => {
        const next = prev.map((c) =>
          c.id === matched.id
            ? { ...c, collectedAmount: c.collectedAmount + amount }
            : c
        );
        safeSetStorage("suara_campaigns", next);
        return next;
      });

      setUser((prev) => {
        const nextUser = {
          ...prev,
          totalDonation: prev.totalDonation + amount,
        };
        safeSetStorage("suara_user", nextUser);
        return nextUser;
      });

      void fetch("/api/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          campaignId: matched.id,
          amount,
          method,
        }),
      })
        .then(async (res) => {
          if (!res.ok) return;
          const data = (await res.json()) as {
            dbConnected?: boolean;
            donation?: DonationItem;
          };
          if (data.dbConnected && data.donation) {
            const persisted = data.donation;
            setDonations((prev) => {
              const next = prev.map((d) =>
                d.id === tempTxId ? persisted : d
              );
              safeSetStorage("suara_donations", next);
              return next;
            });
          }
        })
        .catch(() => {});

      return optimisticDonation;
    },
    [campaigns]
  );

  const acceptVoucher = useCallback((id: string) => {
    setVouchers((prev) => {
      const next = prev.map((v) =>
        v.id === id ? { ...v, status: "Tersedia" as const } : v
      );
      safeSetStorage("suara_vouchers", next);
      return next;
    });

    void fetch(`/api/vouchers/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "accept" }),
    }).catch(() => {});
  }, []);

  const rejectVoucher = useCallback((id: string) => {
    setVouchers((prev) => {
      const next = prev.filter((v) => v.id !== id);
      safeSetStorage("suara_vouchers", next);
      return next;
    });

    void fetch(`/api/vouchers/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "reject" }),
    }).catch(() => {});
  }, []);

  const submitRecipientUpdate = useCallback(
    (input: {
      campaignId: string;
      updateType: UpdateTypeOption;
      stage: string;
      caption: string;
      photoDate?: string;
      photos: UploadedPhoto[];
      hasPeopleConsent: boolean;
      draftId?: string;
    }): RecipientUpdate => {
      const tempId = `upd-${Date.now()}`;
      const newUpdate: RecipientUpdate = {
        id: tempId,
        campaignId: input.campaignId,
        updateType: input.updateType,
        stage: input.stage,
        caption: input.caption.trim(),
        photoDate: input.photoDate || undefined,
        photos: input.photos,
        hasPeopleConsent: input.hasPeopleConsent,
        status: "Menunggu tinjauan",
        createdAt: formatShortDateNow(),
      };

      setRecipientUpdates((prev) => {
        const next = [newUpdate, ...prev];
        safeSetStorage("suara_recipient_updates", next);
        return next;
      });

      if (input.draftId) {
        setRecipientDrafts((prev) => {
          const next = prev.filter((d) => d.id !== input.draftId);
          safeSetStorage("suara_recipient_drafts", next);
          return next;
        });
      }

      void fetch("/api/recipient-updates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          campaignId: input.campaignId,
          updateType: input.updateType,
          stage: input.stage,
          caption: input.caption.trim(),
          photoDate: input.photoDate || undefined,
          photos: input.photos,
          hasPeopleConsent: input.hasPeopleConsent,
          draftId: input.draftId,
        }),
      })
        .then(async (res) => {
          if (!res.ok) return;
          const data = (await res.json()) as {
            dbConnected?: boolean;
            update?: RecipientUpdate;
          };
          if (data.dbConnected && data.update) {
            const persisted = data.update;
            setRecipientUpdates((prev) => {
              const next = prev.map((u) => (u.id === tempId ? persisted : u));
              safeSetStorage("suara_recipient_updates", next);
              return next;
            });
          }
        })
        .catch(() => {});

      return newUpdate;
    },
    []
  );

  const saveRecipientDraft = useCallback(
    (input: {
      id?: string;
      campaignId: string;
      updateType: UpdateTypeOption;
      stage: string;
      caption: string;
      photoDate: string;
      photos: UploadedPhoto[];
      hasPeopleConsent: boolean;
    }): RecipientDraft => {
      const tempId = input.id || `draft-${Date.now()}`;
      const draft: RecipientDraft = {
        id: tempId,
        campaignId: input.campaignId,
        updateType: input.updateType,
        stage: input.stage,
        caption: input.caption,
        photoDate: input.photoDate,
        photos: input.photos,
        hasPeopleConsent: input.hasPeopleConsent,
        updatedAt: formatIndonesianDateNow(),
      };

      setRecipientDrafts((prev) => {
        const exists = prev.some((d) => d.id === draft.id);
        const next = exists
          ? prev.map((d) => (d.id === draft.id ? draft : d))
          : [draft, ...prev];
        safeSetStorage("suara_recipient_drafts", next);
        return next;
      });

      void fetch("/api/recipient-drafts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: input.id,
          campaignId: input.campaignId,
          updateType: input.updateType,
          stage: input.stage,
          caption: input.caption,
          photoDate: input.photoDate,
          photos: input.photos,
          hasPeopleConsent: input.hasPeopleConsent,
        }),
      })
        .then(async (res) => {
          if (!res.ok) return;
          const data = (await res.json()) as {
            dbConnected?: boolean;
            draft?: RecipientDraft;
          };
          if (data.dbConnected && data.draft) {
            const persisted = data.draft;
            setRecipientDrafts((prev) => {
              const next = prev.map((d) => (d.id === tempId ? persisted : d));
              safeSetStorage("suara_recipient_drafts", next);
              return next;
            });
          }
        })
        .catch(() => {});

      return draft;
    },
    []
  );

  const deleteRecipientDraft = useCallback((id: string) => {
    setRecipientDrafts((prev) => {
      const next = prev.filter((d) => d.id !== id);
      safeSetStorage("suara_recipient_drafts", next);
      return next;
    });

    void fetch(`/api/recipient-drafts/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }).catch(() => {});
  }, []);

  const sendRecipientDraft = useCallback(
    (id: string) => {
      const found = recipientDrafts.find((d) => d.id === id);
      if (!found) return;
      submitRecipientUpdate({
        campaignId: found.campaignId,
        updateType: found.updateType,
        stage: found.stage,
        caption: found.caption || "Update perkembangan usaha",
        photoDate: found.photoDate,
        photos: found.photos,
        hasPeopleConsent: found.hasPeopleConsent,
        draftId: found.id,
      });
    },
    [recipientDrafts, submitRecipientUpdate]
  );

  const approveRecipientUpdate = useCallback((id: string) => {
    setRecipientUpdates((prev) => {
      const next = prev.map((u) =>
        u.id === id ? { ...u, status: "Ditampilkan" as const } : u
      );
      safeSetStorage("suara_recipient_updates", next);
      return next;
    });

    void fetch(`/api/recipient-updates/${encodeURIComponent(id)}`, {
      method: "PATCH",
    }).catch(() => {});
  }, []);

  const resetSimulation = () => {
    setCampaigns(defaultCampaigns);
    setDonations(defaultDonations);
    safeSetStorage("suara_campaigns", defaultCampaigns);
    safeSetStorage("suara_donations", defaultDonations);
  };

  const getLevelInfo = useCallback((totalDonation: number) => {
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
  }, []);

  const totalDraftPhotos = recipientDrafts.reduce(
    (sum, d) => sum + Math.max(1, d.photos.length),
    0
  );
  const penerimaDraftsCount = Math.max(legacyDraftsCount, totalDraftPhotos);

  return (
    <AppContext.Provider
      value={{
        user,
        campaigns,
        donations,
        vouchers,
        recipientUpdates,
        recipientDrafts,
        dbConnected,
        refreshBootstrap,
        logoutDonatur,
        loginDonatur,
        logoutPenerima,
        loginPenerima,
        addDonation,
        acceptVoucher,
        rejectVoucher,
        submitRecipientUpdate,
        saveRecipientDraft,
        sendRecipientDraft,
        deleteRecipientDraft,
        approveRecipientUpdate,
        resetSimulation,
        getLevelInfo,
        penerimaDraftsCount,
        setPenerimaDraftsCount: setLegacyDraftsCount,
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
