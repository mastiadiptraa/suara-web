import React from "react";
import AppShell from "@/components/layout/AppShell";
import PenerimaDashboard from "@/components/penerima/PenerimaDashboard";

export const metadata = {
  title: "Dashboard Penerima Manfaat — SUARA",
  description: "Kelola update perkembangan usaha penerima manfaat.",
};

export default function PenerimaPage() {
  return (
    <AppShell>
      <PenerimaDashboard initialView="dashboard" />
    </AppShell>
  );
}
