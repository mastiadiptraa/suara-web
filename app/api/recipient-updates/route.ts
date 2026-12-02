import { NextResponse } from "next/server";
import { getPrismaClient } from "@/db";
import { ensureDatabaseSeeded } from "@/db/seed";
import { formatShortDateNow } from "@/db/seed-data";
import { createRecipientUpdateSchema } from "@/db/schemas";
import { mapRecipientUpdate } from "@/db/mappers";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = createRecipientUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Data update tidak valid." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const displayDate = formatShortDateNow();
    const prisma = getPrismaClient();

    if (!prisma) {
      return NextResponse.json({
        ok: true,
        dbConnected: false,
        update: {
          id: `upd-${Date.now()}`,
          campaignId: d.campaignId,
          updateType: d.updateType,
          stage: d.stage,
          caption: d.caption,
          photoDate: d.photoDate,
          photos: d.photos,
          hasPeopleConsent: d.hasPeopleConsent,
          status: "Menunggu tinjauan",
          createdAt: displayDate,
        },
      });
    }

    await ensureDatabaseSeeded(prisma);

    const created = await prisma.$transaction(async (tx) => {
      const update = await tx.recipientUpdate.create({
        data: {
          campaignId: d.campaignId,
          updateType: d.updateType,
          stage: d.stage,
          caption: d.caption,
          photoDate: d.photoDate || null,
          hasPeopleConsent: d.hasPeopleConsent,
          status: "Menunggu tinjauan",
          displayDate,
          photos: {
            create: d.photos.map((photo, index) => ({
              name: photo.name,
              size: photo.size,
              mimeType: photo.type,
              dataUrl: photo.dataUrl,
              orderIndex: index,
            })),
          },
        },
        include: { photos: true },
      });

      if (d.draftId) {
        await tx.recipientDraft.deleteMany({
          where: { id: d.draftId },
        });
      }

      return update;
    });

    return NextResponse.json({
      ok: true,
      dbConnected: true,
      update: mapRecipientUpdate(created),
    });
  } catch (err) {
    console.error("[POST /api/recipient-updates] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Gagal menyimpan update perkembangan usaha." },
      { status: 500 }
    );
  }
}
