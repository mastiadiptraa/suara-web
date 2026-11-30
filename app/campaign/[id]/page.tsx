import React, { Suspense } from "react";
import CampaignDetail from "@/components/campaign/CampaignDetail";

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

async function CampaignDetailContent({ params }: PageProps) {
  const { id } = await params;
  return <CampaignDetail id={id} />;
}

export default function CampaignDetailPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-md mx-auto min-h-screen bg-[#F7FAFE] flex items-center justify-center">
          <div className="text-xs font-semibold text-slate-500">Memuat campaign…</div>
        </div>
      }
    >
      <CampaignDetailContent params={params} />
    </Suspense>
  );
}
