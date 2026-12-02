import { NextResponse } from "next/server";
import { getPrismaClient } from "@/db";
import { ensureDatabaseSeeded } from "@/db/seed";
import { mapRecipientUpdate } from "@/db/mappers";

export async function PATCH(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const prisma = getPrismaClient();

  if (!prisma) {
    return NextResponse.json({ ok: true, dbConnected: false });
  }

  try {
    await ensureDatabaseSeeded(prisma);
    const updated = await prisma.recipientUpdate.update({
      where: { id },
      data: { status: "Ditampilkan" },
      include: { photos: true },
    });
    return NextResponse.json({
      ok: true,
      dbConnected: true,
      update: mapRecipientUpdate(updated),
    });
  } catch (err) {
    console.error("[PATCH /api/recipient-updates/[id]] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Gagal memperbarui status update." },
      { status: 500 }
    );
  }
}
