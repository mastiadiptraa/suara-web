import { NextResponse } from "next/server";
import { getPrismaClient } from "@/db";
import { ensureDatabaseSeeded } from "@/db/seed";
import {
  KYC_GUEST_COOKIE_NAME,
  getSessionFromRequestCookies,
  resolveKycDraftKey,
} from "@/db/auth";
import { kycSaveSchema } from "@/db/schemas";
import { mapKycSubmission } from "@/db/mappers";

export async function GET() {
  const prisma = getPrismaClient();
  if (!prisma) {
    return NextResponse.json({
      ok: true,
      dbConnected: false,
      kyc: null,
    });
  }

  try {
    await ensureDatabaseSeeded(prisma);
    const session = await getSessionFromRequestCookies();
    const { draftKey, newGuestKey } = await resolveKycDraftKey(session?.userId);

    const row = await prisma.kycSubmission.findFirst({
      where: {
        OR: [
          { draftKey },
          ...(session?.userId ? [{ userId: session.userId }] : []),
        ],
      },
      orderBy: { updatedAt: "desc" },
    });

    const response = NextResponse.json({
      ok: true,
      dbConnected: true,
      kyc: row ? mapKycSubmission(row) : null,
    });

    if (newGuestKey) {
      response.cookies.set(KYC_GUEST_COOKIE_NAME, newGuestKey, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
      });
    }

    return response;
  } catch (err) {
    console.warn("[GET /api/kyc] Fallback:", err);
    return NextResponse.json({
      ok: true,
      dbConnected: false,
      kyc: null,
    });
  }
}

export async function PUT(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = kycSaveSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Data KYC tidak valid." },
        { status: 400 }
      );
    }

    const prisma = getPrismaClient();
    if (!prisma) {
      return NextResponse.json({ ok: true, dbConnected: false });
    }

    await ensureDatabaseSeeded(prisma);
    const session = await getSessionFromRequestCookies();
    const { draftKey, newGuestKey } = await resolveKycDraftKey(session?.userId);
    const d = parsed.data;

    let validUserId: string | null = null;
    if (session?.userId) {
      const userExists = await prisma.user.findUnique({
        where: { id: session.userId },
        select: { id: true },
      });
      validUserId = userExists ? userExists.id : null;
    }

    const saved = await prisma.kycSubmission.upsert({
      where: { draftKey },
      update: {
        userId: validUserId ?? undefined,
        status: d.view,
        fullName: d.fullName,
        nik: d.nik,
        ktpFileJson: d.ktpFile ? JSON.stringify(d.ktpFile) : null,
        selfieFileJson: d.selfieFile ? JSON.stringify(d.selfieFile) : null,
        disasterLetterUrl: d.disasterLetterUrl || null,
        businessName: d.businessName,
        businessType: d.businessType,
        businessAddress: d.businessAddress,
        businessCondition: d.businessCondition,
        businessPhotoJson: d.businessPhoto
          ? JSON.stringify(d.businessPhoto)
          : null,
        nib: d.nib || null,
        bank: d.bank,
        accountNumber: d.accountNumber,
        accountHolder: d.accountHolder,
        agreeTerms: d.agreeTerms,
        agreeDocumentation: d.agreeDocumentation,
        ...(d.isFinalSubmit ? { submittedAt: new Date() } : {}),
      },
      create: {
        userId: validUserId,
        draftKey,
        status: d.view,
        fullName: d.fullName,
        nik: d.nik,
        ktpFileJson: d.ktpFile ? JSON.stringify(d.ktpFile) : null,
        selfieFileJson: d.selfieFile ? JSON.stringify(d.selfieFile) : null,
        disasterLetterUrl: d.disasterLetterUrl || null,
        businessName: d.businessName,
        businessType: d.businessType,
        businessAddress: d.businessAddress,
        businessCondition: d.businessCondition,
        businessPhotoJson: d.businessPhoto
          ? JSON.stringify(d.businessPhoto)
          : null,
        nib: d.nib || null,
        bank: d.bank,
        accountNumber: d.accountNumber,
        accountHolder: d.accountHolder,
        agreeTerms: d.agreeTerms,
        agreeDocumentation: d.agreeDocumentation,
        submittedAt: d.isFinalSubmit ? new Date() : null,
      },
    });

    const response = NextResponse.json({
      ok: true,
      dbConnected: true,
      kyc: mapKycSubmission(saved),
    });

    if (newGuestKey) {
      response.cookies.set(KYC_GUEST_COOKIE_NAME, newGuestKey, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
      });
    }

    return response;
  } catch (err) {
    console.error("[PUT /api/kyc] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Gagal menyimpan data KYC." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const prisma = getPrismaClient();
  if (!prisma) {
    return NextResponse.json({ ok: true, dbConnected: false });
  }

  try {
    const session = await getSessionFromRequestCookies();
    const { draftKey } = await resolveKycDraftKey(session?.userId);
    await prisma.kycSubmission.deleteMany({
      where: { draftKey },
    });
    return NextResponse.json({ ok: true, dbConnected: true });
  } catch (err) {
    console.error("[DELETE /api/kyc] Error:", err);
    return NextResponse.json({ ok: true, dbConnected: false });
  }
}
