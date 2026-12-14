"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useApp, type Campaign } from "@/context/AppContext";
import type { CampaignLoadStatus, FeatureItem } from "@/modules/landing-page/types";

interface UseLandingPageReturn {
  isGuest: boolean;
  userName: string;
  activeCampaigns: Campaign[];
  loadStatus: CampaignLoadStatus;
  isLoginSheetOpen: boolean;
  handleRetryLoad: () => void;
  handleFeatureClick: (feature: FeatureItem) => void;
  handleResetSimulation: () => void;
  closeLoginSheet: () => void;
  goToLogin: () => void;
}

/**
 * Mengelola state dan interaksi pada Landing Page:
 * status tamu/pengguna, daftar 3 campaign terverifikasi terbaru,
 * status muat/error, dan sheet login tamu.
 */
export function useLandingPage(): UseLandingPageReturn {
  const router = useRouter();
  const { user, campaigns, resetSimulation } = useApp();

  const [loadStatus, setLoadStatus] = useState<CampaignLoadStatus>("success");
  const [isLoginSheetOpen, setIsLoginSheetOpen] = useState<boolean>(false);

  const isGuest = !user.isLoggedIn;

  // Maksimal 3 campaign aktif yang lolos verifikasi (tidak selesai/berakhir)
  const activeCampaigns = useMemo(() => {
    return campaigns
      .filter((item) => !item.isCompleted && !item.isEnded)
      .slice(0, 3);
  }, [campaigns]);

  const handleRetryLoad = useCallback(() => {
    setLoadStatus("loading");
    window.setTimeout(() => {
      setLoadStatus("success");
    }, 350);
  }, []);

  const handleFeatureClick = useCallback(
    (feature: FeatureItem) => {
      if (feature.requiresAuth && isGuest) {
        setIsLoginSheetOpen(true);
        return;
      }
      router.push(feature.href);
    },
    [isGuest, router]
  );

  const closeLoginSheet = useCallback(() => {
    setIsLoginSheetOpen(false);
  }, []);

  const goToLogin = useCallback(() => {
    setIsLoginSheetOpen(false);
    router.push("/login");
  }, [router]);

  return {
    isGuest,
    userName: user.name,
    activeCampaigns,
    loadStatus,
    isLoginSheetOpen,
    handleRetryLoad,
    handleFeatureClick,
    handleResetSimulation: resetSimulation,
    closeLoginSheet,
    goToLogin,
  };
}
