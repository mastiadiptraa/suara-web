"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useApp, type Campaign } from "@/context/AppContext";
import type { CampaignLoadStatus, FeatureItem } from "@/modules/landing-page/types";

interface UseLandingPageReturn {
  isGuest: boolean;
  userName: string;
  activeCampaigns: Campaign[];
  featuredCampaign: Campaign | null;
  featuredProgressPercent: number;
  loadStatus: CampaignLoadStatus;
  activeSlideIndex: number;
  isLoginSheetOpen: boolean;
  carouselRef: React.RefObject<HTMLDivElement | null>;
  handleCarouselScroll: () => void;
  scrollToSlide: (index: number) => void;
  handleRetryLoad: () => void;
  handleFeatureClick: (feature: FeatureItem) => void;
  closeLoginSheet: () => void;
  goToLogin: () => void;
}

/**
 * Mengelola state dan interaksi pada Landing Page:
 * status tamu/pengguna, daftar 3 campaign terverifikasi terbaru,
 * navigasi carousel, status muat/error, dan sheet login tamu.
 */
export function useLandingPage(): UseLandingPageReturn {
  const router = useRouter();
  const { user, campaigns } = useApp();

  const [loadStatus, setLoadStatus] = useState<CampaignLoadStatus>("success");
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [isLoginSheetOpen, setIsLoginSheetOpen] = useState<boolean>(false);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const isGuest = !user.isLoggedIn;

  // Maksimal 3 campaign aktif yang lolos verifikasi (tidak selesai/berakhir)
  const activeCampaigns = useMemo(() => {
    return campaigns
      .filter((item) => !item.isCompleted && !item.isEnded)
      .slice(0, 3);
  }, [campaigns]);

  const featuredCampaign = activeCampaigns[0] ?? null;

  const featuredProgressPercent = useMemo(() => {
    if (!featuredCampaign || featuredCampaign.targetAmount <= 0) {
      return 0;
    }
    return Math.min(
      100,
      Math.round(
        (featuredCampaign.collectedAmount / featuredCampaign.targetAmount) * 100
      )
    );
  }, [featuredCampaign]);

  const handleCarouselScroll = useCallback(() => {
    const container = carouselRef.current;
    if (!container) return;

    const firstCard = container.firstElementChild as HTMLElement | null;
    if (!firstCard) return;

    const cardWidth = firstCard.offsetWidth + 16; // width + gap-4
    if (cardWidth <= 0) return;

    const nextIndex = Math.round(container.scrollLeft / cardWidth);
    const boundedIndex = Math.max(
      0,
      Math.min(activeCampaigns.length - 1, nextIndex)
    );
    setActiveSlideIndex(boundedIndex);
  }, [activeCampaigns.length]);

  const scrollToSlide = useCallback((index: number) => {
    const container = carouselRef.current;
    if (!container) return;

    const firstCard = container.firstElementChild as HTMLElement | null;
    if (!firstCard) return;

    const cardWidth = firstCard.offsetWidth + 16;
    container.scrollTo({
      left: index * cardWidth,
      behavior: "smooth",
    });
    setActiveSlideIndex(index);
  }, []);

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
    featuredCampaign,
    featuredProgressPercent,
    loadStatus,
    activeSlideIndex,
    isLoginSheetOpen,
    carouselRef,
    handleCarouselScroll,
    scrollToSlide,
    handleRetryLoad,
    handleFeatureClick,
    closeLoginSheet,
    goToLogin,
  };
}
