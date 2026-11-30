import React from "react";
import NominalInput from "@/components/donation/NominalInput";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function DonasiPage({ params }: PageProps) {
  const { id } = await params;
  return <NominalInput campaignId={id} />;
}
