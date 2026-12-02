import React, { Suspense } from "react";
import AppShell from "@/components/layout/AppShell";
import ImpactTrackerView from "@/components/impact/ImpactTrackerView";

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

async function ImpactTrackerContent({ params }: PageProps) {
  const { id } = await params;
  return <ImpactTrackerView initialCampaignId={id} />;
}

export default function ImpactTrackerDetailPage({ params }: PageProps) {
  return (
    <AppShell>
      <Suspense
        fallback={
          <div className="w-full max-w-md mx-auto min-h-screen bg-[#F7FAFE] flex items-center justify-center">
            <div className="text-xs font-semibold text-slate-500">
              Memuat impact tracker…
            </div>
          </div>
        }
      >
        <ImpactTrackerContent params={params} />
      </Suspense>
    </AppShell>
  );
}
