import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { verifyPassword } from "@/lib/password";
import { createSession } from "@/lib/session";
import { apiMessages } from "@/lib/validation/messages";
import { getLocale } from "@/i18n/server";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(request: Request) {
  const locale = await getLocale();
  const e = apiMessages(locale);

  let body: unknown;
  const ct = request.headers.get("content-type") ?? "";
  try {
    body = ct.includes("form") || ct.includes("multipart")
      ? Object.fromEntries(await request.formData())
      : await request.json();
  } catch {
    return NextResponse.json({ error: e.invalidRequest }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: e.checkInput, fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 422 }
    );
  }

  const user = await prisma.user.findUnique({
    where: { email: parsed.data.email.toLowerCase() },
  });

  if (!user?.passwordHash || !verifyPassword(parsed.data.password, user.passwordHash)) {
    return NextResponse.json({ error: e.loginInvalid }, { status: 401 });
  }

  switch (user.status) {
    case "PENDING_VERIFICATION":
      return NextResponse.json({ error: e.loginVerifyFirst }, { status: 403 });
    case "PENDING_APPROVAL":
      return NextResponse.json({ error: e.loginPendingApproval }, { status: 403 });
    case "REJECTED":
    case "SUSPENDED":
      return NextResponse.json({ error: e.loginBlocked }, { status: 403 });
  }

  await createSession(user.id);
  return NextResponse.json({ ok: true, redirect: "/konto" });
}
