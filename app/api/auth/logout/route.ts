import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/db/auth";

export async function POST() {
  await clearSessionCookie();
  return NextResponse.json({ ok: true });
}
