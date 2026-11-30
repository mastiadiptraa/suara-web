"use client";

import React from "react";
import { useLandingPage } from "@/modules/landing-page/hooks/useLandingPage";
import LandingAppBar from "@/modules/landing-page/components/LandingAppBar";
import HeroSection from "@/modules/landing-page/components/HeroSection";
import AboutSection from "@/modules/landing-page/components/AboutSection";
import StatsTrustSection from "@/modules/landing-page/components/StatsTrustSection";
import CampaignCarousel from "@/modules/landing-page/components/CampaignCarousel";
import FeatureListSection from "@/modules/landing-page/components/FeatureListSection";
import CtaBanner from "@/modules/landing-page/components/CtaBanner";
import LandingFooter from "@/modules/landing-page/components/LandingFooter";
import LoginPromptSheet from "@/modules/landing-page/components/LoginPromptSheet";

/**
 * Orkestrator tampilan utama Landing Page (US-01).
 * Menggabungkan seluruh bagian dari atas ke bawah sesuai spesifikasi wireframe.
 */
export default function LandingPageView() {
  const {
    isGuest,
    userName,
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
  } = useLandingPage();

  return (
    <div className="flex min-h-screen flex-col bg-[#F7FAFE] text-[#12233F]">
      <LandingAppBar isGuest={isGuest} userName={userName} />

      <main className="flex-1">
        <HeroSection
          isGuest={isGuest}
          featuredCampaign={featuredCampaign}
          progressPercent={featuredProgressPercent}
        />

        <AboutSection />

        <StatsTrustSection />

        <CampaignCarousel
          campaigns={activeCampaigns}
          loadStatus={loadStatus}
          activeSlideIndex={activeSlideIndex}
          carouselRef={carouselRef}
          onCarouselScroll={handleCarouselScroll}
          onSelectSlide={scrollToSlide}
          onRetry={handleRetryLoad}
        />

        <FeatureListSection onFeatureClick={handleFeatureClick} />

        <CtaBanner isGuest={isGuest} />
      </main>

      <LandingFooter />

      <LoginPromptSheet
        isOpen={isLoginSheetOpen}
        onClose={closeLoginSheet}
        onGoToLogin={goToLogin}
      />
    </div>
  );
}
