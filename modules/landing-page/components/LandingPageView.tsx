"use client";

import React from "react";
import "@/modules/landing-page/styles/landing.css";
import { useLandingPage } from "@/modules/landing-page/hooks/useLandingPage";
import IntroScreen from "@/modules/landing-page/components/IntroScreen";
import HeroSection from "@/modules/landing-page/components/HeroSection";
import AboutSection from "@/modules/landing-page/components/AboutSection";
import StatsTrustSection from "@/modules/landing-page/components/StatsTrustSection";
import CampaignCarousel from "@/modules/landing-page/components/CampaignCarousel";
import FeatureListSection from "@/modules/landing-page/components/FeatureListSection";
import CtaBanner from "@/modules/landing-page/components/CtaBanner";
import LandingFooter from "@/modules/landing-page/components/LandingFooter";
import LoginPromptSheet from "@/modules/landing-page/components/LoginPromptSheet";
import FloatingQuickActions from "@/modules/landing-page/components/FloatingQuickActions";

/**
 * Orkestrator tampilan utama Landing Page (US-01) persis mengikuti mo1-landing-page.html.
 */
export default function LandingPageView() {
  const {
    isGuest,
    userName,
    activeCampaigns,
    loadStatus,
    isLoginSheetOpen,
    handleRetryLoad,
    handleFeatureClick,
    handleResetSimulation,
    closeLoginSheet,
    goToLogin,
  } = useLandingPage();

  return (
    <div className="suara-landing-root flex min-h-screen flex-col">
      <IntroScreen />
      <HeroSection isGuest={isGuest} userName={userName} />

      <main className="flex-1">
        <AboutSection />

        <StatsTrustSection />

        <CampaignCarousel
          campaigns={activeCampaigns}
          loadStatus={loadStatus}
          onRetry={handleRetryLoad}
          onResetSimulation={handleResetSimulation}
        />

        <FeatureListSection onFeatureClick={handleFeatureClick} />

        <CtaBanner isGuest={isGuest} />
      </main>

      <LandingFooter />

      <FloatingQuickActions />

      <LoginPromptSheet
        isOpen={isLoginSheetOpen}
        onClose={closeLoginSheet}
        onGoToLogin={goToLogin}
      />
    </div>
  );
}
