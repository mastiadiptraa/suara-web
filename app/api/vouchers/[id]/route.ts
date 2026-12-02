import { NextResponse } from "next/server";
import { getPrismaClient } from "@/db";
import { ensureDatabaseSeeded } from "@/db/seed";
import { voucherActionSchema } from "@/db/schemas";
import { mapVoucher } from "@/db/mappers";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  try {
    const body: unknown = await request.json();
    const parsed = voucherActionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Aksi voucher tidak valid." },
        { status: 400 }
      );
    }

    const prisma = getPrismaClient();
    if (!prisma) {
      return NextResponse.json({ ok: true, dbConnected: false });
    }

    await ensureDatabaseSeeded(prisma);

    if (parsed.data.action === "accept") {
      const updated = await prisma.voucher.update({
        where: { id },
        data: { status: "Tersedia" },
      });
      return NextResponse.json({
        ok: true,
        dbConnected: true,
        voucher: mapVoucher(updated),
      });
    }

    await prisma.voucher.update({
      where: { id },
      data: { status: "Ditolak" },
    });
    return NextResponse.json({ ok: true, dbConnected: true });
  } catch (err) {
    console.error("[PATCH /api/vouchers/[id]] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Gagal memperbarui status voucher." },
      { status: 500 }
    );
  }
}
