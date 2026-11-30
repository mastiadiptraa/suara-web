import React, { Suspense } from "react";
import NominalInput from "@/components/donation/NominalInput";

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

async function DonasiContent({ params }: PageProps) {
  const { id } = await params;
  return <NominalInput campaignId={id} />;
}

export default function DonasiPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-md mx-auto min-h-screen bg-[#F7FAFE] flex items-center justify-center">
          <div className="text-xs font-semibold text-slate-500">Memuat nominal…</div>
        </div>
      }
    >
      <DonasiContent params={params} />
    </Suspense>
  );
}
