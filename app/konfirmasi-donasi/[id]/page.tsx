import React, { Suspense } from "react";
import ConfirmationClient from "./ConfirmationClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return [
    { id: "bu-siti" },
    { id: "pak-karto" },
    { id: "perahu-darma" },
  ];
}

export default function KonfirmasiPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-md mx-auto min-h-screen bg-[#F7FAFE] flex items-center justify-center">
          <div className="text-xs font-semibold text-slate-500">Memuat konfirmasi…</div>
        </div>
      }
    >
      <ConfirmationClient params={params} />
    </Suspense>
  );
}
