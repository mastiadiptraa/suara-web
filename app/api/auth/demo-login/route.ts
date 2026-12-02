import { NextResponse } from "next/server";
import { getPrismaClient } from "@/db";
import { ensureDatabaseSeeded } from "@/db/seed";
import { DEMO_DONOR_USER, DEMO_RECIPIENT_USER } from "@/db/seed-data";
import { setSessionCookie } from "@/db/auth";
import { demoLoginSchema } from "@/db/schemas";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = demoLoginSchema.safeParse(body);
    const role = parsed.success ? parsed.data.role : "donatur";
    const targetDemo =
      role === "penerima" ? DEMO_RECIPIENT_USER : DEMO_DONOR_USER;

    const prisma = getPrismaClient();
    if (!prisma) {
      await setSessionCookie({
        userId: targetDemo.id,
        role: targetDemo.role,
        email: targetDemo.email,
        name: targetDemo.name,
      });
      return NextResponse.json({
        ok: true,
        dbConnected: false,
        user: { ...targetDemo, isLoggedIn: true },
      });
    }

    await ensureDatabaseSeeded(prisma);

    const user = await prisma.user.upsert({
      where: { id: targetDemo.id },
      update: {},
      create: targetDemo,
    });

    await setSessionCookie({
      userId: user.id,
      role: user.role,
      email: user.email || user.phone,
      name: user.name,
    });

    return NextResponse.json({
      ok: true,
      dbConnected: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email || targetDemo.email,
        role: user.role === "penerima" ? "penerima" : "donatur",
        totalDonation: user.totalDonation,
        isLoggedIn: true,
      },
    });
  } catch (err) {
    console.error("[demo-login] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Gagal masuk ke akun demo." },
      { status: 500 }
    );
  }
}
