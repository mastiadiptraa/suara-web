import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE_NAME = "suara_session";
export const KYC_GUEST_COOKIE_NAME = "suara_kyc_key";

export interface SessionPayload {
  userId: string;
  role: "donatur" | "penerima" | "admin";
  email?: string | null;
  name: string;
}

function getJwtSecretKey(): Uint8Array {
  const secret =
    process.env.JWT_SECRET?.trim() || "suara-dev-jwt-secret-change-in-production";
  return new TextEncoder().encode(secret);
}

export async function signSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({
    role: payload.role,
    email: payload.email ?? null,
    name: payload.name,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.userId)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getJwtSecretKey());
}

export async function verifySessionToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecretKey());
    if (!payload.sub || typeof payload.name !== "string") {
      return null;
    }
    const role =
      payload.role === "penerima" || payload.role === "admin"
        ? payload.role
        : "donatur";
    return {
      userId: payload.sub,
      role,
      email: typeof payload.email === "string" ? payload.email : null,
      name: payload.name,
    };
  } catch {
    return null;
  }
}

export async function getSessionFromRequestCookies(): Promise<SessionPayload | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;
    return await verifySessionToken(token);
  } catch {
    return null;
  }
}

export async function setSessionCookie(payload: SessionPayload): Promise<void> {
  const token = await signSessionToken(payload);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function resolveKycDraftKey(userId?: string): Promise<{
  draftKey: string;
  newGuestKey?: string;
}> {
  if (userId) {
    return { draftKey: `user:${userId}` };
  }

  const cookieStore = await cookies();
  const existing = cookieStore.get(KYC_GUEST_COOKIE_NAME)?.value;
  if (existing && existing.length >= 8) {
    return { draftKey: `guest:${existing}` };
  }

  const generated = `kyc-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  return {
    draftKey: `guest:${generated}`,
    newGuestKey: generated,
  };
}
