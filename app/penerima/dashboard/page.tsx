import React from "react";
import AppShell from "@/components/layout/AppShell";
import PenerimaDashboard from "@/components/penerima/PenerimaDashboard";

export default function PenerimaDashboardPage() {
  return (
    <AppShell>
      <PenerimaDashboard initialView="dashboard" />
    </AppShell>
  );
}
