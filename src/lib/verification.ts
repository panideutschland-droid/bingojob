import { createHmac, timingSafeEqual } from "crypto";

// Double opt-in verification tokens.
// Phase 4+ (DB wired): store hashed tokens in VerificationToken table
// instead of stateless HMAC tokens.

const TTL_MS = 24 * 60 * 60 * 1000; // 24 h

function secret(): string {
  return process.env.AUTH_SECRET ?? "bingojob-dev-secret-change-me";
}

function b64url(buf: Buffer | string): string {
  return Buffer.from(buf).toString("base64url");
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function createVerificationToken(email: string): string {
  const payload = b64url(
    JSON.stringify({ email: email.toLowerCase(), exp: Date.now() + TTL_MS })
  );
  return `${payload}.${sign(payload)}`;
}

export function verifyVerificationToken(token: string): {
  ok: boolean;
  email?: string;
} {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return { ok: false };

  const expected = sign(payload);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return { ok: false };

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (typeof data.exp !== "number" || data.exp < Date.now())
      return { ok: false };
    return { ok: true, email: data.email };
  } catch {
    return { ok: false };
  }
}

export function verificationUrl(token: string): string {
  const base =
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  return `${base}/api/register/confirm?token=${encodeURIComponent(token)}`;
}
