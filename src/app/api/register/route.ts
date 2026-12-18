import { NextResponse } from "next/server";
import { registerSchema } from "@/lib/validation/register";

const CV_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const CV_MAX_BYTES = 5 * 1024 * 1024; // 5 MB

// Demo registration endpoint — validates server-side only.
// Real persistence + Auth.js wiring lands in Phase 4.
export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  const body: Record<string, unknown> = Object.fromEntries(
    [...formData.entries()].filter(
      ([key]) => key !== "lebenslauf" && key !== "desiredJobTypes"
    )
  );
  // multi-value checkbox group arrives as repeated keys
  body.desiredJobTypes = formData.getAll("desiredJobTypes").map(String);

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

  // optional Lebenslauf upload – validate type & size when present
  const file = formData.get("lebenslauf");
  if (file instanceof File && file.size > 0) {
    if (!CV_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: "Bitte prüfen Sie Ihre Eingaben.", fieldErrors: { lebenslauf: ["Nur PDF-, DOC- oder DOCX-Dateien sind erlaubt."] } },
        { status: 422 }
      );
    }
    if (file.size > CV_MAX_BYTES) {
      return NextResponse.json(
        { error: "Bitte prüfen Sie Ihre Eingaben.", fieldErrors: { lebenslauf: ["Die Datei darf maximal 5 MB groß sein."] } },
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
    {
      ok: true,
      message: `Willkommen bei BinGoJob, ${name}! Bitte bestätigen Sie Ihre E-Mail-Adresse – wir haben Ihnen einen Verifizierungslink geschickt.`,
    },
    { status: 201 }
  );
}
