import { NextResponse } from "next/server";
import { z } from "zod";
import { getPrismaClient } from "@/db";

const verifySchema = z.object({
  id: z.string().trim().min(1, "ID pengajuan KYC wajib diisi"),
  action: z.enum(["approve", "reject"]),
});

function parsePhotoUrl(rawJson: string | null): string | null {
  if (!rawJson) return null;
  try {
    const parsed = JSON.parse(rawJson) as { dataUrl?: unknown };
    return typeof parsed?.dataUrl === "string" ? parsed.dataUrl : null;
  } catch {
    return null;
  }
}

export async function GET() {
  const prisma = getPrismaClient();
  if (!prisma) {
    return NextResponse.json(
      { ok: false, error: "Database belum terhubung.", submissions: [] },
      { status: 503 }
    );
  }

  try {
    const rows = await prisma.kycSubmission.findMany({
      where: { status: "status_waiting" },
      orderBy: { updatedAt: "desc" },
    });

    const submissions = rows.map((row) => ({
      id: row.id,
      fullName: row.fullName,
      nik: row.nik,
      ktpUrl: parsePhotoUrl(row.ktpFileJson),
      selfieUrl: parsePhotoUrl(row.selfieFileJson),
      disasterLetterUrl: row.disasterLetterUrl ?? null,
      businessName: row.businessName,
      businessType: row.businessType,
      businessAddress: row.businessAddress,
      businessCondition: row.businessCondition,
      businessPhotoUrl: parsePhotoUrl(row.businessPhotoJson),
      nib: row.nib,
      bank: row.bank,
      accountNumber: row.accountNumber,
      accountHolder: row.accountHolder,
      submittedAt: row.submittedAt?.toISOString() ?? row.updatedAt.toISOString(),
    }));

    return NextResponse.json({ ok: true, submissions });
  } catch (err) {
    console.error("[GET /api/admin/kyc/verify] Error:", err);
    const detail = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      {
        ok: false,
        error: `Gagal memuat daftar pengajuan KYC: ${detail}`,
        submissions: [],
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const prisma = getPrismaClient();
  if (!prisma) {
    return NextResponse.json(
      { ok: false, error: "Database belum terhubung." },
      { status: 503 }
    );
  }

  try {
    const body: unknown = await request.json();
    const parsed = verifySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message || "Permintaan tidak valid.",
        },
        { status: 400 }
      );
    }

    const { id, action } = parsed.data;
    const existing = await prisma.kycSubmission.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { ok: false, error: "Pengajuan KYC tidak ditemukan." },
        { status: 404 }
      );
    }

    const nextStatus = action === "approve" ? "approved" : "rejected";
    const updated = await prisma.kycSubmission.update({
      where: { id },
      data: { status: nextStatus },
    });

    if (action === "approve") {
      const slug = `kyc-${existing.id}`;
      const businessImage =
        parsePhotoUrl(existing.businessPhotoJson) ||
        "/images/campaign-bu-siti.png";
      const addressParts = existing.businessAddress
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean);
      const region =
        addressParts.length > 0
          ? addressParts[addressParts.length - 1]
          : "Indonesia";

      await prisma.campaign.upsert({
        where: { id: slug },
        update: {
          title: existing.businessName || `Usaha ${existing.fullName}`,
          ownerName: existing.fullName || "Penerima Manfaat",
          location: existing.businessAddress || "Indonesia",
          region,
          businessCondition: existing.businessCondition || "-",
          image: businessImage,
          isCompleted: false,
          isEnded: false,
        },
        create: {
          id: slug,
          title: existing.businessName || `Usaha ${existing.fullName}`,
          category: existing.businessType || "Warung",
          region,
          location: existing.businessAddress || "Indonesia",
          collectedAmount: 0,
          targetAmount: 15000000,
          daysLeft: 30,
          image: businessImage,
          ownerName: existing.fullName || "Penerima Manfaat",
          ownerRole: "Pelaku usaha · penerima manfaat terverifikasi",
          businessCondition:
            existing.businessCondition ||
            "Usaha terdampak bencana dan membutuhkan modal pemulihan.",
          fundNeeds: "Modal usaha dan pemulihan kebutuhan operasional.",
        },
      });
    }

    return NextResponse.json({
      ok: true,
      id: updated.id,
      status: updated.status,
    });
  } catch (err) {
    console.error("[POST /api/admin/kyc/verify] Error:", err);
    const detail = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { ok: false, error: `Gagal memproses verifikasi KYC: ${detail}` },
      { status: 500 }
    );
  }
}
