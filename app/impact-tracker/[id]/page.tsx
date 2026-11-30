import React from "react";
import ImpactTrackerView from "@/components/impact/ImpactTrackerView";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ImpactTrackerDetailPage({ params }: PageProps) {
  const { id } = await params;
  return <ImpactTrackerView initialCampaignId={id} />;
}
