import React from "react";
import AppShell from "@/components/layout/AppShell";
import ProfileView from "@/components/profile/ProfileView";

export const metadata = {
  title: "Profil Donatur — SUARA",
  description: "Lihat level, badge, riwayat donasi, dan dampak kebaikanmu.",
};

export default function ProfilePage() {
  return (
    <AppShell>
      <ProfileView />
    </AppShell>
  );
}
