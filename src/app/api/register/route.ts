import { NextResponse } from "next/server";
import { registerSchemaFor } from "@/lib/validation/register";
import { apiMessages } from "@/lib/validation/messages";
import { getDictionary, getLocale } from "@/i18n/server";
import { createVerificationToken, verificationUrl } from "@/lib/verification";
import { buildConsentPdf, type GrantedConsent } from "@/lib/consent-pdf";
import { sendMail, verificationEmailHtml } from "@/lib/email";

const CV_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const CV_MAX_BYTES = 5 * 1024 * 1024; // 5 MB

// Registration with double opt-in:
// 1) validate + require legal consents
// 2) send verification email incl. PDF of all granted consents
// 3) after the user confirms, account waits for admin approval
export async function POST(request: Request) {
  const locale = await getLocale();
  const d = await getDictionary();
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

  // every consent shown to the user – required + optional – goes into
  // the PDF attached to the verification email (and, once the DB is
  // wired, into ConsentRecord rows for the GDPR audit trail)
  const consents: GrantedConsent[] = [
    { label: `${d.legal.datenschutz} & ${d.legal.agb}`, text: d.legal.termsPrivacy, granted: true },
    data.role === "seeker"
      ? { label: "Talentprofil", text: d.legal.talentPublic, granted: true }
      : { label: "Unternehmensprofil", text: d.legal.companyPublic, granted: true },
    { label: "Newsletter", text: d.legal.newsletter, granted: data.consentNewsletter === true },
  ];
  if (data.role === "seeker") {
    consents.push({
      label: locale === "en" ? "Forwarding to companies" : "Weitergabe an Unternehmen",
      text: d.legal.forwarding,
      granted: data.consentForwarding === true,
    });
  }

  // Phase 4: create User (status=PENDING_VERIFICATION) + profile in DB,
  // store ConsentRecord rows with timestamp + CONSENT_VERSION.
  const token = createVerificationToken(data.email);
  const verifyUrl = verificationUrl(token);
  const pdf = await buildConsentPdf({
    name,
    email: data.email,
    role: data.role,
    locale,
    consents,
  });

  await sendMail({
    to: data.email,
    subject:
      locale === "en"
        ? "BinGoJob – please confirm your email address"
        : "BinGoJob – bitte E-Mail-Adresse bestätigen",
    html: verificationEmailHtml({ name, verifyUrl, locale }),
    attachments: [
      { filename: `bingojob-einwilligungen-${locale}.pdf`, content: pdf },
    ],
  });

  // TODO Phase 4: after email confirmation -> status PENDING_APPROVAL,
  // admin review -> APPROVED, only then profile goes live.
  return NextResponse.json(
    { ok: true, message: e.registerSuccess(name) },
    { status: 201 }
  );
}
