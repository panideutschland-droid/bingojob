import { NextResponse } from "next/server";
import { registerSchemaFor } from "@/lib/validation/register";
import { apiMessages } from "@/lib/validation/messages";
import { getLocale } from "@/i18n/server";

const CV_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const CV_MAX_BYTES = 5 * 1024 * 1024; // 5 MB

// Demo registration endpoint — validates server-side only.
// Real persistence + Auth.js wiring lands in Phase 4.
export async function POST(request: Request) {
  const locale = await getLocale();
  const e = apiMessages(locale);

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: e.invalidRequest }, { status: 400 });
  }

  const body: Record<string, unknown> = Object.fromEntries(
    [...formData.entries()].filter(
      ([key]) => key !== "lebenslauf" && key !== "desiredJobTypes"
    )
  );
  // multi-value checkbox group arrives as repeated keys
  body.desiredJobTypes = formData.getAll("desiredJobTypes").map(String);

  const parsed = registerSchemaFor(locale).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: e.checkInput,
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 }
    );
  }
  const data = parsed.data;

  // optional Lebenslauf upload – validate type & size when present
  const file = formData.get("lebenslauf");
  if (file instanceof File && file.size > 0) {
    if (!CV_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: e.checkInput, fieldErrors: { lebenslauf: [e.cvType] } },
        { status: 422 }
      );
    }
    if (file.size > CV_MAX_BYTES) {
      return NextResponse.json(
        { error: e.checkInput, fieldErrors: { lebenslauf: [e.cvSize] } },
        { status: 422 }
      );
    }
    // Phase 5: upload to S3 (private bucket, StoredFile kind=CV),
    // link to JobSeekerProfile.cvFile
  }
  const name =
    data.role === "seeker"
      ? `${data.firstName} ${data.lastName.charAt(0)}.`
      : data.companyName;

  // Phase 4: create User + profile in DB, send verification email,
  // record consent timestamp + text version for GDPR audit trail.
  return NextResponse.json(
    { ok: true, message: e.registerSuccess(name) },
    { status: 201 }
  );
}
