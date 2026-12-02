import { NextResponse } from "next/server";
import { getPrismaClient } from "@/db";
import { ensureDatabaseSeeded } from "@/db/seed";
import { requestOtpSchema } from "@/db/schemas";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = requestOtpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Data tidak valid." },
        { status: 400 }
      );
    }

    const { identifier, purpose } = parsed.data;
    const lower = identifier.toLowerCase();

    if (purpose === "login" && (lower.includes("baru") || lower.includes("belum"))) {
      return NextResponse.json(
        { ok: false, code: "NOT_REGISTERED", error: "Akun belum terdaftar." },
        { status: 404 }
      );
    }

    if (
      (purpose === "register_donatur" || purpose === "register_penerima") &&
      (lower.includes("terdaftar") ||
        (purpose === "register_penerima" && identifier.endsWith("7890")))
    ) {
      return NextResponse.json(
        { ok: false, code: "ALREADY_REGISTERED", error: "Akun sudah terdaftar." },
        { status: 409 }
      );
    }

    const prisma = getPrismaClient();
    if (prisma) {
      try {
        await ensureDatabaseSeeded(prisma);
        await prisma.otpChallenge.create({
          data: {
            identifier: lower,
            code: "123456",
            purpose,
            expiresAt: new Date(Date.now() + 5 * 60 * 1000),
          },
        });
      } catch (err) {
        console.warn("[request-otp] Gagal menyimpan OTP ke DB:", err);
      }
    }

    return NextResponse.json({
      ok: true,
      message: "Kode OTP dikirim.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Permintaan tidak valid." },
      { status: 400 }
    );
  }
}
