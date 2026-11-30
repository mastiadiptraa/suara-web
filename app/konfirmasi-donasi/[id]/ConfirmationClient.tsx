"use client";

import React, { use } from "react";
import { useSearchParams } from "next/navigation";
import DonationConfirmation from "@/components/donation/DonationConfirmation";

export default function ConfirmationClient({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const txId = searchParams.get("tx") || undefined;
  const amountStr = searchParams.get("amount");
  const amount = amountStr ? parseInt(amountStr, 10) : undefined;
  const method = searchParams.get("method") || undefined;

  return (
    <DonationConfirmation
      campaignId={id}
      txId={txId}
      amount={amount}
      method={method}
    />
  );
}
