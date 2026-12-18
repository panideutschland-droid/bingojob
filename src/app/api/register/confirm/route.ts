import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyVerificationToken } from "@/lib/verification";

// GET /api/register/confirm?token=...
// Double opt-in: verifies the token, marks the email verified and
// moves the account to PENDING_APPROVAL for manual admin review.
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  const result = verifyVerificationToken(token);

  const base = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  if (result.ok && result.email) {
    try {
      await prisma.user.updateMany({
        where: { email: result.email, status: "PENDING_VERIFICATION" },
        data: { emailVerified: new Date(), status: "PENDING_APPROVAL" },
      });
    } catch (err) {
      console.error("Could not mark user verified:", err);
    }
  }

  return NextResponse.redirect(
    `${base}/registrieren/bestaetigen?status=${result.ok ? "ok" : "invalid"}`,
    { status: 303 }
  );
}
