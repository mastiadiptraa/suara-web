"use client";

import React, { Suspense, use } from "react";
import { useSearchParams } from "next/navigation";
import DonationConfirmation from "@/components/donation/DonationConfirmation";

function ConfirmationContent({ id }: { id: string }) {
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

export default function KonfirmasiPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <Suspense
      fallback={
        <div className="w-full max-w-md mx-auto min-h-screen bg-[#F7FAFE] flex items-center justify-center">
          <div className="text-xs font-semibold text-slate-500">Memuat konfirmasi…</div>
        </div>
      }
    >
      <ConfirmationContent id={id} />
    </Suspense>
  );
}
