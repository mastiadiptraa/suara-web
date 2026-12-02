import React from "react";
import AppShell from "@/components/layout/AppShell";
import CampaignList from "@/components/campaign/CampaignList";

export const metadata = {
  title: "Jelajahi Campaign — SUARA",
  description: "Cari dan dukung pemulihan usaha kecil terdampak bencana.",
};

export default function CampaignPage() {
  return (
    <AppShell>
      <CampaignList />
    </AppShell>
  );
}
