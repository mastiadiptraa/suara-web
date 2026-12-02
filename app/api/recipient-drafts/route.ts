import { NextResponse } from "next/server";
import { getPrismaClient } from "@/db";
import { ensureDatabaseSeeded } from "@/db/seed";
import { formatIndonesianDateNow } from "@/db/seed-data";
import { saveRecipientDraftSchema } from "@/db/schemas";
import { mapRecipientDraft } from "@/db/mappers";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = saveRecipientDraftSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Data draf tidak valid." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const displayDate = formatIndonesianDateNow();
    const prisma = getPrismaClient();

    if (!prisma) {
      return NextResponse.json({
        ok: true,
        dbConnected: false,
        draft: {
          id: d.id || `draft-${Date.now()}`,
          campaignId: d.campaignId,
          updateType: d.updateType,
          stage: d.stage,
          caption: d.caption,
          photoDate: d.photoDate,
          photos: d.photos,
          hasPeopleConsent: d.hasPeopleConsent,
          updatedAt: displayDate,
        },
      });
    }

    await ensureDatabaseSeeded(prisma);

    const existing = d.id
      ? await prisma.recipientDraft.findUnique({ where: { id: d.id } })
      : null;

    const draft = existing
      ? await prisma.recipientDraft.update({
          where: { id: existing.id },
          data: {
            campaignId: d.campaignId,
            updateType: d.updateType,
            stage: d.stage,
            caption: d.caption,
            photoDate: d.photoDate,
            hasPeopleConsent: d.hasPeopleConsent,
            displayDate,
            photos: {
              deleteMany: {},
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
        })
      : await prisma.recipientDraft.create({
          data: {
            campaignId: d.campaignId,
            updateType: d.updateType,
            stage: d.stage,
            caption: d.caption,
            photoDate: d.photoDate,
            hasPeopleConsent: d.hasPeopleConsent,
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

    return NextResponse.json({
      ok: true,
      dbConnected: true,
      draft: mapRecipientDraft(draft),
    });
  } catch (err) {
    console.error("[POST /api/recipient-drafts] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Gagal menyimpan draf." },
      { status: 500 }
    );
  }
}
