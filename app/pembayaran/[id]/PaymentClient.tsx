"use client";

import React, { use } from "react";
import { useSearchParams } from "next/navigation";
import PaymentMethod from "@/components/donation/PaymentMethod";

export default function PaymentClient({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const amountStr = searchParams.get("amount") || "50000";
  const amount = parseInt(amountStr, 10) || 50000;

  return <PaymentMethod campaignId={id} amount={amount} />;
}
