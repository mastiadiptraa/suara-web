import React from "react";
import AppShell from "@/components/layout/AppShell";
import ImpactTrackerView from "@/components/impact/ImpactTrackerView";

export const metadata = {
  title: "Impact Tracker — SUARA",
  description:
    "Pantau penyaluran dana dan perkembangan nyata usaha penerima manfaat.",
};

export default function ImpactTrackerPage() {
  return (
    <AppShell>
      <ImpactTrackerView />
    </AppShell>
  );
}
