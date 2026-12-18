import { NextResponse } from "next/server";
import { jobAdSchema } from "@/lib/validation/job-ad";

// Demo job-ad endpoint — validates server-side only.
// Real persistence lands in Phase 6 (employer dashboard);
// listings additionally require admin approval before publishing.
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  const parsed = jobAdSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Bitte prüfen Sie Ihre Eingaben.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 }
    );
  }

  // Phase 6+: store Job as PENDING_REVIEW, notify admins,
  // record consent timestamp + text version for GDPR audit trail.
  return NextResponse.json(
    {
      ok: true,
      message: `Vielen Dank! Ihre Anzeige „${parsed.data.title}“ wurde eingereicht und wird nach kurzer Prüfung veröffentlicht.`,
    },
    { status: 201 }
  );
}
