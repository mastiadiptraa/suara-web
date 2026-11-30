"use client";

import React, { Suspense, use } from "react";
import { useSearchParams } from "next/navigation";
import PaymentMethod from "@/components/donation/PaymentMethod";

function PaymentContent({ id }: { id: string }) {
  const searchParams = useSearchParams();
  const amountStr = searchParams.get("amount") || "50000";
  const amount = parseInt(amountStr, 10) || 50000;

  return <PaymentMethod campaignId={id} amount={amount} />;
}

export default function PembayaranPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <Suspense
      fallback={
        <div className="w-full max-w-md mx-auto min-h-screen bg-[#F7FAFE] flex items-center justify-center">
          <div className="text-xs font-semibold text-slate-500">Memuat pembayaran…</div>
        </div>
      }
    >
      <PaymentContent id={id} />
    </Suspense>
  );
}
