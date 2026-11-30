import React, { Suspense } from "react";
import StatusClient from "./StatusClient";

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

export default function StatusPembayaranPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-md mx-auto min-h-screen bg-[#F7FAFE] flex items-center justify-center">
          <div className="text-xs font-semibold text-slate-500">Memeriksa status…</div>
        </div>
      }
    >
      <StatusClient params={params} />
    </Suspense>
  );
}
