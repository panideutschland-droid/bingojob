import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// POST /api/admin/decision?key=ADMIN_TOKEN
// Temporary admin gate (shared secret) until real auth/roles land.
// Approves or rejects accounts that sit in PENDING_APPROVAL.
export async function POST(request: Request) {
  const url = new URL(request.url);
  const key = url.searchParams.get("key") ?? "";
  const expected = process.env.ADMIN_TOKEN ?? "";

  if (!expected || key !== expected) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const form = await request.formData();
  const userId = String(form.get("userId") ?? "");
  const action = String(form.get("action") ?? "");

  if (!userId || !["approve", "reject"].includes(action)) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  await prisma.user.updateMany({
    where: { id: userId, status: "PENDING_APPROVAL" },
    data:
      action === "approve"
        ? { status: "APPROVED", approvedAt: new Date() }
        : { status: "REJECTED" },
  });

  return NextResponse.redirect(
    `${url.origin}/admin?key=${encodeURIComponent(key)}`,
    { status: 303 }
  );
}
