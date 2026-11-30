"use client";

import React, { Suspense, use } from "react";
import { useSearchParams } from "next/navigation";
import PaymentStatus from "@/components/donation/PaymentStatus";

function StatusContent({ id }: { id: string }) {
  const searchParams = useSearchParams();
  const amountStr = searchParams.get("amount") || "50000";
  const amount = parseInt(amountStr, 10) || 50000;
  const method = (searchParams.get("method") as "QRIS" | "E-wallet" | "Virtual account") || "QRIS";

  return <PaymentStatus campaignId={id} amount={amount} method={method} />;
}

export default function StatusPembayaranPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <Suspense
      fallback={
        <div className="w-full max-w-md mx-auto min-h-screen bg-[#F7FAFE] flex items-center justify-center">
          <div className="text-xs font-semibold text-slate-500">Memeriksa status…</div>
        </div>
      }
    >
      <StatusContent id={id} />
    </Suspense>
  );
}
