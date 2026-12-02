import React from "react";
import Navbar from "@/components/layout/Navbar";
import MobileBottomNav from "@/components/layout/MobileBottomNav";

interface AppShellProps {
  children: React.ReactNode;
}

/**
 * Wrapper navigasi responsif untuk halaman utama aplikasi:
 * menampilkan Navbar di desktop (md+) dan MobileBottomNav di HP (< md).
 */
export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-dvh flex flex-col bg-[#F7FAFE]">
      <div className="hidden md:block">
        <Navbar />
      </div>
      <div className="flex-1">{children}</div>
      <MobileBottomNav />
    </div>
  );
}
