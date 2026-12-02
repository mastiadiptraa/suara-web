import type { PrismaClient } from "@prisma/client";
import {
  DEMO_DONOR_USER,
  DEMO_RECIPIENT_USER,
  SEED_CAMPAIGNS,
  SEED_DONATIONS,
  SEED_RECIPIENT_UPDATES,
  SEED_VOUCHERS,
} from "./seed-data";

let seedPromise: Promise<void> | null = null;

/**
 * Idempotently seeds baseline campaigns, demo accounts, donations, vouchers,
 * and initial recipient progress update when the database is empty.
 */
export async function ensureDatabaseSeeded(prisma: PrismaClient): Promise<void> {
  if (seedPromise) {
    return seedPromise;
  }

  seedPromise = (async () => {
    const campaignCount = await prisma.campaign.count();
    if (campaignCount > 0) {
      return;
    }

    await prisma.user.upsert({
      where: { id: DEMO_DONOR_USER.id },
      update: {},
      create: DEMO_DONOR_USER,
    });

    await prisma.user.upsert({
      where: { id: DEMO_RECIPIENT_USER.id },
      update: {},
      create: DEMO_RECIPIENT_USER,
    });

    for (const c of SEED_CAMPAIGNS) {
      await prisma.campaign.upsert({
        where: { id: c.id },
        update: {},
        create: {
          ...c,
          ownerUserId: c.id === "bu-siti" ? DEMO_RECIPIENT_USER.id : null,
        },
      });
    }

    for (const d of SEED_DONATIONS) {
      const operationalFee = Math.round(d.amount * 0.05);
      const net = d.amount - operationalFee;
      const businessShare = Math.floor(net / 2);
      const personalShare = net - businessShare;

      await prisma.donation.upsert({
        where: { id: d.id },
        update: {},
        create: {
          id: d.id,
          userId: DEMO_DONOR_USER.id,
          campaignId: d.campaignId,
          amount: d.amount,
          operationalFee,
          businessShare,
          personalShare,
          method: d.method,
          status: d.status,
          displayDate: d.displayDate,
        },
      });
    }

    for (const v of SEED_VOUCHERS) {
      await prisma.voucher.upsert({
        where: { id: v.id },
        update: {},
        create: {
          ...v,
          userId: DEMO_DONOR_USER.id,
        },
      });
    }

    for (const u of SEED_RECIPIENT_UPDATES) {
      const exists = await prisma.recipientUpdate.findUnique({
        where: { id: u.id },
      });
      if (!exists) {
        await prisma.recipientUpdate.create({
          data: {
            id: u.id,
            campaignId: u.campaignId,
            updateType: u.updateType,
            stage: u.stage,
            caption: u.caption,
            photoDate: u.photoDate,
            hasPeopleConsent: u.hasPeopleConsent,
            status: u.status,
            displayDate: u.displayDate,
            photos: {
              create: u.photos.map((photo, index) => ({
                id: photo.id,
                name: photo.name,
                size: photo.size,
                mimeType: photo.type,
                dataUrl: photo.dataUrl,
                orderIndex: index,
              })),
            },
          },
        });
      }
    }
  })().catch((err) => {
    seedPromise = null;
    throw err;
  });

  return seedPromise;
}
