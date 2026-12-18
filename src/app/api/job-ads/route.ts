import { NextResponse } from "next/server";
import { jobAdSchemaFor } from "@/lib/validation/job-ad";
import { apiMessages } from "@/lib/validation/messages";
import { getLocale } from "@/i18n/server";

// Demo job-ad endpoint — validates server-side only.
// Real persistence lands in Phase 6 (employer dashboard);
// listings additionally require admin approval before publishing.
export async function POST(request: Request) {
  const locale = await getLocale();
  const e = apiMessages(locale);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: e.invalidRequest }, { status: 400 });
  }

  const parsed = jobAdSchemaFor(locale).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: e.checkInput,
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 }
    );
  }

  // Phase 6+: store Job as PENDING_REVIEW, notify admins,
  // record consent timestamp + text version for GDPR audit trail.
  return NextResponse.json(
    { ok: true, message: e.jobAdSuccess(parsed.data.title) },
    { status: 201 }
  );
}
