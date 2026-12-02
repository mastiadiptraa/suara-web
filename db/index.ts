import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  __suaraPrisma?: PrismaClient;
};

/**
 * Returns true only when DATABASE_URL is configured and non-empty.
 */
export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}

/**
 * Returns a shared PrismaClient singleton when DATABASE_URL is set, or null
 * in unconfigured local preview environments so routes degrade cleanly.
 */
export function getPrismaClient(): PrismaClient | null {
  if (!isDatabaseConfigured()) {
    return null;
  }

  if (!globalForPrisma.__suaraPrisma) {
    globalForPrisma.__suaraPrisma = new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    });
  }

  return globalForPrisma.__suaraPrisma;
}
