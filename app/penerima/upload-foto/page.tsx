import React from "react";
import AppShell from "@/components/layout/AppShell";
import PenerimaDashboard from "@/components/penerima/PenerimaDashboard";

export default function PenerimaUploadFotoPage() {
  return (
    <AppShell>
      <PenerimaDashboard initialView="upload" />
    </AppShell>
  );
}
