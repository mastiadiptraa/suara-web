import React from "react";
import AppShell from "@/components/layout/AppShell";
import VoucherView from "@/components/voucher/VoucherView";

export const metadata = {
  title: "Voucher Mitra — SUARA",
  description: "Voucher apresiasi dari mitra untuk donatur setia SUARA.",
};

export default function VoucherPage() {
  return (
    <AppShell>
      <VoucherView />
    </AppShell>
  );
}
