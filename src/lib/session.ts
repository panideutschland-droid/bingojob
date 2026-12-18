import { cookies } from "next/headers";
import { createHash, randomBytes } from "crypto";
import { prisma } from "./db";
import type { User } from "@prisma/client";

// Cookie-based sessions backed by the `sessions` table.
// Only the SHA-256 hash of the token is stored – the raw token
// exists solely in the user's httpOnly cookie.

export const SESSION_COOKIE = "bingojob_session";
const TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function createSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  await prisma.session.create({
    data: {
      sessionToken: hashToken(token),
      userId,
      expires: new Date(Date.now() + TTL_MS),
    },
  });
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: TTL_MS / 1000,
  });
}

export async function getSessionUser(): Promise<User | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const session = await prisma.session.findUnique({
      where: { sessionToken: hashToken(token) },
      include: { user: true },
    });
    if (!session || session.expires < new Date()) return null;
    return session.user.isActive ? session.user : null;
  } catch {
    return null; // DB offline
  }
}

export async function destroySession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) {
    try {
      await prisma.session.deleteMany({
        where: { sessionToken: hashToken(token) },
      });
    } catch {
      // DB offline – cookie is still cleared below
    }
  }
  jar.delete(SESSION_COOKIE);
}
