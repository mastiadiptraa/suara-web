import { NextResponse } from "next/server";
import { getPrismaClient } from "@/db";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const prisma = getPrismaClient();
  if (!prisma) {
    return NextResponse.json({ ok: true, dbConnected: false });
  }

  try {
    await prisma.recipientDraft.deleteMany({ where: { id } });
    return NextResponse.json({ ok: true, dbConnected: true });
  } catch (err) {
    console.error("[DELETE /api/recipient-drafts/[id]] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Gagal menghapus draf." },
      { status: 500 }
    );
  }
}
