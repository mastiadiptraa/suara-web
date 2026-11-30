import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/landing/HeroSection";
import AboutSection from "@/components/landing/AboutSection";
import StatsAndTrustSection from "@/components/landing/StatsAndTrustSection";
import CampaignCarousel from "@/components/landing/CampaignCarousel";
import FeatureList from "@/components/landing/FeatureList";
import CtaBanner from "@/components/landing/CtaBanner";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAFE] text-[#12233F] selection:bg-[#FFE45C] selection:text-[#12233F]">
      {/* 1. Top App Bar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2. Hero Section */}
        <HeroSection />

        {/* 3. About Section */}
        <AboutSection />

        {/* 4 & 5. Stats and Trust Section */}
        <StatsAndTrustSection />

        {/* 6. Campaign Carousel */}
        <CampaignCarousel />

        {/* 7. Feature List */}
        <FeatureList />

        {/* 8. CTA Banner */}
        <CtaBanner />
      </main>

      {/* 9. Footer */}
      <Footer />
    </div>
  );
}
