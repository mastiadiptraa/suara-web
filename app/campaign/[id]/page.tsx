import React from "react";
import CampaignDetail from "@/components/campaign/CampaignDetail";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function CampaignDetailPage({ params }: PageProps) {
  const { id } = await params;
  return <CampaignDetail id={id} />;
}
