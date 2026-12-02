import { NextResponse } from "next/server";
import { getPrismaClient } from "@/db";
import { ensureDatabaseSeeded } from "@/db/seed";
import { getSessionFromRequestCookies } from "@/db/auth";
import {
  DEMO_DONOR_USER,
  SEED_CAMPAIGNS,
  SEED_DONATIONS,
  SEED_RECIPIENT_UPDATES,
  SEED_VOUCHERS,
} from "@/db/seed-data";
import {
  mapCampaign,
  mapDonation,
  mapRecipientDraft,
  mapRecipientUpdate,
  mapVoucher,
} from "@/db/mappers";

function buildFallbackPayload(): {
  dbConnected: boolean;
  user: {
    name: string;
    email: string;
    role: "donatur" | "penerima";
    totalDonation: number;
    isLoggedIn: boolean;
  };
  campaigns: typeof SEED_CAMPAIGNS;
  donations: Array<{
    id: string;
    campaignId: string;
    campaignTitle: string;
    campaignImage: string;
    amount: number;
    method: "QRIS" | "E-wallet" | "Virtual account";
    date: string;
    status: "Berhasil" | "Direfund";
  }>;
  vouchers: typeof SEED_VOUCHERS;
  recipientUpdates: Array<{
    id: string;
    campaignId: string;
    updateType: "Usaha mulai beroperasi" | "Perkembangan usaha" | "Usaha pulih";
    stage: string;
    caption: string;
    photoDate: string;
    photos: (typeof SEED_RECIPIENT_UPDATES)[number]["photos"];
    hasPeopleConsent: boolean;
    status: "Menunggu tinjauan" | "Ditampilkan" | "Perlu diperbaiki";
    createdAt: string;
  }>;
  recipientDrafts: never[];
} {
  return {
    dbConnected: false,
    user: {
      name: DEMO_DONOR_USER.name,
      email: DEMO_DONOR_USER.email,
      role: DEMO_DONOR_USER.role,
      totalDonation: DEMO_DONOR_USER.totalDonation,
      isLoggedIn: false,
    },
    campaigns: SEED_CAMPAIGNS,
    donations: SEED_DONATIONS.map((d) => {
      const c =
        SEED_CAMPAIGNS.find((item) => item.id === d.campaignId) ||
        SEED_CAMPAIGNS[0];
      return {
        id: d.id,
        campaignId: d.campaignId,
        campaignTitle: c.title,
        campaignImage: c.image,
        amount: d.amount,
        method: d.method,
        date: d.displayDate,
        status: d.status,
      };
    }),
    vouchers: SEED_VOUCHERS,
    recipientUpdates: SEED_RECIPIENT_UPDATES.map((u) => ({
      id: u.id,
      campaignId: u.campaignId,
      updateType: u.updateType,
      stage: u.stage,
      caption: u.caption,
      photoDate: u.photoDate,
      photos: u.photos,
      hasPeopleConsent: u.hasPeopleConsent,
      status: u.status,
      createdAt: u.displayDate,
    })),
    recipientDrafts: [],
  };
}

export async function GET() {
  const session = await getSessionFromRequestCookies();
  const prisma = getPrismaClient();

  if (!prisma) {
    const fallback = buildFallbackPayload();
    if (session) {
      fallback.user = {
        ...fallback.user,
        name: session.name,
        email: session.email || fallback.user.email,
        role: session.role === "penerima" ? "penerima" : "donatur",
        isLoggedIn: true,
      };
    }
    return NextResponse.json(fallback);
  }

  try {
    await ensureDatabaseSeeded(prisma);

    const sessionUser = session
      ? await prisma.user.findUnique({ where: { id: session.userId } })
      : null;

    const targetUserId = sessionUser?.id || DEMO_DONOR_USER.id;

    const [campaigns, donations, vouchers, updates, drafts] = await Promise.all([
      prisma.campaign.findMany({ orderBy: { createdAt: "asc" } }),
      prisma.donation.findMany({
        where: { userId: targetUserId },
        include: { campaign: { select: { title: true, image: true } } },
        orderBy: { createdAt: "desc" },
      }),
      prisma.voucher.findMany({
        where: { userId: targetUserId },
        orderBy: { createdAt: "asc" },
      }),
      prisma.recipientUpdate.findMany({
        include: { photos: true },
        orderBy: { createdAt: "desc" },
      }),
      prisma.recipientDraft.findMany({
        include: { photos: true },
        orderBy: { updatedAt: "desc" },
      }),
    ]);

    return NextResponse.json({
      dbConnected: true,
      user: sessionUser
        ? {
            name: sessionUser.name,
            email: sessionUser.email || sessionUser.phone || DEMO_DONOR_USER.email,
            role: sessionUser.role === "penerima" ? "penerima" : "donatur",
            totalDonation: sessionUser.totalDonation,
            isLoggedIn: true,
          }
        : {
            name: DEMO_DONOR_USER.name,
            email: DEMO_DONOR_USER.email,
            role: DEMO_DONOR_USER.role,
            totalDonation: DEMO_DONOR_USER.totalDonation,
            isLoggedIn: false,
          },
      campaigns: campaigns.map(mapCampaign),
      donations: donations.map(mapDonation),
      vouchers: vouchers.map(mapVoucher),
      recipientUpdates: updates.map(mapRecipientUpdate),
      recipientDrafts: drafts.map(mapRecipientDraft),
    });
  } catch (err) {
    console.warn("[bootstrap] Fallback ke data bawaan:", err);
    return NextResponse.json(buildFallbackPayload());
  }
}
