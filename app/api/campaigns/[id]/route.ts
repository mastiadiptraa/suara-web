import { NextResponse } from "next/server";
import { getPrismaClient } from "@/db";
import { ensureDatabaseSeeded } from "@/db/seed";
import { SEED_CAMPAIGNS } from "@/db/seed-data";
import { mapCampaign } from "@/db/mappers";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const prisma = getPrismaClient();

  if (!prisma) {
    const found = SEED_CAMPAIGNS.find((c) => c.id === id) || null;
    if (!found) {
      return NextResponse.json(
        { ok: false, error: "Campaign tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, dbConnected: false, campaign: found });
  }

  try {
    await ensureDatabaseSeeded(prisma);
    const row = await prisma.campaign.findUnique({ where: { id } });
    if (!row) {
      return NextResponse.json(
        { ok: false, error: "Campaign tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json({
      ok: true,
      dbConnected: true,
      campaign: mapCampaign(row),
    });
  } catch (err) {
    console.warn("[GET /api/campaigns/[id]] Fallback:", err);
    const found = SEED_CAMPAIGNS.find((c) => c.id === id) || null;
    if (!found) {
      return NextResponse.json(
        { ok: false, error: "Campaign tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, dbConnected: false, campaign: found });
  }
}
