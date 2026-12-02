import React from "react";
import AppShell from "@/components/layout/AppShell";
import LevelDetail from "@/components/profile/LevelDetail";

export const metadata = {
  title: "Donor Level & Badge — SUARA",
  description: "Tingkatan level donatur dan apresiasi dari total donasi.",
};

export default function DonorLevelPage() {
  return (
    <AppShell>
      <LevelDetail />
    </AppShell>
  );
}
