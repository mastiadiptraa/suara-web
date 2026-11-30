import React from "react";
import LandingAppBar from "./LandingAppBar";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import StatsAndTrustSection from "./StatsAndTrustSection";
import CampaignCarousel from "./CampaignCarousel";
import FeatureList from "./FeatureList";
import CtaBanner from "./CtaBanner";
import LandingFooter from "./LandingFooter";

export default function LandingPageView() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAFE] text-[#12233F] selection:bg-[#FFE45C] selection:text-[#013394]">
      {/* 1. AppBar */}
      <LandingAppBar />

      {/* Konten Utama (Urutan 2–8 sesuai wireframe US-01) */}
      <main className="flex-1 w-full">
        {/* 2. HeroSection */}
        <HeroSection />

        {/* 3. AboutSection */}
        <AboutSection />

        {/* 4 & 5. StatsGrid + TrustList */}
        <StatsAndTrustSection />

        {/* 6. CampaignCarousel */}
        <CampaignCarousel />

        {/* 7. FeatureList */}
        <FeatureList />

        {/* 8. CtaBanner (khusus tamu) */}
        <CtaBanner />
      </main>

      {/* 9. Footer */}
      <LandingFooter />
    </div>
  );
}
