import { NextResponse } from "next/server";
import { getPrismaClient, isDatabaseConfigured } from "@/db";
import { ensureDatabaseSeeded } from "@/db/seed";

export async function GET() {
  const configured = isDatabaseConfigured();
  const prisma = getPrismaClient();

  if (!configured || !prisma) {
    return NextResponse.json({
      ok: true,
      databaseConfigured: false,
      databaseConnected: false,
      mode: "local-demo",
      message:
        "DATABASE_URL belum diatur. Aplikasi berjalan dalam mode demo lokal.",
    });
  }

  try {
    await ensureDatabaseSeeded(prisma);
    const [campaigns, users, donations, kycs, updates] = await Promise.all([
      prisma.campaign.count(),
      prisma.user.count(),
      prisma.donation.count(),
      prisma.kycSubmission.count(),
      prisma.recipientUpdate.count(),
    ]);

    return NextResponse.json({
      ok: true,
      databaseConfigured: true,
      databaseConnected: true,
      mode: "postgresql",
      counts: { campaigns, users, donations, kycs, updates },
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        databaseConfigured: true,
        databaseConnected: false,
        error:
          err instanceof Error
            ? err.message
            : "Gagal menghubungi database PostgreSQL.",
      },
      { status: 503 }
    );
  }
}
