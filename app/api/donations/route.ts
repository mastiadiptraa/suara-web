import { NextResponse } from "next/server";
import { getPrismaClient } from "@/db";
import { ensureDatabaseSeeded } from "@/db/seed";
import { getSessionFromRequestCookies } from "@/db/auth";
import {
  DEMO_DONOR_USER,
  SEED_CAMPAIGNS,
  formatIndonesianDateNow,
} from "@/db/seed-data";
import { createDonationSchema } from "@/db/schemas";
import { mapDonation } from "@/db/mappers";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = createDonationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Data donasi tidak valid." },
        { status: 400 }
      );
    }

    const { campaignId, amount, method } = parsed.data;
    const newTxId = `SUARA-${new Date()
      .toISOString()
      .slice(0, 10)
      .replace(/-/g, "")}-${Math.floor(1000 + Math.random() * 9000)}`;
    const displayDate = formatIndonesianDateNow();

    const prisma = getPrismaClient();
    if (!prisma) {
      const matched =
        SEED_CAMPAIGNS.find((c) => c.id === campaignId) || SEED_CAMPAIGNS[0];
      return NextResponse.json({
        ok: true,
        dbConnected: false,
        donation: {
          id: newTxId,
          campaignId: matched.id,
          campaignTitle: matched.title,
          campaignImage: matched.image,
          amount,
          method,
          date: displayDate,
          status: "Berhasil",
        },
      });
    }

    await ensureDatabaseSeeded(prisma);
    const session = await getSessionFromRequestCookies();
    const targetUserId = session?.userId || DEMO_DONOR_USER.id;

    const operationalFee = Math.round(amount * 0.05);
    const netAmount = amount - operationalFee;
    const businessShare = Math.floor(netAmount / 2);
    const personalShare = netAmount - businessShare;

    const createdDonation = await prisma.$transaction(async (tx) => {
      const campaign =
        (await tx.campaign.findUnique({ where: { id: campaignId } })) ||
        (await tx.campaign.findFirst());
      if (!campaign) {
        throw new Error("Campaign tidak ditemukan.");
      }

      const donation = await tx.donation.create({
        data: {
          id: newTxId,
          userId: targetUserId,
          campaignId: campaign.id,
          amount,
          operationalFee,
          businessShare,
          personalShare,
          method,
          status: "Berhasil",
          displayDate,
        },
        include: { campaign: { select: { title: true, image: true } } },
      });

      await tx.campaign.update({
        where: { id: campaign.id },
        data: { collectedAmount: { increment: amount } },
      });

      const existingUser = await tx.user.findUnique({
        where: { id: targetUserId },
      });
      if (existingUser) {
        await tx.user.update({
          where: { id: targetUserId },
          data: { totalDonation: { increment: amount } },
        });
      }

      return donation;
    });

    return NextResponse.json({
      ok: true,
      dbConnected: true,
      donation: mapDonation(createdDonation),
    });
  } catch (err) {
    console.error("[POST /api/donations] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Gagal menyimpan donasi ke database." },
      { status: 500 }
    );
  }
}
