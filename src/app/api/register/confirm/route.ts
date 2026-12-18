import { NextResponse } from "next/server";
import { verifyVerificationToken } from "@/lib/verification";

// GET /api/register/confirm?token=...
// Double opt-in: verifies the HMAC token, then (Phase 4: DB)
// marks emailVerified + status=PENDING_APPROVAL for admin review.
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  const result = verifyVerificationToken(token);

  const base = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const status = result.ok ? "ok" : "invalid";

  // Phase 4: find user by result.email, set emailVerified + status
  // PENDING_APPROVAL, notify admins for manual review.
  return NextResponse.redirect(
    `${base}/registrieren/bestaetigen?status=${status}`,
    { status: 303 }
  );
}
