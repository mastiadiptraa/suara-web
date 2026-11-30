"use client";

import React, { use } from "react";
import { useSearchParams } from "next/navigation";
import PaymentStatus from "@/components/donation/PaymentStatus";

export default function StatusClient({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const amountStr = searchParams.get("amount") || "50000";
  const amount = parseInt(amountStr, 10) || 50000;
  const method = (searchParams.get("method") as "QRIS" | "E-wallet" | "Virtual account") || "QRIS";

  return <PaymentStatus campaignId={id} amount={amount} method={method} />;
}
