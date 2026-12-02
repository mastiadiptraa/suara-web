import { NextResponse } from "next/server";
import { getPrismaClient } from "@/db";
import { ensureDatabaseSeeded } from "@/db/seed";
import { SEED_CAMPAIGNS } from "@/db/seed-data";
import { mapCampaign } from "@/db/mappers";

export async function GET() {
  const prisma = getPrismaClient();
  if (!prisma) {
    return NextResponse.json({
      ok: true,
      dbConnected: false,
      campaigns: SEED_CAMPAIGNS,
    });
  }

  try {
    await ensureDatabaseSeeded(prisma);
    const rows = await prisma.campaign.findMany({
      orderBy: { createdAt: "asc" },
    });
    return NextResponse.json({
      ok: true,
      dbConnected: true,
      campaigns: rows.map(mapCampaign),
    });
  } catch (err) {
    console.warn("[GET /api/campaigns] Fallback ke seed:", err);
    return NextResponse.json({
      ok: true,
      dbConnected: false,
      campaigns: SEED_CAMPAIGNS,
    });
  }
}
