import { NextResponse } from "next/server";
import { registerSchema } from "@/lib/validation/register";

// Demo registration endpoint — validates server-side only.
// Real persistence + Auth.js wiring lands in Phase 4.
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Bitte prüfen Sie Ihre Eingaben.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 }
    );
  }

  const data = parsed.data;
  const name =
    data.role === "seeker"
      ? `${data.firstName} ${data.lastName.charAt(0)}.`
      : data.companyName;

  // Phase 4: create User + profile in DB, send verification email,
  // record consent timestamp + text version for GDPR audit trail.
  return NextResponse.json(
    {
      ok: true,
      message: `Willkommen bei BinGoJob, ${name}! Bitte bestätigen Sie Ihre E-Mail-Adresse – wir haben Ihnen einen Verifizierungslink geschickt.`,
    },
    { status: 201 }
  );
}
